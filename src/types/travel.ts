export type Continent =
  | 'Middle East'
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Oceania'
  | 'Antarctica';

export const CONTINENTS: Continent[] = [
  'Middle East',
  'Africa',
  'Asia',
  'Europe',
  'North America',
  'South America',
  'Oceania',
  'Antarctica',
];

export const TRAVEL_INTERESTS = [
  'Adventure',
  'Beaches',
  'Mountains',
  'Nature',
  'Historical places',
  'Culture',
  'Shopping',
  'Food',
  'Nightlife',
  'Photography',
  'Spiritual tourism',
  'Wildlife',
  'Theme parks',
  'Relaxation',
  'Hidden gems',
] as const;

export type TravelInterest = (typeof TRAVEL_INTERESTS)[number];

export type TravelerGroup = 'Solo' | 'Couple' | 'Family' | 'Friends' | 'Group';

export type BudgetTier = 'Budget-friendly' | 'Moderate' | 'Premium' | 'Luxury' | 'Custom';

export type TravelPace = 'Relaxed' | 'Balanced' | 'Fast-paced';

export type AccommodationPref =
  | 'Hostels'
  | 'Budget hotels'
  | 'Boutique hotels'
  | 'Luxury hotels'
  | 'Resorts'
  | 'Homestays';

export type TransportPref =
  | 'Public transportation'
  | 'Rental car'
  | 'Taxi'
  | 'Trains'
  | 'Flights'
  | 'Walking';

export interface CuratedAttraction {
  placeName: string;
  description: string;
  location: string;
  durationMinutes: number;
  entryFeeEstimateUsd: number;
  whyVisit: string;
  interests: TravelInterest[];
  preferredSlot: 'morning' | 'afternoon' | 'evening';
}

export interface CuratedRestaurant {
  name: string;
  cuisine: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Cafe';
  neighborhood: string;
  signatureDish: string;
  estimatedCostPerPersonUsd: number;
  tier: 'Budget-friendly' | 'Moderate' | 'Premium' | 'Luxury';
}

export interface CuratedStay {
  name: string;
  style: AccommodationPref;
  neighborhood: string;
  nightlyEstimateUsd: number;
  highlight: string;
}

export interface CityInfo {
  name: string;
  lat: number;
  lng: number;
  tagline: string;
  localTransportTip: string;
  attractions: CuratedAttraction[];
  restaurants: CuratedRestaurant[];
  stays: CuratedStay[];
}

export interface CountryDestination {
  code: string;
  name: string;
  flag: string;
  continent: Continent;
  heroImage: string;
  tagline: string;
  description: string;
  bestTimeToVisit: string;
  budgetRangePerDayUsd: [number, number];
  currencyCode: string;
  popularInterests: TravelInterest[];
  cities: CityInfo[];
  visaGuidance: string;
  safetyTips: string[];
  localEtiquette: string[];
  packingEssentials: string[];
  trending?: boolean;
  featured?: boolean;
}

export interface SelectedDestination {
  countryCode: string;
  countryName: string;
  flag: string;
  continent: Continent;
  cities: string[];
  lat: number;
  lng: number;
}

export interface TripWizardConfig {
  destinations: SelectedDestination[];
  startDate: string;
  endDate: string;
  totalDays: number;
  flexibleDates: boolean;
  travelerGroup: TravelerGroup;
  adults: number;
  children: number;
  budgetTier: BudgetTier;
  customBudgetUsd: number;
  interests: TravelInterest[];
  travelPace: TravelPace;
  accommodation: AccommodationPref;
  transportation: TransportPref;
  additionalInstructions: string;
}

export interface ActivityItem {
  id: string;
  timeSlot: 'morning' | 'afternoon' | 'evening';
  placeName: string;
  description: string;
  location: string;
  arrivalTime: string;
  durationMinutes: number;
  entryFeeEstimateUsd: number;
  transportExpenseEstimateUsd: number;
  transportMode: string;
  whyVisit: string;
  category: string;
  isScenicRail?: boolean;
  railRoute?: string;
}

export interface ScenicTrainJourney {
  name: string;
  countryCode: string;
  countryName: string;
  flag: string;
  route: string;
  duration: string;
  estimatedTicketUsd2026: number;
  journeyType: 'Scenic Rail' | 'High-Speed Rail' | 'Heritage Steam / Mountain Rail' | 'Scenic Coastal / Island Corridor';
  scenicHighlight: string;
  bestWindow: string;
}

export interface CountrySignatureActivity {
  title: string;
  countryCode: string;
  countryName: string;
  flag: string;
  category: string;
  duration: string;
  estimatedCostUsd2026: number;
  highlight: string;
}

export interface DayFoodRecommendation {
  mealType: 'Breakfast' | 'Lunch' | 'Dinner';
  name: string;
  cuisine: string;
  signatureDish: string;
  neighborhood: string;
  estimatedCostPerPersonUsd: number;
}

export interface ItineraryDay {
  id: string;
  dayNumber: number;
  date: string;
  city: string;
  country: string;
  countryCode: string;
  flag: string;
  lat: number;
  lng: number;
  heroImage: string;
  theme: string;
  activities: ActivityItem[];
  foodRecommendations: DayFoodRecommendation[];
  accommodationSuggestion: {
    name: string;
    style: string;
    neighborhood: string;
    nightlyEstimateUsd: number;
    highlight: string;
  };
  transportationSuggestion: string;
  estimatedDailyExpenseUsd: number;
  travelTips: string[];
  regenCount: number;
}

export type BudgetCategoryKey =
  | 'Flights'
  | 'Accommodation'
  | 'Food'
  | 'Local transportation'
  | 'Activities'
  | 'Attractions'
  | 'Shopping'
  | 'Miscellaneous expenses';

export interface BudgetCategoryItem {
  category: BudgetCategoryKey;
  estimatedUsd: number;
  notes: string;
}

export interface CountryBudgetItem {
  countryCode: string;
  countryName: string;
  flag: string;
  days: number;
  estimatedUsd: number;
}

export interface PackingItem {
  id: string;
  category: 'Documents' | 'Clothing' | 'Tech & Gear' | 'Health & Comfort';
  label: string;
  packed: boolean;
}

export interface BookingVaultItem {
  id: string;
  type: 'Flight' | 'Stay' | 'Rail / Transit' | 'Experience' | 'Document';
  title: string;
  referenceCode: string;
  dateNote: string;
  confirmed: boolean;
}

export interface SavedTrip {
  id: string;
  title: string;
  subtitle: string;
  heroImage: string;
  config: TripWizardConfig;
  selectedCountries: string[];
  selectedCities: string[];
  routeLabels: string[];
  totalDays: number;
  travelerSummary: string;
  totalTravelers: number;
  travelStyle: string;
  days: ItineraryDay[];
  budgetCategories: BudgetCategoryItem[];
  countryBudgets: CountryBudgetItem[];
  packingList: PackingItem[];
  bookingVault?: BookingVaultItem[];
  scenicRailJourneys?: ScenicTrainJourney[];
  signatureActivities?: CountrySignatureActivity[];
  travelNotes: string;
  safetyTips: string[];
  visaGuidance: { country: string; guidance: string }[];
  bestTimeNotes: { country: string; window: string }[];
  status: 'upcoming' | 'draft' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface TravelerProfile {
  name: string;
  homeCity: string;
  bio: string;
  preferredCurrency: string;
  defaultBudgetTier: BudgetTier;
  defaultPace: TravelPace;
  favoriteInterests: TravelInterest[];
}

export interface RoutePreset {
  id: string;
  title: string;
  subtitle: string;
  days: number;
  budgetRange: string;
  heroImage: string;
  destinations: { countryCode: string; cities: string[] }[];
  interests: TravelInterest[];
  pace: TravelPace;
  budgetTier: BudgetTier;
  accommodation: AccommodationPref;
  transportation: TransportPref;
}
