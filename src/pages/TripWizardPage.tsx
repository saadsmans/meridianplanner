import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Calendar,
  Check,
  Compass,
  Minus,
  Plus,
  Search,
  Sparkles,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import { DESTINATIONS, RECOMMENDED_ROUTES, getDestinationByCode } from '../data/destinations.ts';
import { getCountryNationwideSummary } from '../data/nationwideRegions.ts';
import { getScenicTrainsForCountry } from '../data/countryRailsAndActivities.ts';
import {
  CONTINENTS,
  TRAVEL_INTERESTS,
  type AccommodationPref,
  type BudgetTier,
  type Continent,
  type TransportPref,
  type TravelInterest,
  type TravelPace,
  type TravelerGroup,
} from '../types/travel.ts';
import { useTravel } from '../context/TravelContext.tsx';

const STEPS = [
  { id: 1, label: 'Destinations' },
  { id: 2, label: 'Travel Dates' },
  { id: 3, label: 'Travelers' },
  { id: 4, label: 'Budget' },
  { id: 5, label: 'Interests' },
  { id: 6, label: 'Preferences' },
  { id: 7, label: 'Review & Notes' },
];

const GROUPS: { id: TravelerGroup; desc: string; defaultAdults: number; defaultChildren: number }[] = [
  { id: 'Solo', desc: 'Independent pace and flexible stops', defaultAdults: 1, defaultChildren: 0 },
  { id: 'Couple', desc: 'Balanced dining, views, and boutique stays', defaultAdults: 2, defaultChildren: 0 },
  { id: 'Family', desc: 'Comfortable transitions and engaging attractions', defaultAdults: 2, defaultChildren: 2 },
  { id: 'Friends', desc: 'Shared adventures, food markets, and nightlife', defaultAdults: 4, defaultChildren: 0 },
  { id: 'Group', desc: 'Coordinated multi-stop group travel', defaultAdults: 6, defaultChildren: 0 },
];

const BUDGET_TIERS: { id: BudgetTier; hint: string }[] = [
  { id: 'Budget-friendly', hint: 'Smart value stays, transit, and street markets' },
  { id: 'Moderate', hint: 'Comfort-first mid-range hotels and curated dining' },
  { id: 'Premium', hint: 'Design boutique hotels, guided experiences, and fine tables' },
  { id: 'Luxury', hint: 'Five-star sanctuaries, private transfers, and tasting menus' },
  { id: 'Custom', hint: 'Set your own total illustrative USD budget target' },
];

const PACES: { id: TravelPace; desc: string }[] = [
  { id: 'Relaxed', desc: '3 unhurried stops per day with generous cafe and rest windows' },
  { id: 'Balanced', desc: '4 well-spaced stops blending landmarks and neighborhoods' },
  { id: 'Fast-paced', desc: '5 curated highlights per day to maximize every hour' },
];

const ACCOMMODATIONS: AccommodationPref[] = [
  'Hostels',
  'Budget hotels',
  'Boutique hotels',
  'Luxury hotels',
  'Resorts',
  'Homestays',
];

const TRANSPORTS: TransportPref[] = [
  'Public transportation',
  'Rental car',
  'Taxi',
  'Trains',
  'Flights',
  'Walking',
];

export const TripWizardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    wizardConfig,
    setWizardConfig,
    addDestination,
    removeDestination,
    moveDestination,
    loadPresetIntoWizard,
    generateAndSaveTrip,
  } = useTravel();

  const [step, setStep] = useState(1);
  const [countrySearch, setCountrySearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'All' | Continent>('All');
  const [validationError, setValidationError] = useState('');
  const [isCrafting, setIsCrafting] = useState(false);

  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = { All: DESTINATIONS.length };
    for (const c of CONTINENTS) {
      counts[c] = DESTINATIONS.filter((d) => d.continent === c).length;
    }
    return counts;
  }, []);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      if (regionFilter !== 'All' && d.continent !== regionFilter) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.continent.toLowerCase().includes(q) ||
        getCountryNationwideSummary(d).toLowerCase().includes(q) ||
        getScenicTrainsForCountry(d).some(
          (t) => t.name.toLowerCase().includes(q) || t.route.toLowerCase().includes(q),
        )
      );
    });
  }, [countrySearch, regionFilter]);

  const syncDatesFromStart = (startIso: string, days: number) => {
    const safeDays = Math.max(1, Math.min(30, days));
    const parsed = new Date(`${startIso}T12:00:00`);
    let endIso = wizardConfig.endDate;
    if (!Number.isNaN(parsed.getTime())) {
      parsed.setDate(parsed.getDate() + safeDays - 1);
      endIso = parsed.toISOString().slice(0, 10);
    }
    setWizardConfig((prev) => ({
      ...prev,
      startDate: startIso,
      endDate: endIso,
      totalDays: safeDays,
    }));
  };

  const syncDaysFromEnd = (endIso: string) => {
    const start = new Date(`${wizardConfig.startDate}T12:00:00`);
    const end = new Date(`${endIso}T12:00:00`);
    if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime())) {
      const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      setWizardConfig((prev) => ({
        ...prev,
        endDate: endIso,
        totalDays: Math.max(1, Math.min(30, diff)),
      }));
    } else {
      setWizardConfig((prev) => ({ ...prev, endDate: endIso }));
    }
  };

  const toggleInterest = (interest: TravelInterest) => {
    setWizardConfig((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const validateCurrentStep = (): boolean => {
    setValidationError('');
    if (step === 1 && wizardConfig.destinations.length === 0) {
      setValidationError('Please select at least one destination country before continuing.');
      return false;
    }
    if (step === 2) {
      if (wizardConfig.totalDays < 1 || wizardConfig.totalDays > 30) {
        setValidationError('Please select a trip duration between 1 and 30 days.');
        return false;
      }
      if (!wizardConfig.flexibleDates && (!wizardConfig.startDate || !wizardConfig.endDate)) {
        setValidationError('Please choose travel start and end dates, or enable Flexible dates.');
        return false;
      }
      if (!wizardConfig.flexibleDates && wizardConfig.endDate < wizardConfig.startDate) {
        setValidationError('End date must be on or after your start date.');
        return false;
      }
    }
    if (step === 3 && wizardConfig.adults < 1) {
      setValidationError('At least 1 adult traveler is required.');
      return false;
    }
    if (step === 4 && wizardConfig.budgetTier === 'Custom' && wizardConfig.customBudgetUsd < 300) {
      setValidationError('Please enter a custom budget estimate of at least $300 USD.');
      return false;
    }
    if (step === 5 && wizardConfig.interests.length === 0) {
      setValidationError('Select at least one travel interest so we can tailor your daily schedule.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(STEPS.length, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setValidationError('');
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerate = () => {
    if (!validateCurrentStep()) return;
    if (wizardConfig.destinations.length === 0) {
      setStep(1);
      setValidationError('Please choose at least one destination before generating.');
      return;
    }
    setIsCrafting(true);
    window.setTimeout(() => {
      const created = generateAndSaveTrip(wizardConfig);
      setIsCrafting(false);
      navigate(`/results/${created.id}`);
    }, 800);
  };

  if (isCrafting) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center bg-[#FAF8F5] dark:bg-[#090F1D]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 rounded-2xl bg-[#0E172A] dark:bg-[#F59E0B] flex items-center justify-center shadow-xl mb-6"
        >
          <Compass className="w-8 h-8 text-[#F59E0B] dark:text-[#090F1D]" />
        </motion.div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
          Crafting Your Personalized Itinerary
        </h2>
        <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-2 max-w-md">
          Sequencing {wizardConfig.totalDays} days across{' '}
          {wizardConfig.destinations.map((d) => d.countryName).join(' → ')}, matching your{' '}
          {wizardConfig.travelPace.toLowerCase()} pace, dining picks, and 8-category budget estimates...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-10 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F59E0B]">
                Step {step} of {STEPS.length} · Progress saved locally
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                {STEPS[step - 1].label}
              </h1>
            </div>
            <span className="font-mono-num text-sm font-semibold text-[#556077] dark:text-[#94A3B8]">
              {Math.round((step / STEPS.length) * 100)}%
            </span>
          </div>

          {/* Step Indicator Bar */}
          <div className="w-full h-2 bg-[#E6E0D7] dark:bg-[#1E2C45] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2563EB] dark:bg-[#F59E0B] transition-all duration-300"
              style={{ width: `${(step / STEPS.length) * 100}%` }}
            />
          </div>

          <div className="hidden md:grid grid-cols-7 gap-2 mt-3">
            {STEPS.map((s) => {
              const completed = s.id < step;
              const current = s.id === step;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (s.id < step) {
                      setValidationError('');
                      setStep(s.id);
                    }
                  }}
                  disabled={s.id > step}
                  className={`text-left text-xs py-1 transition-colors cursor-pointer disabled:cursor-default ${
                    current
                      ? 'font-bold text-[#0E172A] dark:text-[#F3EFE8]'
                      : completed
                        ? 'font-medium text-[#2563EB] dark:text-[#60A5FA] hover:text-[#0E172A] dark:hover:text-white'
                        : 'text-slate-400 dark:text-slate-600'
                  }`}
                >
                  {s.id}. {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Validation Alert */}
        {validationError && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-800 dark:text-red-200 text-sm flex items-center gap-2.5"
          >
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Main Step Card */}
        <div className="atelier-card rounded-2xl p-6 sm:p-8 shadow-xs">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.18 }}
            >
              {/* ==================== STEP 1: DESTINATIONS (WHOLE-COUNTRY NATIONWIDE) ==================== */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-editorial text-3xl font-semibold text-[#0B1324] dark:text-[#F5F0E6]">
                      Which whole countries would you like to explore?
                    </h2>
                    <p className="text-sm text-[#5A6275] dark:text-[#9BA7BE] mt-1">
                      Select one entire country or combine multiple countries — every itinerary covers iconic regions throughout the whole country, never limited to a single city.
                    </p>
                  </div>

                  {/* Quick Route Presets */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[#5A6275] dark:text-[#9BA7BE] mr-1">
                      Quick multi-country routes:
                    </span>
                    {RECOMMENDED_ROUTES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => loadPresetIntoWizard(p)}
                        className="px-3 py-1.5 text-xs font-medium text-[#0B1324] dark:text-[#F5F0E6] bg-[#F3EDE4] dark:bg-[#162138] hover:bg-[#EAE2D6] dark:hover:bg-[#23304C] border border-[#E5DDD0] dark:border-[#23304C] rounded-full transition-colors cursor-pointer"
                      >
                        {p.subtitle}
                      </button>
                    ))}
                  </div>

                  {/* Selected Whole-Country Route Sequence */}
                  {wizardConfig.destinations.length > 0 && (
                    <div className="p-4 sm:p-5 rounded-tl-[24px] rounded-tr-[10px] rounded-br-[24px] rounded-bl-[10px] bg-[#0B1324] dark:bg-[#070C18] border border-white/10 text-white space-y-3">
                      <p className="text-xs text-[#E5B45B] font-semibold uppercase tracking-[0.14em]">
                        Selected Nationwide Route · {wizardConfig.destinations.length} Countr
                        {wizardConfig.destinations.length === 1 ? 'y' : 'ies'}
                      </p>
                      <div className="space-y-2">
                        {wizardConfig.destinations.map((dest, idx) => {
                          const country = getDestinationByCode(dest.countryCode);
                          return (
                            <div
                              key={dest.countryCode}
                              className="p-3.5 rounded-xl bg-white/8 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <p className="font-editorial text-lg font-semibold text-white">
                                  {idx + 1}. {dest.flag} All of {dest.countryName}
                                </p>
                                <p className="text-xs text-slate-300 mt-0.5 truncate">
                                  Whole Country ·{' '}
                                  {country ? getCountryNationwideSummary(country) : dest.continent}
                                </p>
                              </div>

                              <div className="flex items-center gap-1 self-end sm:self-center shrink-0">
                                <button
                                  type="button"
                                  onClick={() => moveDestination(idx, 'up')}
                                  disabled={idx === 0}
                                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 cursor-pointer"
                                  aria-label="Move country earlier"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => moveDestination(idx, 'down')}
                                  disabled={idx === wizardConfig.destinations.length - 1}
                                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 cursor-pointer"
                                  aria-label="Move country later"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeDestination(dest.countryCode)}
                                  className="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/80 cursor-pointer"
                                  aria-label={`Remove ${dest.countryName}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Region Filter Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {(['All', ...CONTINENTS] as const).map((region) => {
                      const isActive = regionFilter === region;
                      return (
                        <button
                          key={region}
                          type="button"
                          onClick={() => setRegionFilter(region)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#0B1324] dark:bg-[#E5B45B] text-white dark:text-[#070C18] shadow-xs'
                              : 'bg-[#F3EDE4] dark:bg-[#162138] text-[#5A6275] dark:text-[#9BA7BE] hover:text-[#0B1324] dark:hover:text-[#F5F0E6] border border-[#E5DDD0] dark:border-[#23304C]'
                          }`}
                        >
                          {region}{' '}
                          <span className="opacity-70 font-mono-num">
                            ({regionCounts[region] ?? 0})
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Searchable Whole-Country Grid */}
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={countrySearch}
                      onChange={(e) => setCountrySearch(e.target.value)}
                      placeholder={`Search ${DESTINATIONS.length} countries or scenic trains across all continents (e.g., Switzerland, Finland, Georgia, Glacier Express, UAE)...`}
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F3EDE4] dark:bg-[#162138] text-[#0B1324] dark:text-[#F5F0E6] placeholder:text-slate-400 border border-[#E5DDD0] dark:border-[#23304C] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C6923A]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-88 overflow-y-auto pr-1">
                    {filteredCountries.map((country) => {
                      const active = wizardConfig.destinations.some(
                        (d) => d.countryCode === country.code,
                      );
                      return (
                        <button
                          key={country.code}
                          type="button"
                          onClick={() =>
                            active
                              ? removeDestination(country.code)
                              : addDestination(country.code)
                          }
                          className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                            active
                              ? 'bg-[#0B1324] dark:bg-[#E5B45B] text-white dark:text-[#070C18] border-[#0B1324] dark:border-[#E5B45B]'
                              : 'bg-white dark:bg-[#162138] text-[#0B1324] dark:text-[#F5F0E6] border-[#E5DDD0] dark:border-[#23304C] hover:border-[#C6923A]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="font-editorial text-lg font-semibold truncate leading-tight">
                              {country.flag} {country.name}
                            </p>
                            <p
                              className={`text-[11px] font-medium mt-1 ${
                                active
                                  ? 'text-[#E5B45B] dark:text-[#070C18]'
                                  : 'text-[#C6923A] dark:text-[#E5B45B]'
                              }`}
                            >
                              Whole Country · {country.continent}
                            </p>
                            <p
                              className={`text-xs truncate mt-0.5 ${
                                active
                                  ? 'text-slate-300 dark:text-[#070C18]/80'
                                  : 'text-[#5A6275] dark:text-[#9BA7BE]'
                              }`}
                            >
                              {getCountryNationwideSummary(country)}
                            </p>
                          </div>
                          {active ? (
                            <Check className="w-4 h-4 text-[#E5B45B] dark:text-[#070C18] shrink-0" />
                          ) : (
                            <Plus className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ==================== STEP 2: TRAVEL DATES ==================== */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      When are you planning to travel?
                    </h2>
                    <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
                      Pick exact dates or toggle flexible dates and specify total trip days.
                    </p>
                  </div>

                  <label className="flex items-center gap-3 p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wizardConfig.flexibleDates}
                      onChange={(e) =>
                        setWizardConfig((prev) => ({ ...prev, flexibleDates: e.target.checked }))
                      }
                      className="w-4 h-4 accent-[#D97706]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                        My dates are flexible
                      </p>
                      <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                        Plan by day numbers (Day 1, Day 2…) without locking calendar dates yet.
                      </p>
                    </div>
                  </label>

                  {!wizardConfig.flexibleDates && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                          Start Date
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="date"
                            value={wizardConfig.startDate}
                            onChange={(e) => syncDatesFromStart(e.target.value, wizardConfig.totalDays)}
                            className="w-full pl-10 pr-4 py-3 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                          End Date
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="date"
                            value={wizardConfig.endDate}
                            min={wizardConfig.startDate}
                            onChange={(e) => syncDaysFromEnd(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="p-5 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                        Total Trip Duration
                      </p>
                      <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-0.5">
                        Recommended at least {Math.max(2, wizardConfig.destinations.length * 2)} days for{' '}
                        {wizardConfig.destinations.length || 1} selected countr
                        {wizardConfig.destinations.length === 1 ? 'y' : 'ies'}.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          syncDatesFromStart(
                            wizardConfig.startDate,
                            Math.max(1, wizardConfig.totalDays - 1),
                          )
                        }
                        className="w-10 h-10 rounded-xl bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-center hover:border-[#2563EB] cursor-pointer"
                        aria-label="Decrease trip days"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-editorial text-xl font-semibold font-mono-num text-[#0E172A] dark:text-[#F3EFE8] w-20 text-center">
                        {wizardConfig.totalDays} {wizardConfig.totalDays === 1 ? 'Day' : 'Days'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          syncDatesFromStart(
                            wizardConfig.startDate,
                            Math.min(30, wizardConfig.totalDays + 1),
                          )
                        }
                        className="w-10 h-10 rounded-xl bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-center hover:border-[#2563EB] cursor-pointer"
                        aria-label="Increase trip days"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 3: TRAVELERS ==================== */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      Who is traveling?
                    </h2>
                    <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
                      Select your traveler group and specify adults and children for accurate budget estimates.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {GROUPS.map((g) => {
                      const active = wizardConfig.travelerGroup === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() =>
                            setWizardConfig((prev) => ({
                              ...prev,
                              travelerGroup: g.id,
                              adults: g.defaultAdults,
                              children: g.defaultChildren,
                            }))
                          }
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D] border-[#0E172A] dark:border-[#F59E0B]'
                              : 'bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border-[#E6E0D7] dark:border-[#24324E] hover:border-[#2563EB]'
                          }`}
                        >
                          <p className="font-editorial text-lg font-semibold">{g.id}</p>
                          <p
                            className={`text-xs mt-1 ${
                              active
                                ? 'text-slate-300 dark:text-[#090F1D]/80'
                                : 'text-[#556077] dark:text-[#94A3B8]'
                            }`}
                          >
                            {g.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                    <div className="p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-between">
                      <div>
                        <p className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                          Adults
                        </p>
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8]">Ages 13 and above</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setWizardConfig((prev) => ({
                              ...prev,
                              adults: Math.max(1, prev.adults - 1),
                            }))
                          }
                          className="w-9 h-9 rounded-lg bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-center cursor-pointer"
                          aria-label="Decrease adults"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-mono-num text-base font-bold w-6 text-center text-[#0E172A] dark:text-[#F3EFE8]">
                          {wizardConfig.adults}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setWizardConfig((prev) => ({
                              ...prev,
                              adults: Math.min(20, prev.adults + 1),
                            }))
                          }
                          className="w-9 h-9 rounded-lg bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-center cursor-pointer"
                          aria-label="Increase adults"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-between">
                      <div>
                        <p className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                          Children
                        </p>
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8]">Ages 0 to 12</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setWizardConfig((prev) => ({
                              ...prev,
                              children: Math.max(0, prev.children - 1),
                            }))
                          }
                          className="w-9 h-9 rounded-lg bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-center cursor-pointer"
                          aria-label="Decrease children"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-mono-num text-base font-bold w-6 text-center text-[#0E172A] dark:text-[#F3EFE8]">
                          {wizardConfig.children}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setWizardConfig((prev) => ({
                              ...prev,
                              children: Math.min(12, prev.children + 1),
                            }))
                          }
                          className="w-9 h-9 rounded-lg bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-center cursor-pointer"
                          aria-label="Increase children"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 4: BUDGET ==================== */}
              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      What is your preferred budget style?
                    </h2>
                    <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
                      This shapes stay recommendations, dining tiers, and illustrative expense breakdowns.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {BUDGET_TIERS.map((tier) => {
                      const active = wizardConfig.budgetTier === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() =>
                            setWizardConfig((prev) => ({ ...prev, budgetTier: tier.id }))
                          }
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D] border-[#0E172A] dark:border-[#F59E0B]'
                              : 'bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border-[#E6E0D7] dark:border-[#24324E] hover:border-[#2563EB]'
                          }`}
                        >
                          <p className="font-editorial text-lg font-semibold">{tier.id}</p>
                          <p
                            className={`text-xs mt-1 leading-relaxed ${
                              active
                                ? 'text-slate-300 dark:text-[#090F1D]/80'
                                : 'text-[#556077] dark:text-[#94A3B8]'
                            }`}
                          >
                            {tier.hint}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {wizardConfig.budgetTier === 'Custom' && (
                    <div className="p-5 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E]">
                      <label className="block text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-2">
                        Target Total Trip Budget (Estimated USD)
                      </label>
                      <div className="flex items-center gap-3 max-w-xs">
                        <span className="text-base font-semibold text-[#556077] dark:text-[#94A3B8]">$</span>
                        <input
                          type="number"
                          min={300}
                          step={100}
                          value={wizardConfig.customBudgetUsd}
                          onChange={(e) =>
                            setWizardConfig((prev) => ({
                              ...prev,
                              customBudgetUsd: Number(e.target.value) || 0,
                            }))
                          }
                          className="w-full px-4 py-2.5 text-base font-bold font-mono-num bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                        />
                      </div>
                      <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-2">
                        We will proportionally allocate your target across all 8 expense categories.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* ==================== STEP 5: INTERESTS ==================== */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                        What inspires this journey?
                      </h2>
                      <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
                        Choose as many interests as you like—our planner prioritizes matching attractions first.
                      </p>
                    </div>
                    <span className="text-xs font-mono-num font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {wizardConfig.interests.length} selected
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {TRAVEL_INTERESTS.map((interest) => {
                      const active = wizardConfig.interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggleInterest(interest)}
                          className={`px-3.5 py-3 rounded-xl border text-xs font-semibold transition-all text-left flex items-center justify-between gap-2 cursor-pointer ${
                            active
                              ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D] border-[#0E172A] dark:border-[#F59E0B]'
                              : 'bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border-[#E6E0D7] dark:border-[#24324E] hover:border-[#2563EB]'
                          }`}
                        >
                          <span className="truncate">{interest}</span>
                          {active && <Check className="w-3.5 h-3.5 text-[#F59E0B] dark:text-[#090F1D] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ==================== STEP 6: TRAVEL PREFERENCES ==================== */}
              {step === 6 && (
                <div className="space-y-7">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      Fine-tune Pace, Stays & Transportation
                    </h2>
                    <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
                      Tell us how full you want each day to feel and how you prefer getting around.
                    </p>
                  </div>

                  {/* Pace */}
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-3">
                      Travel Pace
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {PACES.map((p) => {
                        const active = wizardConfig.travelPace === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() =>
                              setWizardConfig((prev) => ({ ...prev, travelPace: p.id }))
                            }
                            className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                              active
                                ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D] border-[#0E172A] dark:border-[#F59E0B]'
                                : 'bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border-[#E6E0D7] dark:border-[#24324E] hover:border-[#2563EB]'
                            }`}
                          >
                            <p className="font-editorial text-base font-semibold">{p.id}</p>
                            <p
                              className={`text-xs mt-1 leading-relaxed ${
                                active
                                  ? 'text-slate-300 dark:text-[#090F1D]/80'
                                  : 'text-[#556077] dark:text-[#94A3B8]'
                              }`}
                            >
                              {p.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Accommodation */}
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-3">
                      Accommodation Style
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {ACCOMMODATIONS.map((acc) => {
                        const active = wizardConfig.accommodation === acc;
                        return (
                          <button
                            key={acc}
                            type="button"
                            onClick={() =>
                              setWizardConfig((prev) => ({ ...prev, accommodation: acc }))
                            }
                            className={`px-4 py-3 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#2563EB] dark:bg-[#60A5FA] text-white dark:text-[#090F1D] border-[#2563EB] dark:border-[#60A5FA]'
                                : 'bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border-[#E6E0D7] dark:border-[#24324E] hover:border-[#2563EB]'
                            }`}
                          >
                            {acc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Transportation */}
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-3">
                      Preferred Transportation
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {TRANSPORTS.map((tr) => {
                        const active = wizardConfig.transportation === tr;
                        return (
                          <button
                            key={tr}
                            type="button"
                            onClick={() =>
                              setWizardConfig((prev) => ({ ...prev, transportation: tr }))
                            }
                            className={`px-4 py-3 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#2563EB] dark:bg-[#60A5FA] text-white dark:text-[#090F1D] border-[#2563EB] dark:border-[#60A5FA]'
                                : 'bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border-[#E6E0D7] dark:border-[#24324E] hover:border-[#2563EB]'
                            }`}
                          >
                            {tr}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STEP 7: ADDITIONAL INSTRUCTIONS & REVIEW ==================== */}
              {step === 7 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      Additional Instructions & Final Review
                    </h2>
                    <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
                      Add any special notes (celebrations, dietary needs, accessibility, slow mornings) before generating your itinerary.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="wizard-notes"
                      className="block text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1.5"
                    >
                      Describe your ideal trip (optional)
                    </label>
                    <textarea
                      id="wizard-notes"
                      rows={4}
                      value={wizardConfig.additionalInstructions}
                      onChange={(e) =>
                        setWizardConfig((prev) => ({
                          ...prev,
                          additionalInstructions: e.target.value,
                        }))
                      }
                      placeholder="Example: Anniversary celebration, prefer vegetarian-friendly cafes, morning photography walks before crowds, and scenic rail journeys..."
                      className="w-full p-4 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] placeholder:text-slate-400 border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>

                  {/* Clean Trip Review Matrix */}
                  <div className="p-5 rounded-2xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] space-y-4">
                    <h3 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      Trip Configuration Summary
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                      <div>
                        <p className="text-[#556077] dark:text-slate-400">Route</p>
                        <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                          {wizardConfig.destinations.map((d) => `${d.flag} ${d.countryName}`).join(' → ')}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#556077] dark:text-slate-400">Duration & Dates</p>
                        <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5 font-mono-num">
                          {wizardConfig.totalDays} days ·{' '}
                          {wizardConfig.flexibleDates
                            ? 'Flexible dates'
                            : `${wizardConfig.startDate} → ${wizardConfig.endDate}`}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#556077] dark:text-slate-400">Travelers</p>
                        <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                          {wizardConfig.travelerGroup} ({wizardConfig.adults} adult
                          {wizardConfig.adults !== 1 ? 's' : ''}
                          {wizardConfig.children > 0 ? `, ${wizardConfig.children} child` : ''})
                        </p>
                      </div>
                      <div>
                        <p className="text-[#556077] dark:text-slate-400">Budget Style</p>
                        <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                          {wizardConfig.budgetTier}
                          {wizardConfig.budgetTier === 'Custom'
                            ? ` ($${wizardConfig.customBudgetUsd.toLocaleString()} est.)`
                            : ''}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#556077] dark:text-slate-400">Pace & Stays</p>
                        <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                          {wizardConfig.travelPace} · {wizardConfig.accommodation}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#556077] dark:text-slate-400">Transport & Interests</p>
                        <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5 truncate">
                          {wizardConfig.transportation} · {wizardConfig.interests.slice(0, 3).join(', ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Wizard Navigation Footer */}
          <div className="mt-8 pt-6 border-t border-[#EAE4DB] dark:border-[#1E2C45] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] hover:bg-[#EAE4DB] dark:hover:bg-[#24324E] disabled:opacity-40 rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            {step < STEPS.length ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1B2E5B] dark:hover:bg-[#FBBF24] rounded-xl transition-colors cursor-pointer"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGenerate}
                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-[#0E172A] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-xl transition-colors shadow-md cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Generate My Itinerary
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
