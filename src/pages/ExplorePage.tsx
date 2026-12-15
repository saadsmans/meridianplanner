import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Check,
  Compass,
  Heart,
  Plus,
  Scale,
  Search,
  Train,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  DESTINATIONS,
  RECOMMENDED_ROUTES,
  formatCurrencyAmount,
  getDestinationByCode,
} from '../data/destinations.ts';
import {
  getScenicTrainsForCountry,
  getSignatureActivitiesForCountry,
} from '../data/countryRailsAndActivities.ts';
import {
  getCountryNationwideSummary,
  getNationwideRegionsForCountry,
} from '../data/nationwideRegions.ts';
import { getCountryCostProfile2026 } from '../data/countryCosts2026.ts';
import {
  CONTINENTS,
  TRAVEL_INTERESTS,
  type Continent,
  type CountryDestination,
  type TravelInterest,
} from '../types/travel.ts';
import { createDefaultWizardConfig, useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';

interface ExplorePageProps {
  mode: 'explore' | 'planner';
}

export const ExplorePage: React.FC<ExplorePageProps> = ({ mode }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialInterest = (searchParams.get('interest') as TravelInterest | null) || null;
  const initialContinent = (searchParams.get('continent') as Continent | null) || null;

  const {
    wizardConfig,
    addDestination,
    removeDestination,
    moveDestination,
    loadPresetIntoWizard,
    generateAndSaveTrip,
    toggleFavorite,
    isFavorite,
    compareCodes,
    toggleCompareCode,
    profile,
  } = useTravel();

  const [query, setQuery] = useState(initialQuery);
  const [continent, setContinent] = useState<Continent | 'All'>(
    initialContinent && CONTINENTS.includes(initialContinent) ? initialContinent : 'All',
  );
  const [selectedInterest, setSelectedInterest] = useState<TravelInterest | 'All'>(
    initialInterest && TRAVEL_INTERESTS.includes(initialInterest) ? initialInterest : 'All',
  );
  const [budgetFilter, setBudgetFilter] = useState<'all' | 'value' | 'mid' | 'luxury'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'budget-asc' | 'budget-desc' | 'alpha'>('featured');

  useEffect(() => {
    const paramCont = searchParams.get('continent') as Continent | null;
    if (paramCont && CONTINENTS.includes(paramCont)) {
      setContinent(paramCont);
    }
  }, [searchParams]);

  const continentCounts = useMemo(() => {
    const counts: Record<string, number> = { All: DESTINATIONS.length };
    for (const c of CONTINENTS) {
      counts[c] = DESTINATIONS.filter((d) => d.continent === c).length;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DESTINATIONS.filter((d) => {
      if (continent !== 'All' && d.continent !== continent) return false;
      if (selectedInterest !== 'All' && !d.popularInterests.includes(selectedInterest)) return false;
      const dailyFloor = d.budgetRangePerDayUsd[0];
      if (budgetFilter === 'value' && dailyFloor > 90) return false;
      if (budgetFilter === 'mid' && (dailyFloor <= 90 || dailyFloor >= 165)) return false;
      if (budgetFilter === 'luxury' && dailyFloor < 165) return false;
      if (!q) return true;
      const trains = getScenicTrainsForCountry(d);
      const activities = getSignatureActivitiesForCountry(d);
      return (
        d.name.toLowerCase().includes(q) ||
        d.continent.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        getCountryNationwideSummary(d).toLowerCase().includes(q) ||
        trains.some(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.route.toLowerCase().includes(q) ||
            t.scenicHighlight.toLowerCase().includes(q),
        ) ||
        activities.some(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q) ||
            a.highlight.toLowerCase().includes(q),
        ) ||
        d.cities.some(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.attractions.some((a) => a.placeName.toLowerCase().includes(q)),
        )
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'budget-asc') return a.budgetRangePerDayUsd[0] - b.budgetRangePerDayUsd[0];
      if (sortBy === 'budget-desc') return b.budgetRangePerDayUsd[1] - a.budgetRangePerDayUsd[1];
      if (sortBy === 'alpha') return a.name.localeCompare(b.name);
      const scoreA = (a.featured ? 2 : 0) + (a.trending ? 1 : 0);
      const scoreB = (b.featured ? 2 : 0) + (b.trending ? 1 : 0);
      return scoreB - scoreA;
    });
  }, [query, continent, selectedInterest, budgetFilter, sortBy]);

  const handleInstantCountryTrip = (dest: CountryDestination) => {
    const base = createDefaultWizardConfig();
    const trip = generateAndSaveTrip({
      ...base,
      totalDays: 7,
      destinations: [
        {
          countryCode: dest.code,
          countryName: dest.name,
          flag: dest.flag,
          continent: dest.continent,
          cities: ['Whole Country'],
          lat: dest.cities[0].lat,
          lng: dest.cities[0].lng,
        },
      ],
      interests: dest.popularInterests.slice(0, 4),
    });
    navigate(`/results/${trip.id}`);
  };

  const routeIntelligence = useMemo(() => {
    let lowDaily = 0;
    let highDaily = 0;
    let totalRegions = 0;
    const continents = new Set<string>();
    for (const sel of wizardConfig.destinations) {
      const full = getDestinationByCode(sel.countryCode);
      if (!full) continue;
      lowDaily += full.budgetRangePerDayUsd[0];
      highDaily += full.budgetRangePerDayUsd[1];
      totalRegions += getNationwideRegionsForCountry(full).length;
      continents.add(full.continent);
    }
    const count = Math.max(1, wizardConfig.destinations.length);
    return {
      avgLowUsd: Math.round(lowDaily / count),
      avgHighUsd: Math.round(highDaily / count),
      totalRegions,
      continentCount: continents.size,
    };
  }, [wizardConfig.destinations]);

  const isSelected = (code: string) =>
    wizardConfig.destinations.some((d) => d.countryCode === code);

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E6E0D7] dark:border-[#1E2C45]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F59E0B]">
              {mode === 'planner' ? 'Multi-Country Route Builder' : 'Global Destination Directory'}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] tracking-tight mt-1.5 text-balance">
              {mode === 'planner'
                ? 'Build Your Multi-Country Travel Route'
                : 'Explore Destinations Across Seven Continents'}
            </h1>
            <p className="text-sm text-[#5A6275] dark:text-[#9BA7BE] mt-2 max-w-2xl">
              {mode === 'planner'
                ? 'Select one or multiple whole countries, reorder your nationwide route sequence across continents, and proceed to the Smart Trip Configuration Wizard.'
                : 'Search curated countries across all seven continents, filter by continent or travel interest, compare side-by-side, and add nationwide stops directly to your trip.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0B1324] dark:text-[#F5F0E6] bg-white dark:bg-[#111A2E] hover:bg-[#F3EDE4] dark:hover:bg-[#18233B] border border-[#E5DDD0] dark:border-[#23304C] rounded-full transition-colors whitespace-nowrap"
            >
              <Scale className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
              Compare Studio ({compareCodes.length})
            </Link>

            {mode === 'explore' ? (
              <Link
                to="/planner"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F5F0E6] bg-[#0B1324] dark:bg-[#E5B45B] dark:text-[#070C18] hover:bg-[#192847] dark:hover:bg-[#F3C978] rounded-full transition-colors whitespace-nowrap"
              >
                Open Route Builder
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/wizard')}
                disabled={wizardConfig.destinations.length === 0}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#070C18] bg-[#E5B45B] hover:bg-[#C6923A] hover:text-white disabled:opacity-45 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                Continue to Trip Wizard ({wizardConfig.destinations.length})
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Planner Mode: Quick Multi-Country Presets */}
        {mode === 'planner' && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold text-[#556077] dark:text-[#94A3B8]">
                Quick-load a curated multi-country route:
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {RECOMMENDED_ROUTES.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => loadPresetIntoWizard(preset)}
                    className="px-3.5 py-2 text-xs font-medium text-[#0E172A] dark:text-[#F3EFE8] bg-white dark:bg-[#111A2E] hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl transition-colors cursor-pointer"
                  >
                    {preset.subtitle}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter Controls */}
        <div className="mt-8 atelier-card rounded-3xl p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${DESTINATIONS.length} countries, scenic trains, or activities (e.g. Switzerland, Georgia, Bolivia, Glacier Express, Safari)...`}
                aria-label="Search destinations"
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F3EDE4]/70 dark:bg-[#162138] text-[#0B1324] dark:text-[#F5F0E6] placeholder:text-[#5A6275]/75 border border-[#E5DDD0] dark:border-[#23304C] rounded-full focus:outline-none focus:ring-2 focus:ring-[#C6923A] dark:focus:ring-[#E5B45B]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B1324] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-6 flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              {(['All', ...CONTINENTS] as const).map((cont) => (
                <button
                  key={cont}
                  type="button"
                  onClick={() => setContinent(cont)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    continent === cont
                      ? 'bg-[#0B1324] dark:bg-[#E5B45B] text-[#F5F0E6] dark:text-[#070C18]'
                      : 'bg-[#F3EDE4]/70 dark:bg-[#162138] text-[#5A6275] dark:text-[#9BA7BE] hover:text-[#0B1324] dark:hover:text-white'
                  }`}
                >
                  {cont}{' '}
                  <span className="font-mono-num opacity-75">({continentCounts[cont] ?? 0})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Smart Budget Bracket + Sort Controls */}
          <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#1E2C45] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-[#5A6275] dark:text-[#9BA7BE] mr-1">
                Budget:
              </span>
              {(
                [
                  { id: 'all', label: 'All Budgets' },
                  { id: 'value', label: 'Value' },
                  { id: 'mid', label: 'Mid-Range' },
                  { id: 'luxury', label: 'Luxury' },
                ] as const
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBudgetFilter(b.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    budgetFilter === b.id
                      ? 'bg-[#0B1324] dark:bg-[#E5B45B] text-[#F5F0E6] dark:text-[#070C18]'
                      : 'bg-[#F3EDE4]/60 dark:bg-[#162138] text-[#5A6275] dark:text-[#9BA7BE] border border-[#E5DDD0] dark:border-[#23304C] hover:border-[#C6923A]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono-num text-[#5A6275] dark:text-[#9BA7BE]">
                Showing <strong className="text-[#0B1324] dark:text-[#F5F0E6]">{filtered.length}</strong> of{' '}
                {DESTINATIONS.length}
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A6275] dark:text-[#9BA7BE]">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  aria-label="Sort destinations"
                  className="px-3 py-1.5 text-xs font-semibold text-[#0B1324] dark:text-[#F5F0E6] bg-[#F3EDE4]/70 dark:bg-[#162138] border border-[#E5DDD0] dark:border-[#23304C] rounded-full focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured First</option>
                  <option value="budget-asc">Budget: Low → High</option>
                  <option value="budget-desc">Budget: High → Low</option>
                  <option value="alpha">Alphabetical A–Z</option>
                </select>
              </label>
            </div>
          </div>

          {/* Interest Filter Bar */}
          <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#1E2C45] flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs font-semibold text-[#5A6275] dark:text-[#9BA7BE] shrink-0 mr-1">
              Interest:
            </span>
            <button
              type="button"
              onClick={() => setSelectedInterest('All')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedInterest === 'All'
                  ? 'bg-[#C6923A] dark:bg-[#E5B45B] text-white dark:text-[#070C18]'
                  : 'bg-[#F3EDE4]/60 dark:bg-[#162138] text-[#5A6275] dark:text-[#9BA7BE] border border-[#E5DDD0] dark:border-[#23304C] hover:border-[#C6923A]'
              }`}
            >
              All Interests
            </button>
            {TRAVEL_INTERESTS.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => setSelectedInterest(interest)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedInterest === interest
                    ? 'bg-[#C6923A] dark:bg-[#E5B45B] text-white dark:text-[#070C18]'
                    : 'bg-[#F3EDE4]/60 dark:bg-[#162138] text-[#5A6275] dark:text-[#9BA7BE] border border-[#E5DDD0] dark:border-[#23304C] hover:border-[#C6923A]'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid + Trip Route Summary Sidebar */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Destination Cards */}
          <div className={mode === 'planner' || wizardConfig.destinations.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}>
            {filtered.length === 0 ? (
              <div className="atelier-card rounded-2xl p-12 text-center">
                <Compass className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                  No destinations match those filters
                </h3>
                <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
                  Try clearing your search or switching continent and interest filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setContinent('All');
                    setSelectedInterest('All');
                    setBudgetFilter('all');
                  }}
                  className="mt-4 px-5 py-2.5 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 ${
                  mode === 'planner' || wizardConfig.destinations.length > 0
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3'
                } gap-6`}
              >
                {filtered.map((dest) => {
                  const selected = isSelected(dest.code);
                  const fav = isFavorite(dest.code);
                  const compared = compareCodes.includes(dest.code);

                  return (
                    <motion.article
                      key={dest.code}
                      layout
                      className={`atelier-card rounded-3xl overflow-hidden flex flex-col transition-all duration-300 ${
                        selected
                          ? 'border-[#C6923A] dark:border-[#E5B45B] ring-2 ring-[#C6923A]/25 shadow-lg'
                          : 'hover:shadow-[0_20px_45px_-24px_rgba(11,19,36,0.28)] hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-[#18233B]">
                        <Link to={`/destinations/${dest.code}`} className="block w-full h-full">
                          <ResilientImage
                            src={dest.heroImage}
                            alt={dest.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </Link>
                        <div className="absolute top-3 right-3 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleCompareCode(dest.code)}
                            aria-label={compared ? `Remove ${dest.name} from compare` : `Compare ${dest.name}`}
                            title={compared ? 'In Compare Studio' : 'Add to Compare Studio'}
                            className={`h-8 px-2.5 rounded-full backdrop-blur-md flex items-center gap-1 text-[11px] font-semibold shadow-xs transition-colors cursor-pointer ${
                              compared
                                ? 'bg-[#0E172A] text-[#F59E0B] border border-[#F59E0B]/40'
                                : 'bg-white/90 dark:bg-[#0E172A]/85 text-[#0E172A] dark:text-[#F3EFE8] hover:bg-white'
                            }`}
                          >
                            <Scale className="w-3 h-3" />
                            <span>{compared ? 'Comparing' : 'Compare'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(dest.code)}
                            aria-label={fav ? `Remove ${dest.name} from favorites` : `Favorite ${dest.name}`}
                            className="w-8 h-8 rounded-full bg-white/90 dark:bg-[#0E172A]/85 backdrop-blur-md flex items-center justify-center text-[#0E172A] dark:text-[#F3EFE8] shadow-xs hover:bg-white cursor-pointer"
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                fav ? 'fill-[#F59E0B] text-[#F59E0B]' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col">
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                          {dest.flag} {dest.continent} · {dest.bestTimeToVisit}
                        </p>

                        <Link to={`/destinations/${dest.code}`} className="mt-1 block">
                          <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors">
                            {dest.name}
                          </h3>
                        </Link>

                        <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1.5 leading-relaxed line-clamp-2">
                          {dest.description}
                        </p>

                        {/* Whole-Country Nationwide Coverage & Scenic Rail Summary */}
                        <div className="mt-3.5 pt-3 border-t border-[#EAE2D6]/70 dark:border-[#1E2B45] space-y-2">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C6923A] dark:text-[#E5B45B] mb-1">
                              Whole-Country Nationwide Coverage
                            </p>
                            <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE] leading-relaxed">
                              {getCountryNationwideSummary(dest)}
                            </p>
                          </div>
                          {(() => {
                            const flagshipRail = getScenicTrainsForCountry(dest)[0];
                            if (!flagshipRail) return null;
                            return (
                              <p className="text-[11px] text-[#2563EB] dark:text-[#60A5FA] flex items-center gap-1.5 pt-1 truncate">
                                <Train className="w-3.5 h-3.5 shrink-0 text-[#C6923A] dark:text-[#E5B45B]" />
                                <span className="truncate font-medium">
                                  Scenic Rail: {flagshipRail.name}
                                </span>
                              </p>
                            );
                          })()}
                        </div>

                        <div className="mt-auto pt-4 border-t border-[#EAE4DB] dark:border-[#1E2C45] flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[11px] text-[#556077] dark:text-slate-400">
                              2026 {getCountryCostProfile2026(dest.code).costLevel2026} · /day
                            </p>
                            <p className="text-xs font-semibold font-mono-num text-[#0E172A] dark:text-[#F3EFE8]">
                              {formatCurrencyAmount(dest.budgetRangePerDayUsd[0], profile.preferredCurrency)}–
                              {formatCurrencyAmount(dest.budgetRangePerDayUsd[1], profile.preferredCurrency)}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleInstantCountryTrip(dest)}
                              title={`Generate instant 7-day nationwide itinerary for ${dest.name}`}
                              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold text-[#C6923A] dark:text-[#E5B45B] hover:bg-[#F3EDE4] dark:hover:bg-[#162138] border border-[#E5DDD0] dark:border-[#23304C] rounded-full whitespace-nowrap transition-colors cursor-pointer"
                            >
                              <Zap className="w-3 h-3" />
                              Plan
                            </button>
                            <Link
                              to={`/destinations/${dest.code}`}
                              className="px-2.5 py-2 text-xs font-medium text-[#5A6275] dark:text-[#9BA7BE] hover:text-[#0B1324] dark:hover:text-white border border-[#E5DDD0] dark:border-[#23304C] rounded-full whitespace-nowrap"
                            >
                              Guide
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                selected ? removeDestination(dest.code) : addDestination(dest.code)
                              }
                              className={`inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                                selected
                                  ? 'bg-[#C6923A] dark:bg-[#E5B45B] text-white dark:text-[#070C18] hover:bg-[#B07E2C]'
                                  : 'bg-[#0B1324] dark:bg-[#1E2C45] text-[#F5F0E6] hover:bg-[#C6923A] dark:hover:bg-[#E5B45B] dark:hover:text-[#070C18]'
                              }`}
                            >
                              {selected ? (
                                <>
                                  <Check className="w-3.5 h-3.5" /> Added
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" /> Add
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Selected Multi-Country Trip Summary Sidebar */}
          {(mode === 'planner' || wizardConfig.destinations.length > 0) && (
            <aside className="lg:col-span-4 lg:sticky lg:top-24 atelier-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                    Your Trip Route
                  </h2>
                  <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-0.5 tabular-nums">
                    {wizardConfig.destinations.length} countr
                    {wizardConfig.destinations.length === 1 ? 'y' : 'ies'} selected
                  </p>
                </div>
                {wizardConfig.destinations.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      wizardConfig.destinations.forEach((d) => removeDestination(d.countryCode));
                    }}
                    className="text-xs text-[#556077] dark:text-[#94A3B8] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {wizardConfig.destinations.length === 0 ? (
                <div className="p-6 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-dashed border-[#D8D0C3] dark:border-[#2B3B5E] text-center">
                  <p className="text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                    No destinations added yet
                  </p>
                  <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1">
                    Click <strong>Add</strong> on any country card or load a preset route like India → Thailand → Singapore → Malaysia.
                  </p>
                </div>
              ) : (
                <>
                  {/* Visual Sequence Ribbon + Live Route Intelligence */}
                  <div className="p-4 rounded-2xl bg-[#0B1324] dark:bg-[#070C18] border border-[#E5B45B]/25 text-white text-xs leading-relaxed space-y-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#E5B45B] font-semibold mb-1">
                        Route Sequence
                      </p>
                      <p className="font-editorial text-base font-semibold">
                        {wizardConfig.destinations.map((d) => `${d.flag} ${d.countryName}`).join(' → ')}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-white/10">
                      <div>
                        <p className="text-[10px] text-slate-400">Regions</p>
                        <p className="font-mono-num text-xs font-bold text-[#F5F0E6]">
                          {routeIntelligence.totalRegions}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400">Continents</p>
                        <p className="font-mono-num text-xs font-bold text-[#F5F0E6]">
                          {routeIntelligence.continentCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400">Est. / Day</p>
                        <p className="font-mono-num text-xs font-bold text-[#E5B45B]">
                          {formatCurrencyAmount(routeIntelligence.avgLowUsd, profile.preferredCurrency)}+
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Ordered Editable Destination List */}
                  <div className="space-y-3">
                    {wizardConfig.destinations.map((dest, index) => (
                      <div
                        key={dest.countryCode}
                        className="p-3.5 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-mono-num text-[#C6923A] dark:text-[#E5B45B] font-semibold">
                            Stop {index + 1}
                          </p>
                          <p className="font-editorial text-base font-semibold text-[#0B1324] dark:text-[#F5F0E6]">
                            {dest.flag} All of {dest.countryName}
                          </p>
                          <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE] mt-0.5 truncate">
                            Whole Country ·{' '}
                            {(() => {
                              const full = getDestinationByCode(dest.countryCode);
                              return full ? getCountryNationwideSummary(full) : dest.continent;
                            })()}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => moveDestination(index, 'up')}
                            disabled={index === 0}
                            aria-label={`Move ${dest.countryName} earlier`}
                            className="p-1.5 rounded-lg text-[#556077] dark:text-[#94A3B8] hover:bg-white dark:hover:bg-[#111A2E] hover:text-[#0E172A] dark:hover:text-white disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveDestination(index, 'down')}
                            disabled={index === wizardConfig.destinations.length - 1}
                            aria-label={`Move ${dest.countryName} later`}
                            className="p-1.5 rounded-lg text-[#556077] dark:text-[#94A3B8] hover:bg-white dark:hover:bg-[#111A2E] hover:text-[#0E172A] dark:hover:text-white disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeDestination(dest.countryCode)}
                            aria-label={`Remove ${dest.countryName}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/wizard')}
                    className="w-full py-3.5 px-4 text-sm font-semibold text-[#0E172A] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Configure Dates & Budget
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
