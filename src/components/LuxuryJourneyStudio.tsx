import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Compass,
  Plane,
  Sliders,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  DESTINATIONS,
  formatCurrencyAmount,
} from '../data/destinations.ts';
import { getCountryCostProfile2026 } from '../data/countryCosts2026.ts';
import { useTravel } from '../context/TravelContext.tsx';
import type { BudgetTier, SelectedDestination, TripWizardConfig } from '../types/travel.ts';
import { ScrollReveal, Tilt3DCard } from './ScrollReveal.tsx';

const STUDIO_COUNTRY_CODES = ['AE', 'IT', 'JP', 'CH', 'IN', 'GR', 'TH', 'KE', 'NZ', 'MA'];

const MONTHS = [
  { short: 'Jan', full: 'January', idx: 0 },
  { short: 'Feb', full: 'February', idx: 1 },
  { short: 'Mar', full: 'March', idx: 2 },
  { short: 'Apr', full: 'April', idx: 3 },
  { short: 'May', full: 'May', idx: 4 },
  { short: 'Jun', full: 'June', idx: 5 },
  { short: 'Jul', full: 'July', idx: 6 },
  { short: 'Aug', full: 'August', idx: 7 },
  { short: 'Sep', full: 'September', idx: 8 },
  { short: 'Oct', full: 'October', idx: 9 },
  { short: 'Nov', full: 'November', idx: 10 },
  { short: 'Dec', full: 'December', idx: 11 },
];

const TIERS: { id: BudgetTier; label: string; subtitle: string; multiplier: number }[] = [
  { id: 'Moderate', label: 'Refined', subtitle: 'Boutique stays & regional rail', multiplier: 0.72 },
  { id: 'Premium', label: 'Signature', subtitle: 'Design hotels & guided craft', multiplier: 1.0 },
  { id: 'Luxury', label: 'Grand Estate', subtitle: 'Private villas & chauffeured legs', multiplier: 1.48 },
];

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

const MONTH_NAME_MAP: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

function isMonthInBestWindow(bestWindow: string, monthIndex: number): boolean {
  const lower = bestWindow.toLowerCase();
  const segments = lower.split(/&|,|and/);
  for (const seg of segments) {
    const tokens = seg.match(/[a-z]+/g) || [];
    const matched = tokens
      .map((t) => MONTH_NAME_MAP[t])
      .filter((v): v is number => v !== undefined);
    if (matched.length === 1 && matched[0] === monthIndex) return true;
    if (matched.length >= 2) {
      const start = matched[0];
      const end = matched[matched.length - 1];
      if (start <= end) {
        if (monthIndex >= start && monthIndex <= end) return true;
      } else {
        if (monthIndex >= start || monthIndex <= end) return true;
      }
    }
  }
  return false;
}

export const LuxuryJourneyStudio: React.FC = () => {
  const navigate = useNavigate();
  const { profile, wizardConfig, setWizardConfig, generateAndSaveTrip } = useTravel();

  const [selectedCodes, setSelectedCodes] = useState<string[]>(['IT', 'CH']);
  const [days, setDays] = useState<number>(9);
  const [guests, setGuests] = useState<number>(2);
  const [tier, setTier] = useState<BudgetTier>('Premium');
  const [monthIdx, setMonthIdx] = useState<number>(8); // September

  const availableCountries = useMemo(
    () =>
      STUDIO_COUNTRY_CODES.map((code) => DESTINATIONS.find((d) => d.code === code)).filter(
        (d): d is (typeof DESTINATIONS)[number] => Boolean(d),
      ),
    [],
  );

  const selectedCountries = useMemo(
    () =>
      selectedCodes
        .map((code) => DESTINATIONS.find((d) => d.code === code))
        .filter((d): d is (typeof DESTINATIONS)[number] => Boolean(d)),
    [selectedCodes],
  );

  const toggleCountry = (code: string) => {
    setSelectedCodes((prev) => {
      if (prev.includes(code)) {
        return prev.length > 1 ? prev.filter((c) => c !== code) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), code];
      }
      return [...prev, code];
    });
  };

  const tierObj = TIERS.find((t) => t.id === tier) ?? TIERS[1];

  const metrics = useMemo(() => {
    let totalKm = 0;
    for (let i = 0; i < selectedCountries.length - 1; i++) {
      const a = selectedCountries[i].cities[0];
      const b = selectedCountries[i + 1].cities[0];
      totalKm += haversineKm(a.lat, a.lng, b.lat, b.lng);
    }
    const flightHours = totalKm > 0 ? Math.max(1.2, Number((totalKm / 780 + 0.6).toFixed(1))) : 0;

    const tierKey =
      tier === 'Luxury' ? 'luxury' : tier === 'Premium' ? 'premium' : 'moderate';
    const rooms = Math.max(1, Math.ceil(guests / 2));
    const daysPerCountry = days / Math.max(1, selectedCountries.length);

    let staysUsd = 0;
    let diningUsd = 0;
    let transitUsd = 0;
    let experiencesUsd = 0;

    selectedCountries.forEach((c) => {
      const p = getCountryCostProfile2026(c.code);
      staysUsd += p.hotelNightlyUsd[tierKey] * daysPerCountry * rooms;
      diningUsd += p.dailyMealsUsd[tierKey] * daysPerCountry * guests;
      transitUsd += p.dailyTransitUsd * daysPerCountry * guests;
      const expScale = tier === 'Luxury' ? 1.85 : tier === 'Premium' ? 1.35 : 1.0;
      experiencesUsd += p.dailyExperiencesUsd * daysPerCountry * guests * expScale;
    });

    const staysRounded = Math.round(staysUsd);
    const diningRounded = Math.round(diningUsd);
    const transfersRounded = Math.round(transitUsd);
    const experiencesRounded = Math.round(experiencesUsd);

    const groupTotal = staysRounded + diningRounded + transfersRounded + experiencesRounded;
    const perPersonTotal = Math.round(groupTotal / Math.max(1, guests));

    const seasonMatches = selectedCountries.map((c) => ({
      code: c.code,
      name: c.name,
      flag: c.flag,
      ideal: isMonthInBestWindow(c.bestTimeToVisit, monthIdx),
      window: c.bestTimeToVisit,
    }));

    return {
      totalKm,
      flightHours,
      perPersonTotal,
      groupTotal,
      staysUsd: staysRounded,
      diningUsd: diningRounded,
      transfersUsd: transfersRounded,
      experiencesUsd: experiencesRounded,
      seasonMatches,
    };
  }, [selectedCountries, days, guests, tier, monthIdx]);

  const buildStudioWizardConfig = (): TripWizardConfig => {
    const now = new Date();
    const targetYear = monthIdx < now.getMonth() ? now.getFullYear() + 1 : now.getFullYear();
    const start = new Date(targetYear, monthIdx, 12);
    const end = new Date(start);
    end.setDate(end.getDate() + Math.max(1, days - 1));

    const destinations: SelectedDestination[] = selectedCountries.map((country) => ({
      countryCode: country.code,
      countryName: country.name,
      flag: country.flag,
      continent: country.continent,
      cities: country.cities.slice(0, 2).map((c) => c.name),
      lat: country.cities[0].lat,
      lng: country.cities[0].lng,
    }));

    return {
      ...wizardConfig,
      destinations,
      startDate: start.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
      totalDays: days,
      adults: guests,
      children: 0,
      travelerGroup: guests === 1 ? 'Solo' : guests === 2 ? 'Couple' : 'Group',
      budgetTier: tier,
      customBudgetUsd: metrics.groupTotal,
      accommodation: tier === 'Luxury' ? 'Luxury hotels' : 'Boutique hotels',
      travelPace: tier === 'Luxury' ? 'Relaxed' : 'Balanced',
    };
  };

  const handleInstantCompose = () => {
    const config = buildStudioWizardConfig();
    setWizardConfig(config);
    const created = generateAndSaveTrip(config);
    navigate(`/results/${created.id}`);
  };

  const handleRefineInWizard = () => {
    const config = buildStudioWizardConfig();
    setWizardConfig(config);
    navigate('/wizard');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <ScrollReveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
              Private Journey Composer
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] tracking-tight mt-2 text-balance">
              Calibrate Your Multi-Country Route & Live Budget
            </h2>
          </div>
          <p className="text-sm text-[#5A6275] dark:text-[#9BA7BE] max-w-md leading-relaxed">
            Select up to three countries, adjust length, season, and estate tier, and watch route distances and itemized budgets recalculate instantaneously.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Interactive Configurator */}
          <div className="lg:col-span-7 atelier-card rounded-tl-[36px] rounded-tr-[14px] rounded-br-[36px] rounded-bl-[14px] p-6 sm:p-8 flex flex-col justify-between gap-7">
            {/* Step 1: Country Pairing */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A6275] dark:text-[#9BA7BE]">
                  01. Select 1–3 Countries
                </p>
                <span className="text-xs font-mono-num text-[#C6923A] dark:text-[#E5B45B]">
                  {selectedCodes.length} / 3 active
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {availableCountries.map((country) => {
                  const active = selectedCodes.includes(country.code);
                  return (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => toggleCountry(country.code)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-full border transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0B1324] dark:bg-[#E5B45B] text-[#FAF7F2] dark:text-[#070C18] border-[#0B1324] dark:border-[#E5B45B] shadow-sm'
                          : 'bg-[#FAF7F2] dark:bg-[#162138] text-[#121A2C] dark:text-[#E2E8F0] border-[#E5DDD0] dark:border-[#23304C] hover:border-[#C6923A]'
                      }`}
                    >
                      {country.flag} {country.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Sliders for Duration & Travelers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#EAE2D6] dark:border-[#1E2B45]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1324] dark:text-[#F5F0E6]">
                    <Calendar className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B]" />
                    Journey Length
                  </span>
                  <span className="font-mono-num font-semibold text-[#0B1324] dark:text-[#F5F0E6]">
                    {days} Days
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={21}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  aria-label="Journey length in days"
                  className="w-full accent-[#C6923A] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono-num text-[#5A6275] dark:text-[#9BA7BE]">
                  <span>3d escape</span>
                  <span>12d grand</span>
                  <span>21d odyssey</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1324] dark:text-[#F5F0E6]">
                    <Users className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B]" />
                    Travel Party
                  </span>
                  <span className="font-mono-num font-semibold text-[#0B1324] dark:text-[#F5F0E6]">
                    {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  aria-label="Number of travelers"
                  className="w-full accent-[#C6923A] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono-num text-[#5A6275] dark:text-[#9BA7BE]">
                  <span>Solo</span>
                  <span>Couple / Family</span>
                  <span>8 Private</span>
                </div>
              </div>
            </div>

            {/* Step 3: Travel Tier & Departure Month */}
            <div className="space-y-5 pt-5 border-t border-[#EAE2D6] dark:border-[#1E2B45]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {TIERS.map((item) => {
                  const active = tier === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTier(item.id)}
                      className={`p-3.5 text-left rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0B1324] dark:bg-[#192642] text-white border-[#C6923A] dark:border-[#E5B45B]'
                          : 'bg-[#FAF7F2] dark:bg-[#111B30] text-[#0B1324] dark:text-[#F5F0E6] border-[#E5DDD0] dark:border-[#23304C] hover:border-[#C6923A]/60'
                      }`}
                    >
                      <p className="font-editorial text-lg font-semibold leading-tight">{item.label}</p>
                      <p
                        className={`text-[11px] mt-1 ${
                          active ? 'text-slate-300' : 'text-[#5A6275] dark:text-[#9BA7BE]'
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5A6275] dark:text-[#9BA7BE]">
                  02. Target Departure Month
                </p>
                <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
                  {MONTHS.map((m) => {
                    const active = monthIdx === m.idx;
                    return (
                      <button
                        key={m.short}
                        type="button"
                        onClick={() => setMonthIdx(m.idx)}
                        className={`py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C6923A] dark:bg-[#E5B45B] text-white dark:text-[#070C18] font-semibold'
                            : 'bg-[#F3EDE4] dark:bg-[#162138] text-[#5A6275] dark:text-[#9BA7BE] hover:text-[#0B1324] dark:hover:text-white'
                        }`}
                      >
                        {m.short}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live 3D Luxury Dossier Ledger */}
          <div className="lg:col-span-5">
            <Tilt3DCard maxTilt={4} className="h-full rounded-tl-[14px] rounded-tr-[36px] rounded-br-[14px] rounded-bl-[36px]">
              <div className="h-full rounded-tl-[14px] rounded-tr-[36px] rounded-br-[14px] rounded-bl-[36px] bg-[#0B1324] dark:bg-[#0D1629] text-[#F5F0E6] border border-[#23304C] p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
                <div className="space-y-6">
                  {/* Route Arc Header */}
                  <div className="pb-5 border-b border-white/10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5B45B]">
                      Live Journey Dossier · {MONTHS[monthIdx].full}
                    </p>
                    <h3 className="font-editorial text-3xl font-semibold text-white mt-1.5 leading-tight">
                      {selectedCountries.map((c) => c.name).join(' → ')}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300 font-mono-num">
                      <span className="inline-flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-[#E5B45B]" />
                        {days} Days · {guests} {guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                      {metrics.totalKm > 0 && (
                        <span className="inline-flex items-center gap-1.5">
                          <Plane className="w-3.5 h-3.5 text-[#E5B45B]" />
                          {metrics.totalKm.toLocaleString()} km · ~{metrics.flightHours}h air arc
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Seasonal Alignment Per Stop */}
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Seasonal Fit in {MONTHS[monthIdx].full}
                    </p>
                    <div className="space-y-2">
                      {metrics.seasonMatches.map((item) => (
                        <div
                          key={item.code}
                          className="flex items-center justify-between gap-3 text-xs py-1.5 border-b border-white/6 last:border-0"
                        >
                          <span className="text-slate-200 font-medium">
                            {item.flag} {item.name}
                          </span>
                          <span className="text-right font-mono-num">
                            <span
                              className={
                                item.ideal ? 'text-emerald-300 font-semibold' : 'text-amber-200'
                              }
                            >
                              {item.ideal ? 'Ideal Season' : 'Quiet Shoulder'}
                            </span>
                            <span className="text-slate-500 ml-1.5 hidden sm:inline">
                              · {item.window}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Itemized Cost Breakdown */}
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-slate-400">Estimated Total ({profile.preferredCurrency})</p>
                        <p className="font-editorial text-4xl font-semibold text-white tabular-nums mt-0.5">
                          {formatCurrencyAmount(metrics.groupTotal, profile.preferredCurrency)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] text-slate-400">Per Guest</p>
                        <p className="font-mono-num text-sm font-semibold text-[#E5B45B]">
                          {formatCurrencyAmount(metrics.perPersonTotal, profile.preferredCurrency)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-white/10 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Stays</span>
                        <span className="font-mono-num text-slate-200">
                          {formatCurrencyAmount(metrics.staysUsd, profile.preferredCurrency)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Dining</span>
                        <span className="font-mono-num text-slate-200">
                          {formatCurrencyAmount(metrics.diningUsd, profile.preferredCurrency)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Transfers</span>
                        <span className="font-mono-num text-slate-200">
                          {formatCurrencyAmount(metrics.transfersUsd, profile.preferredCurrency)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Experiences</span>
                        <span className="font-mono-num text-slate-200">
                          {formatCurrencyAmount(metrics.experiencesUsd, profile.preferredCurrency)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Triggers */}
                <div className="pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleInstantCompose}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-[#0B1324] bg-[#E5B45B] hover:bg-[#F3C978] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Compose Full Itinerary
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRefineInWizard}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-semibold text-white bg-white/8 hover:bg-white/15 border border-white/15 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Sliders className="w-3.5 h-3.5 text-[#E5B45B]" />
                    Refine in Wizard
                  </button>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
