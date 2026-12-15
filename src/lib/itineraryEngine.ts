import { DESTINATIONS, IMAGES, getDestinationByCode } from '../data/destinations.ts';
import { getCountryCostProfile2026, type TieredUsd } from '../data/countryCosts2026.ts';
import {
  getScenicTrainsForCountry,
  getSignatureActivitiesForCountry,
} from '../data/countryRailsAndActivities.ts';
import { getNationwideRegionsForCountry } from '../data/nationwideRegions.ts';
import type {
  ActivityItem,
  BudgetCategoryItem,
  BudgetTier,
  CityInfo,
  CountryBudgetItem,
  CountryDestination,
  DayFoodRecommendation,
  ItineraryDay,
  PackingItem,
  SavedTrip,
  TripWizardConfig,
} from '../types/travel.ts';

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function addDaysToIso(startDate: string, offset: number): string {
  if (!startDate) return `Flexible Day ${offset + 1}`;
  const parsed = new Date(`${startDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return `Day ${offset + 1}`;
  parsed.setDate(parsed.getDate() + offset);
  return parsed.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function tierKey(tier: BudgetTier): keyof TieredUsd {
  switch (tier) {
    case 'Budget-friendly':
      return 'budget';
    case 'Moderate':
      return 'moderate';
    case 'Premium':
      return 'premium';
    case 'Luxury':
      return 'luxury';
    case 'Custom':
      return 'moderate';
  }
}

function budgetMultiplier(tier: BudgetTier): number {
  switch (tier) {
    case 'Budget-friendly':
      return 0.72;
    case 'Moderate':
      return 1.0;
    case 'Premium':
      return 1.55;
    case 'Luxury':
      return 2.4;
    case 'Custom':
      return 1.05;
  }
}

function cabinFlightMultiplier(tier: BudgetTier): number {
  switch (tier) {
    case 'Budget-friendly':
      return 0.86; // Economy saver
    case 'Moderate':
      return 1.0; // Standard Economy
    case 'Premium':
      return 1.55; // Premium Economy
    case 'Luxury':
      return 2.75; // Business Class
    case 'Custom':
      return 1.0;
  }
}

function defaultStartTimes(count: number): { slot: 'morning' | 'afternoon' | 'evening'; time: string }[] {
  if (count <= 3) {
    return [
      { slot: 'morning', time: '09:30' },
      { slot: 'afternoon', time: '14:00' },
      { slot: 'evening', time: '18:30' },
    ];
  }
  if (count === 4) {
    return [
      { slot: 'morning', time: '09:00' },
      { slot: 'afternoon', time: '13:30' },
      { slot: 'afternoon', time: '16:15' },
      { slot: 'evening', time: '19:00' },
    ];
  }
  return [
    { slot: 'morning', time: '08:30' },
    { slot: 'morning', time: '11:00' },
    { slot: 'afternoon', time: '14:00' },
    { slot: 'afternoon', time: '16:30' },
    { slot: 'evening', time: '19:15' },
  ];
}

function pickDayTheme(city: CityInfo, dayIndexInCity: number, interests: string[], variantOffset: number): string {
  const templates = [
    `Iconic Landmarks & Neighborhood Rhythm in ${city.name}`,
    `${interests[0] || 'Cultural'} Discovery & Local Culinary Gems`,
    `Scenic Horizons, Hidden Corners & Unhurried ${city.name}`,
    `Artisan Streets, ${interests[1] || 'Heritage'} & Twilight Views`,
  ];
  return templates[(dayIndexInCity + variantOffset) % templates.length];
}

function generateSupplementaryActivities(city: CityInfo, country: CountryDestination): ActivityItem[] {
  return [
    {
      id: uid('act'),
      timeSlot: 'morning',
      placeName: `${city.name} Morning Market & Coffee Stroll`,
      description: `Ease into local daily life browsing fresh produce stalls, bakeries, and historic lanes in ${city.name}.`,
      location: `Central ${city.name}`,
      arrivalTime: '09:00',
      durationMinutes: 90,
      entryFeeEstimateUsd: 0,
      transportExpenseEstimateUsd: 6,
      transportMode: 'Walking',
      whyVisit: `Ideal calm start to observe authentic local rhythms in ${country.name}.`,
      category: 'Culture',
    },
    {
      id: uid('act'),
      timeSlot: 'afternoon',
      placeName: `${city.name} Artisan Quarter & Scenic Viewpoint`,
      description: `Discover independent studios, local design galleries, and an unhurried overlook across ${city.name}.`,
      location: `Historic Quarter, ${city.name}`,
      arrivalTime: '14:00',
      durationMinutes: 110,
      entryFeeEstimateUsd: 8,
      transportExpenseEstimateUsd: 10,
      transportMode: 'Local transit',
      whyVisit: `Balances headline monuments with slower, memorable neighborhood discovery.`,
      category: 'Hidden gems',
    },
    {
      id: uid('act'),
      timeSlot: 'evening',
      placeName: `Golden Hour Promenade & Local Tasting Evening`,
      description: `Follow a relaxed evening promenade before sampling regional specialties in ${city.name}.`,
      location: `Waterfront / Old Town, ${city.name}`,
      arrivalTime: '18:30',
      durationMinutes: 105,
      entryFeeEstimateUsd: 0,
      transportExpenseEstimateUsd: 8,
      transportMode: 'Walking',
      whyVisit: `Captures ${city.name} at its liveliest and most photogenic twilight hour.`,
      category: 'Food',
    },
  ];
}

export function buildSingleDay(params: {
  dayNumber: number;
  dayIndexInCity: number;
  city: CityInfo;
  country: CountryDestination;
  config: TripWizardConfig;
  variantOffset?: number;
}): ItineraryDay {
  const { dayNumber, dayIndexInCity, city, country, config, variantOffset = 0 } = params;
  const mult = budgetMultiplier(config.budgetTier);
  const tKey = tierKey(config.budgetTier);
  const costProfile = getCountryCostProfile2026(country.code);
  const travelers = Math.max(1, config.adults + config.children);

  const desiredCount =
    config.travelPace === 'Relaxed' ? 3 : config.travelPace === 'Fast-paced' ? 5 : 4;

  // Score attractions by user's selected interests
  const scored = [...city.attractions].sort((a, b) => {
    const scoreA = a.interests.filter((i) => config.interests.includes(i)).length;
    const scoreB = b.interests.filter((i) => config.interests.includes(i)).length;
    return scoreB - scoreA;
  });

  const schedule = defaultStartTimes(desiredCount);
  const activities: ActivityItem[] = [];
  const shift = (dayIndexInCity * 2 + variantOffset) % Math.max(1, scored.length);

  // Calibrate per-stop transit cost to this country's real 2026 daily transit benchmark
  const perStopTransitBase = Math.max(
    4,
    Math.round(
      (costProfile.dailyTransitUsd / Math.max(2, desiredCount - 1)) *
        (config.transportation === 'Walking'
          ? 0.25
          : config.transportation === 'Taxi' || config.transportation === 'Rental car'
            ? 1.35
            : 1.0),
    ),
  );

  for (let i = 0; i < Math.min(desiredCount, scored.length); i++) {
    const attr = scored[(shift + i) % scored.length];
    const slotInfo = schedule[i] || { slot: attr.preferredSlot, time: '14:30' };

    activities.push({
      id: uid('act'),
      timeSlot: slotInfo.slot,
      placeName: attr.placeName,
      description: attr.description,
      location: `${attr.location}, ${city.name}`,
      arrivalTime: slotInfo.time,
      durationMinutes: attr.durationMinutes,
      entryFeeEstimateUsd: Math.round(attr.entryFeeEstimateUsd),
      transportExpenseEstimateUsd:
        i % 2 === 0 && i !== 0 ? 0 : Math.round(perStopTransitBase * (mult > 1.3 ? 1.25 : 1)),
      transportMode: i === 0 ? config.transportation : i % 2 === 0 ? 'Walking' : config.transportation,
      whyVisit: attr.whyVisit,
      category: attr.interests[0] || 'Sightseeing',
    });
  }

  // Pad cleanly with curated city supplements if pace calls for more stops than city's base pool
  const supplements = generateSupplementaryActivities(city, country);
  let supIdx = variantOffset % supplements.length;
  while (activities.length < desiredCount && supIdx < supplements.length + 3) {
    const candidate = supplements[supIdx % supplements.length];
    const slotInfo = schedule[activities.length] || { slot: 'evening', time: '19:00' };
    if (!activities.some((a) => a.placeName === candidate.placeName)) {
      activities.push({
        ...candidate,
        id: uid('act'),
        timeSlot: slotInfo.slot,
        arrivalTime: slotInfo.time,
      });
    }
    supIdx++;
  }

  // Sort morning -> afternoon -> evening
  const slotOrder = { morning: 0, afternoon: 1, evening: 2 };
  activities.sort((a, b) => slotOrder[a.timeSlot] - slotOrder[b.timeSlot]);

  // Food recommendations anchored to real 2026 per-country dining costs
  const dailyMealTarget = costProfile.dailyMealsUsd[tKey];
  const mealShares: Record<'Breakfast' | 'Lunch' | 'Dinner', number> = {
    Breakfast: 0.2,
    Lunch: 0.32,
    Dinner: 0.48,
  };
  const mealTypes: ('Breakfast' | 'Lunch' | 'Dinner')[] = ['Breakfast', 'Lunch', 'Dinner'];
  const foodRecommendations: DayFoodRecommendation[] = mealTypes.map((meal, mIdx) => {
    const match =
      city.restaurants.find((r) => r.mealType === meal) ||
      city.restaurants[(dayIndexInCity + mIdx + variantOffset) % Math.max(1, city.restaurants.length)];
    const realMealUsd =
      dailyMealTarget === 0
        ? 0 // Full-board expedition (e.g. Antarctica)
        : Math.max(4, Math.round(dailyMealTarget * mealShares[meal]));
    if (match) {
      return {
        mealType: meal,
        name: match.name,
        cuisine: match.cuisine,
        signatureDish: match.signatureDish,
        neighborhood: match.neighborhood,
        estimatedCostPerPersonUsd: realMealUsd,
      };
    }
    return {
      mealType: meal,
      name: `${city.name} Local ${meal} House`,
      cuisine: `${country.name} Regional`,
      signatureDish: `Seasonal ${city.name} specialty`,
      neighborhood: 'City Center',
      estimatedCostPerPersonUsd: realMealUsd,
    };
  });

  // Accommodation suggestion anchored to real 2026 country nightly rates + stay preference
  const stayFactor =
    config.accommodation === 'Hostels'
      ? 0.45
      : config.accommodation === 'Budget hotels'
        ? 0.72
        : config.accommodation === 'Homestays'
          ? 0.78
          : config.accommodation === 'Luxury hotels' || config.accommodation === 'Resorts'
            ? 1.25
            : 1.0;

  const baseNightly2026 = costProfile.hotelNightlyUsd[tKey];
  const adjustedNightly = Math.max(22, Math.round(baseNightly2026 * stayFactor));

  const preferredStay =
    city.stays.find((s) => s.style === config.accommodation) ||
    city.stays[(dayIndexInCity + variantOffset) % Math.max(1, city.stays.length)] || {
      name: `${city.name} Signature ${config.accommodation.replace(/s$/, '')}`,
      style: config.accommodation,
      neighborhood: `Central ${city.name}`,
      nightlyEstimateUsd: adjustedNightly,
      highlight: `Well-located ${config.accommodation.toLowerCase()} with convenient transit access.`,
    };

  const foodTotal = foodRecommendations.reduce((s, f) => s + f.estimatedCostPerPersonUsd, 0) * travelers;
  const actTotal = activities.reduce((s, a) => s + a.entryFeeEstimateUsd * travelers + a.transportExpenseEstimateUsd, 0);
  const roomsNeeded = Math.max(1, Math.ceil(config.adults / 2));
  const dailyTotal = Math.round(adjustedNightly * roomsNeeded + foodTotal + actTotal);

  const tips = [
    city.localTransportTip,
    `2026 Cost & Entry Note: ${costProfile.taxAndVisaNote2026}`,
    country.localEtiquette[dayIndexInCity % country.localEtiquette.length] || 'Allow a relaxed midday coffee break between major neighborhoods.',
  ];
  const extraNote = (config.additionalInstructions || '').trim();
  if (extraNote && dayNumber === 1) {
    tips.push(`Custom preference noted: "${extraNote.slice(0, 120)}"`);
  }

  return {
    id: uid('day'),
    dayNumber,
    date: config.flexibleDates ? `Flexible Day ${dayNumber}` : addDaysToIso(config.startDate, dayNumber - 1),
    city: city.name,
    country: country.name,
    countryCode: country.code,
    flag: country.flag,
    lat: city.lat,
    lng: city.lng,
    heroImage: country.heroImage,
    theme: pickDayTheme(city, dayIndexInCity, config.interests, variantOffset),
    activities,
    foodRecommendations,
    accommodationSuggestion: {
      name: preferredStay.name,
      style: preferredStay.style,
      neighborhood: preferredStay.neighborhood,
      nightlyEstimateUsd: adjustedNightly,
      highlight: preferredStay.highlight,
    },
    transportationSuggestion: `${config.transportation} · ${city.localTransportTip}`,
    estimatedDailyExpenseUsd: dailyTotal,
    travelTips: tips,
    regenCount: variantOffset,
  };
}

export function generateLocalItinerary(config: TripWizardConfig, variantOffset = 0): SavedTrip {
  const safeDestinations =
    config.destinations.length > 0
      ? config.destinations
      : [
          {
            countryCode: 'JP',
            countryName: 'Japan',
            flag: '🇯🇵',
            continent: 'Asia' as const,
            cities: ['Kyoto', 'Tokyo'],
            lat: 35.0116,
            lng: 135.7681,
          },
        ];

  const countriesList = safeDestinations.map(
    (sel) => getDestinationByCode(sel.countryCode) || DESTINATIONS[0],
  );

  const totalDays = Math.max(1, Math.min(30, config.totalDays || 5));
  const days: ItineraryDay[] = [];
  const usedRegionStops: { country: CountryDestination; region: CityInfo }[] = [];

  const daysPerCountry = Math.max(1, Math.floor(totalDays / countriesList.length));
  let countryRem = totalDays % countriesList.length;

  let currentDay = 1;
  for (let cIdx = 0; cIdx < countriesList.length && currentDay <= totalDays; cIdx++) {
    const country = countriesList[cIdx];
    const nationwideRegions = getNationwideRegionsForCountry(country);
    const alloc = Math.max(1, daysPerCountry + (countryRem > 0 ? 1 : 0));
    if (countryRem > 0) countryRem--;

    const countryTrains = getScenicTrainsForCountry(country);
    const countrySigActs = getSignatureActivitiesForCountry(country);

    // Spread days cleanly across ALL nationwide regions of the country
    for (let d = 0; d < alloc && currentDay <= totalDays; d++) {
      const regionIndex =
        alloc <= nationwideRegions.length
          ? d
          : Math.min(
              nationwideRegions.length - 1,
              Math.floor((d * nationwideRegions.length) / alloc),
            );
      const region = nationwideRegions[regionIndex % nationwideRegions.length];
      if (!usedRegionStops.some((r) => r.country.code === country.code && r.region.name === region.name)) {
        usedRegionStops.push({ country, region });
      }

      const dayIndexInRegion = days.filter(
        (existing) => existing.countryCode === country.code && existing.city === region.name,
      ).length;

      const singleDay = buildSingleDay({
        dayNumber: currentDay,
        dayIndexInCity: dayIndexInRegion,
        city: region,
        country,
        config,
        variantOffset,
      });

      const enrichedActivities: ActivityItem[] = [...singleDay.activities];

      // Weave the country's iconic Scenic Train Journey directly into the schedule
      const shouldAddTrain1 = countryTrains.length > 0 && (alloc === 1 ? d === 0 : d === 1);
      const shouldAddTrain2 = countryTrains.length > 1 && alloc >= 4 && d === 3;
      const chosenTrain = shouldAddTrain1
        ? countryTrains[0]
        : shouldAddTrain2
          ? countryTrains[1]
          : null;

      if (chosenTrain) {
        const railStop: ActivityItem = {
          id: uid('rail'),
          timeSlot: 'morning',
          placeName: `${chosenTrain.name}`,
          description: `Panoramic ${chosenTrain.journeyType.toLowerCase()} journey along ${chosenTrain.route} (${chosenTrain.duration}). ${chosenTrain.scenicHighlight}`,
          location: chosenTrain.route,
          arrivalTime: '09:15',
          durationMinutes: 180,
          entryFeeEstimateUsd: chosenTrain.estimatedTicketUsd2026,
          transportExpenseEstimateUsd: 0,
          transportMode: chosenTrain.journeyType,
          whyVisit: `${chosenTrain.scenicHighlight} Best window: ${chosenTrain.bestWindow}.`,
          category: 'Scenic Train Journey',
          isScenicRail: true,
          railRoute: chosenTrain.route,
        };
        enrichedActivities.unshift(railStop);
        if (enrichedActivities.length > 5) enrichedActivities.pop();
      }

      // Weave an authentic country Signature Activity to Do on non-rail days (or afternoon)
      if (countrySigActs.length > 0) {
        const sigAct = countrySigActs[(d + variantOffset) % countrySigActs.length];
        const alreadyPresent = enrichedActivities.some((a) => a.placeName === sigAct.title);
        if (!alreadyPresent) {
          const sigItem: ActivityItem = {
            id: uid('exp'),
            timeSlot: chosenTrain ? 'afternoon' : 'afternoon',
            placeName: sigAct.title,
            description: `${sigAct.highlight} (${sigAct.duration} signature ${country.name} experience).`,
            location: `${region.name}, ${country.name}`,
            arrivalTime: chosenTrain ? '14:30' : '15:00',
            durationMinutes: 150,
            entryFeeEstimateUsd: sigAct.estimatedCostUsd2026,
            transportExpenseEstimateUsd: 12,
            transportMode: config.transportation,
            whyVisit: sigAct.highlight,
            category: sigAct.category,
          };
          // Replace the last slot or insert as afternoon highlight
          if (enrichedActivities.length >= 4) {
            enrichedActivities.splice(enrichedActivities.length - 1, 0, sigItem);
            if (enrichedActivities.length > 5) enrichedActivities.pop();
          } else {
            enrichedActivities.push(sigItem);
          }
        }
      }

      const slotOrder = { morning: 0, afternoon: 1, evening: 2 };
      enrichedActivities.sort((a, b) => slotOrder[a.timeSlot] - slotOrder[b.timeSlot]);

      days.push({
        ...singleDay,
        city: region.name,
        activities: enrichedActivities,
        theme: chosenTrain
          ? `${region.name} · ${chosenTrain.name}`
          : `${region.name} · Exploring ${country.name}`,
        transportationSuggestion: chosenTrain
          ? `${chosenTrain.name} (${chosenTrain.route}) · ${singleDay.transportationSuggestion}`
          : singleDay.transportationSuggestion,
      });
      currentDay++;
    }
  }

  const totalTravelers = Math.max(1, config.adults + config.children);
  const mult = budgetMultiplier(config.budgetTier);
  const rooms = Math.max(1, Math.ceil(config.adults / 2));

  const uniqueCountryCodes = Array.from(new Set(safeDestinations.map((d) => d.countryCode)));
  const uniqueCountries = uniqueCountryCodes
    .map((code) => getDestinationByCode(code))
    .filter((c): c is CountryDestination => Boolean(c));

  // Estimate all 8 required budget categories using real 2026 per-country cost intelligence
  const primaryProfile = getCountryCostProfile2026(uniqueCountries[0]?.code || 'JP');
  const additionalHopTotal = uniqueCountries
    .slice(1)
    .reduce((sum, c) => sum + getCountryCostProfile2026(c.code).regionalHopFlightUsd, 0);
  const cabinMult = cabinFlightMultiplier(config.budgetTier);
  const childFlightFactor = config.adults + config.children * 0.82;
  const flightsEst = Math.round((primaryProfile.roundTripFlightUsd + additionalHopTotal) * childFlightFactor * cabinMult);

  const accommodationEst = Math.round(days.reduce((s, d) => s + d.accommodationSuggestion.nightlyEstimateUsd * rooms, 0));
  const foodEst = Math.round(
    days.reduce(
      (s, d) => s + d.foodRecommendations.reduce((fs, f) => fs + f.estimatedCostPerPersonUsd, 0) * totalTravelers,
      0,
    ),
  );

  // Country-specific 2026 domestic rail, airport transfer, and inter-region mobility
  const localTransportEst = Math.round(
    days.reduce((s, d) => {
      const p = getCountryCostProfile2026(d.countryCode);
      const modeMult =
        config.transportation === 'Rental car' || config.transportation === 'Taxi'
          ? 1.3
          : config.transportation === 'Walking'
            ? 0.45
            : 1.0;
      return s + p.dailyTransitUsd * totalTravelers * modeMult;
    }, 0),
  );

  const attractionsEst = Math.round(
    days.reduce((s, d) => s + d.activities.reduce((as, a) => as + a.entryFeeEstimateUsd * totalTravelers, 0), 0),
  );

  // Real 2026 country-specific guided experiences, safari conservation fees & permits
  const activitiesEst = Math.round(
    days.reduce((s, d) => {
      const p = getCountryCostProfile2026(d.countryCode);
      const tierScale =
        config.budgetTier === 'Budget-friendly'
          ? 0.7
          : config.budgetTier === 'Premium'
            ? 1.35
            : config.budgetTier === 'Luxury'
              ? 1.85
              : 1.0;
      return s + p.dailyExperiencesUsd * totalTravelers * tierScale;
    }, 0),
  );

  const shoppingEst = Math.round(
    days.reduce((s, d) => {
      const p = getCountryCostProfile2026(d.countryCode);
      const base = p.costLevel2026 === 'Value' ? 16 : p.costLevel2026 === 'Ultra-Luxury' ? 42 : 26;
      return s + base * (config.interests.includes('Shopping') ? 2.1 : 0.85) * totalTravelers;
    }, 0),
  );

  // 2026 municipal tourist taxes, eVisas/eTAs, eSIMs & 7% contingency buffer
  const miscEst = Math.round((accommodationEst + foodEst + localTransportEst) * 0.08 + uniqueCountries.length * 35 * totalTravelers);

  const cabinLabel =
    config.budgetTier === 'Luxury'
      ? 'Business Class'
      : config.budgetTier === 'Premium'
        ? 'Premium Economy'
        : 'Economy';

  let budgetCategories: BudgetCategoryItem[] = [
    { category: 'Flights', estimatedUsd: flightsEst, notes: `2026 ${cabinLabel} international round-trip${uniqueCountries.length > 1 ? ` + ${uniqueCountries.length - 1} regional hop(s)` : ''}` },
    { category: 'Accommodation', estimatedUsd: accommodationEst, notes: `2026 ${config.accommodation} · ${totalDays} nights (${rooms} room${rooms > 1 ? 's' : ''})` },
    { category: 'Food', estimatedUsd: foodEst, notes: '2026 daily breakfast, lunch, dinner & local dining' },
    { category: 'Local transportation', estimatedUsd: localTransportEst, notes: `2026 ${config.transportation}, rail passes & inter-region transfers` },
    { category: 'Activities', estimatedUsd: activitiesEst, notes: '2026 guided tours, safari/park conservation & excursions' },
    { category: 'Attractions', estimatedUsd: attractionsEst, notes: '2026 museum, heritage site & monument entry tickets' },
    { category: 'Shopping', estimatedUsd: shoppingEst, notes: 'Artisan crafts, local markets & duty-free gifts' },
    { category: 'Miscellaneous expenses', estimatedUsd: miscEst, notes: '2026 tourist taxes, eVisa/ETA fees, eSIM & tips' },
  ];

  // If user chose Custom budget, proportionally scale categories and reconcile exact dollar total
  if (config.budgetTier === 'Custom' && config.customBudgetUsd >= 300) {
    const rawSum = budgetCategories.reduce((s, c) => s + c.estimatedUsd, 0);
    if (rawSum > 0) {
      const ratio = config.customBudgetUsd / rawSum;
      budgetCategories = budgetCategories.map((c) => ({
        ...c,
        estimatedUsd: Math.max(20, Math.round(c.estimatedUsd * ratio)),
      }));
      const scaledSum = budgetCategories.reduce((s, c) => s + c.estimatedUsd, 0);
      const diff = Math.round(config.customBudgetUsd) - scaledSum;
      if (diff !== 0 && budgetCategories[1]) {
        budgetCategories[1] = {
          ...budgetCategories[1],
          estimatedUsd: Math.max(20, budgetCategories[1].estimatedUsd + diff),
        };
      }
    }
  }

  const grandBudgetTotal = budgetCategories.reduce((s, c) => s + c.estimatedUsd, 0);

  // Country-wise expenses reconciled proportionally to exact grandBudgetTotal
  const rawCountryBudgets = uniqueCountries.map((country, idx) => {
    const p = getCountryCostProfile2026(country.code);
    const countryDays = days.filter((d) => d.countryCode === country.code);
    const daySum = countryDays.reduce((s, d) => s + d.estimatedDailyExpenseUsd, 0);
    const countryExperiences = Math.round(p.dailyExperiencesUsd * countryDays.length * totalTravelers * (mult > 1.3 ? 1.35 : 1));
    const flightPortion = Math.round(
      (idx === 0 ? p.roundTripFlightUsd : p.regionalHopFlightUsd) * childFlightFactor * cabinMult,
    );
    return {
      countryCode: country.code,
      countryName: country.name,
      flag: country.flag,
      days: countryDays.length,
      rawWeight: Math.max(1, daySum + countryExperiences + flightPortion),
    };
  });

  const rawCountrySum = rawCountryBudgets.reduce((s, c) => s + c.rawWeight, 0) || 1;
  const countryBudgets: CountryBudgetItem[] = rawCountryBudgets.map((c) => ({
    countryCode: c.countryCode,
    countryName: c.countryName,
    flag: c.flag,
    days: c.days,
    estimatedUsd: Math.round((c.rawWeight / rawCountrySum) * grandBudgetTotal),
  }));
  const countryReconciledSum = countryBudgets.reduce((s, c) => s + c.estimatedUsd, 0);
  if (countryBudgets.length > 0 && countryReconciledSum !== grandBudgetTotal) {
    countryBudgets[0] = {
      ...countryBudgets[0],
      estimatedUsd: Math.max(0, countryBudgets[0].estimatedUsd + (grandBudgetTotal - countryReconciledSum)),
    };
  }

  // Packing checklist tailored to selected countries & interests
  const packingItems: PackingItem[] = [
    { id: uid('pack'), category: 'Documents', label: 'Passport (verify 6+ months validity) & digital copies', packed: false },
    { id: uid('pack'), category: 'Documents', label: 'Travel insurance policy & emergency contacts', packed: false },
    { id: uid('pack'), category: 'Documents', label: 'Printed itinerary & accommodation confirmations', packed: false },
    { id: uid('pack'), category: 'Tech & Gear', label: 'Universal travel adapter & portable battery bank', packed: false },
    { id: uid('pack'), category: 'Clothing', label: 'Comfortable broken-in walking shoes', packed: false },
    { id: uid('pack'), category: 'Health & Comfort', label: 'Personal medications & refillable water bottle', packed: false },
  ];

  const seenPack = new Set(packingItems.map((p) => p.label.toLowerCase()));
  for (const c of uniqueCountries) {
    for (const item of c.packingEssentials) {
      if (!seenPack.has(item.toLowerCase())) {
        seenPack.add(item.toLowerCase());
        packingItems.push({ id: uid('pack'), category: 'Clothing', label: `${item} (${c.name})`, packed: false });
      }
    }
  }
  if (config.interests.includes('Photography')) {
    packingItems.push({ id: uid('pack'), category: 'Tech & Gear', label: 'Camera, extra SD cards & lens cloth', packed: false });
  }
  if (config.interests.includes('Beaches')) {
    packingItems.push({ id: uid('pack'), category: 'Clothing', label: 'Swimwear, quick-dry towel & reef-safe sunblock', packed: false });
  }

  const routeNames = uniqueCountries.map((c) => c.name);
  const title =
    routeNames.length === 1
      ? `${totalDays}-Day Complete ${routeNames[0]} Nationwide Journey`
      : `${totalDays}-Day ${routeNames.join(' → ')} Nationwide Odyssey`;

  const subtitle = `Whole-country exploration · ${config.travelPace} pace · ${config.budgetTier} style · ${config.accommodation}`;
  const travelerSummary = `${config.travelerGroup} (${config.adults} adult${config.adults !== 1 ? 's' : ''}${
    config.children > 0 ? `, ${config.children} child${config.children !== 1 ? 'ren' : ''}` : ''
  })`;

  const now = new Date().toISOString();

  const scenicRailJourneys = uniqueCountries.flatMap((c) => getScenicTrainsForCountry(c));
  const signatureActivities = uniqueCountries.flatMap((c) => getSignatureActivitiesForCountry(c));

  return {
    id: uid('trip'),
    title,
    subtitle,
    heroImage: uniqueCountries[0]?.heroImage || IMAGES.amalfi,
    config,
    selectedCountries: routeNames,
    selectedCities: usedRegionStops.map((s) => s.region.name),
    routeLabels: usedRegionStops.map((s) => `${s.region.name} (${s.country.name})`),
    totalDays,
    travelerSummary,
    totalTravelers,
    travelStyle: `${config.travelPace} · ${config.budgetTier}`,
    days,
    budgetCategories,
    countryBudgets,
    packingList: packingItems,
    scenicRailJourneys,
    signatureActivities,
    travelNotes: (config.additionalInstructions || '').trim()
      ? `Personal request: ${(config.additionalInstructions || '').trim()}`
      : `Built around ${config.interests.slice(0, 4).join(', ') || 'balanced discovery'} with scenic rail journeys and signature activities.`,
    safetyTips: Array.from(new Set(uniqueCountries.flatMap((c) => c.safetyTips))).slice(0, 6),
    visaGuidance: uniqueCountries.map((c) => ({ country: c.name, guidance: c.visaGuidance })),
    bestTimeNotes: uniqueCountries.map((c) => ({ country: c.name, window: c.bestTimeToVisit })),
    status: 'upcoming',
    createdAt: now,
    updatedAt: now,
  };
}

export function regenerateDayLocally(trip: SavedTrip, dayNumber: number): SavedTrip {
  const target = trip.days.find((d) => d.dayNumber === dayNumber);
  if (!target) return trip;
  const country = getDestinationByCode(target.countryCode) || DESTINATIONS[0];
  const regions = getNationwideRegionsForCountry(country);
  const region = regions.find((r) => r.name === target.city) || regions[(dayNumber - 1) % regions.length];
  const nextVariant = (target.regenCount || 0) + 1;

  const replacement = buildSingleDay({
    dayNumber: target.dayNumber,
    dayIndexInCity: dayNumber - 1,
    city: region,
    country,
    config: trip.config,
    variantOffset: nextVariant,
  });

  const nextDays = trip.days.map((d) =>
    d.dayNumber === dayNumber
      ? { ...replacement, city: region.name, theme: `${region.name} · Exploring ${country.name}` }
      : d,
  );
  return {
    ...trip,
    days: nextDays,
    updatedAt: new Date().toISOString(),
  };
}
