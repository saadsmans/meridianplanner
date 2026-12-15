import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, Compass, Heart, Scale, Sparkles } from 'lucide-react';
import {
  DESTINATIONS,
  RECOMMENDED_ROUTES,
  formatCurrencyAmount,
} from '../data/destinations.ts';
import { TRAVEL_INTERESTS, type TravelInterest } from '../types/travel.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';

const CALENDAR_MONTHS = [
  { key: 'January', short: 'Jan' },
  { key: 'February', short: 'Feb' },
  { key: 'March', short: 'Mar' },
  { key: 'April', short: 'Apr' },
  { key: 'May', short: 'May' },
  { key: 'June', short: 'Jun' },
  { key: 'July', short: 'Jul' },
  { key: 'August', short: 'Aug' },
  { key: 'September', short: 'Sep' },
  { key: 'October', short: 'Oct' },
  { key: 'November', short: 'Nov' },
  { key: 'December', short: 'Dec' },
];

const MONTHS = ['Any Month', ...CALENDAR_MONTHS.map((m) => m.key)];

const MONTH_PATTERNS: Record<string, string[]> = {
  January: ['jan', 'december – march', 'november – march', 'october – march', 'november – april', 'october – april', 'december – february', 'year-round'],
  February: ['feb', 'december – march', 'november – march', 'october – march', 'november – april', 'february – april', 'december – february', 'year-round'],
  March: ['mar', 'march – may', 'october – march', 'november – march', 'november – april', 'february – april', 'year-round'],
  April: ['apr', 'march – may', 'april – june', 'april – october', 'november – april', 'february – april', 'year-round'],
  May: ['may', 'march – may', 'april – june', 'may – june', 'may – october', 'april – october', 'year-round'],
  June: ['jun', 'april – june', 'may – june', 'june – september', 'june – october', 'may – october', 'year-round'],
  July: ['jul', 'june – september', 'june – october', 'july – september', 'july – october', 'may – october', 'april – october', 'year-round'],
  August: ['aug', 'june – september', 'june – october', 'july – september', 'july – october', 'may – october', 'april – october', 'year-round'],
  September: ['sep', 'june – september', 'september – october', 'september – november', 'july – october', 'may – october', 'april – october', 'year-round'],
  October: ['oct', 'october – november', 'september – october', 'october – march', 'october – april', 'july – october', 'may – october', 'year-round'],
  November: ['nov', 'october – november', 'november – march', 'november – april', 'october – march', 'october – april', 'year-round'],
  December: ['dec', 'december – march', 'november – march', 'october – march', 'november – april', 'october – april', 'december – february', 'year-round'],
};

function isOptimalMonth(bestTimeToVisit: string, monthName: string): boolean {
  const lower = bestTimeToVisit.toLowerCase();
  const patterns = MONTH_PATTERNS[monthName] || [];
  return patterns.some((p) => lower.includes(p));
}

export const InspirationPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    addDestination,
    generateFromPreset,
    loadPresetIntoWizard,
    toggleFavorite,
    isFavorite,
    compareCodes,
    toggleCompareCode,
    profile,
  } = useTravel();

  const [month, setMonth] = useState('October');
  const [maxDailyUsd, setMaxDailyUsd] = useState(260);
  const [chosenInterests, setChosenInterests] = useState<TravelInterest[]>(['Culture', 'Food']);

  const toggleInterest = (i: TravelInterest) => {
    setChosenInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  const recommendedDestinations = useMemo(() => {
    const scored = DESTINATIONS.map((dest) => {
      let score = 0;
      if (dest.budgetRangePerDayUsd[0] <= maxDailyUsd) score += 3;
      if (month === 'Any Month') {
        score += 2;
      } else if (isOptimalMonth(dest.bestTimeToVisit, month)) {
        score += 4;
      }
      const interestMatches = chosenInterests.filter((i) => dest.popularInterests.includes(i)).length;
      score += interestMatches * 3;
      return { dest, score, interestMatches };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 6);
  }, [month, maxDailyUsd, chosenInterests]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="border-b border-[#E6E0D7] dark:border-[#1E2C45] pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F59E0B]">
            Travel Inspiration & 12-Month Seasonal Atlas
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] tracking-tight mt-1.5">
            Find Where & When to Go Next
          </h1>
          <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-2 max-w-2xl">
            Explore our 12-month seasonal matrix, match your daily budget and travel interests against global destinations, or launch a curated multi-country route.
          </p>
        </div>

        {/* ==================== 12-MONTH GLOBAL SEASONAL CALENDAR MATRIX ==================== */}
        <section className="atelier-card rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA]" />
                12-Month Global Seasonal Calendar
              </h2>
              <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1">
                Click any month column to highlight destinations in their peak comfort window and sync the recommender below.
              </p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-[#556077] dark:text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#D97706] dark:bg-[#F59E0B]" />
                Optimal Window
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#EAE4DB] dark:bg-[#1E2C45]" />
                Off-Peak / Shoulder
              </span>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <table className="w-full min-w-[740px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#EAE4DB] dark:border-[#1E2C45]">
                  <th className="text-left py-2.5 pr-4 font-semibold text-[#556077] dark:text-[#94A3B8] w-48">
                    Destination
                  </th>
                  {CALENDAR_MONTHS.map((m) => {
                    const active = month === m.key;
                    return (
                      <th key={m.key} className="p-1 text-center">
                        <button
                          type="button"
                          onClick={() => setMonth(active ? 'Any Month' : m.key)}
                          className={`w-full py-1.5 px-1 rounded-lg font-mono-num font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D]'
                              : 'text-[#556077] dark:text-[#94A3B8] hover:bg-[#F5F1EA] dark:hover:bg-[#18233B]'
                          }`}
                        >
                          {m.short}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1ECE4] dark:divide-[#1A263C]">
                {DESTINATIONS.slice(0, 12).map((dest) => {
                  const activeMonthMatch = month !== 'Any Month' && isOptimalMonth(dest.bestTimeToVisit, month);
                  return (
                    <tr
                      key={dest.code}
                      className={`transition-colors ${
                        activeMonthMatch
                          ? 'bg-[#F59E0B]/8 dark:bg-[#F59E0B]/10'
                          : 'hover:bg-[#FAF8F5] dark:hover:bg-[#18233B]/50'
                      }`}
                    >
                      <td className="py-2.5 pr-4">
                        <Link
                          to={`/destinations/${dest.code}`}
                          className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] hover:text-[#2563EB] dark:hover:text-[#60A5FA] flex items-center gap-2"
                        >
                          <span>{dest.flag}</span>
                          <span className="truncate">{dest.name}</span>
                        </Link>
                      </td>
                      {CALENDAR_MONTHS.map((m) => {
                        const optimal = isOptimalMonth(dest.bestTimeToVisit, m.key);
                        const isSelectedCol = month === m.key;
                        return (
                          <td key={`${dest.code}-${m.key}`} className="p-1 text-center">
                            <button
                              type="button"
                              onClick={() => setMonth(m.key)}
                              aria-label={`${dest.name} in ${m.key}: ${optimal ? 'Optimal' : 'Shoulder'}`}
                              className={`w-full h-6 rounded-md transition-all cursor-pointer ${
                                optimal
                                  ? isSelectedCol
                                    ? 'bg-[#D97706] dark:bg-[#F59E0B] ring-2 ring-[#0E172A] dark:ring-white'
                                    : 'bg-[#D97706]/80 dark:bg-[#F59E0B]/75 hover:bg-[#D97706]'
                                  : isSelectedCol
                                    ? 'bg-[#E6E0D7] dark:bg-[#24324E]'
                                    : 'bg-[#F5F1EA] dark:bg-[#152036]'
                              }`}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interactive Local Destination Recommender */}
        <section className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D97706] dark:text-[#F59E0B]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
              Interactive Destination Matcher
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                Preferred Travel Month
              </label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m} className="bg-white dark:bg-[#111A2E]">
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-[#556077] dark:text-[#94A3B8]">
                  Max Estimated Daily Spend
                </label>
                <span className="text-xs font-mono-num font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                  {formatCurrencyAmount(maxDailyUsd, profile.preferredCurrency)} / day
                </span>
              </div>
              <input
                type="range"
                min={60}
                max={600}
                step={20}
                value={maxDailyUsd}
                onChange={(e) => setMaxDailyUsd(Number(e.target.value))}
                className="w-full accent-[#D97706] mt-2 cursor-pointer"
              />
            </div>

            <div className="md:col-span-5">
              <p className="text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                Interests to Prioritize
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TRAVEL_INTERESTS.slice(0, 10).map((interest) => {
                  const active = chosenInterests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D]'
                          : 'bg-[#F5F1EA] dark:bg-[#18233B] text-[#556077] dark:text-[#94A3B8] hover:text-[#0E172A] dark:hover:text-white'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-5 border-t border-[#EAE4DB] dark:border-[#1E2C45]">
            {recommendedDestinations.map(({ dest, interestMatches }) => {
              const fav = isFavorite(dest.code);
              const compared = compareCodes.includes(dest.code);
              return (
                <article
                  key={dest.code}
                  className="bg-[#FAF8F5] dark:bg-[#0D1526] rounded-2xl border border-[#E6E0D7] dark:border-[#24324E] overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Link to={`/destinations/${dest.code}`} className="block w-full h-full">
                      <ResilientImage src={dest.heroImage} alt={dest.name} />
                    </Link>
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleCompareCode(dest.code)}
                        aria-label="Toggle compare"
                        className={`h-8 px-2.5 rounded-full text-[11px] font-semibold flex items-center gap-1 backdrop-blur-sm cursor-pointer ${
                          compared
                            ? 'bg-[#0E172A] text-[#F59E0B]'
                            : 'bg-white/90 dark:bg-[#0E172A]/85 text-[#0E172A] dark:text-[#F3EFE8]'
                        }`}
                      >
                        <Scale className="w-3 h-3" />
                        {compared ? 'Comparing' : 'Compare'}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(dest.code)}
                        aria-label="Toggle favorite"
                        className="w-8 h-8 rounded-full bg-white/90 dark:bg-[#0E172A]/85 flex items-center justify-center text-[#0E172A] dark:text-[#F3EFE8] cursor-pointer"
                      >
                        <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-[#F59E0B] text-[#F59E0B]' : ''}`} />
                      </button>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                      {dest.flag} {dest.continent} · Best {dest.bestTimeToVisit}
                    </p>
                    <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1.5 leading-relaxed line-clamp-2">
                      {dest.tagline}
                    </p>
                    {interestMatches > 0 && (
                      <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mt-2">
                        Matches {interestMatches} of your selected interests
                      </p>
                    )}

                    <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                      <span className="text-xs font-mono-num font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                        Est. {formatCurrencyAmount(dest.budgetRangePerDayUsd[0], profile.preferredCurrency)}+/day
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          addDestination(dest.code);
                          navigate('/wizard');
                        }}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1E315E] dark:hover:bg-[#FBBF24] rounded-lg cursor-pointer"
                      >
                        Start Here
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Curated Multi-Country Blueprints */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F59E0B]">
                International Blueprints
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                Signature Multi-Country Routes
              </h2>
            </div>
            <Link
              to="/planner"
              className="text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] hover:text-[#2563EB] dark:hover:text-[#60A5FA] inline-flex items-center gap-1"
            >
              Build Custom Route <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RECOMMENDED_ROUTES.map((route) => (
              <div
                key={route.id}
                className="atelier-card rounded-2xl overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="sm:w-48 h-44 sm:h-auto shrink-0">
                  <ResilientImage src={route.heroImage} alt={route.title} />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono-num text-[#556077] dark:text-[#94A3B8]">
                      {route.days} days · {route.budgetRange}
                    </p>
                    <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                      {route.title}
                    </h3>
                    <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mt-0.5">
                      {route.subtitle}
                    </p>
                    <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-2">
                      Interests: {route.interests.join(' · ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#EAE4DB] dark:border-[#1E2C45]">
                    <button
                      type="button"
                      onClick={() => {
                        const trip = generateFromPreset(route);
                        navigate(`/results/${trip.id}`);
                      }}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-lg cursor-pointer"
                    >
                      Generate Now
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        loadPresetIntoWizard(route);
                        navigate('/wizard');
                      }}
                      className="px-3.5 py-2 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] cursor-pointer"
                    >
                      Customize
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quiet Editorial Note */}
        <div className="p-5 rounded-2xl atelier-card flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Compass className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA]" />
            <p className="text-sm text-[#141C2F] dark:text-slate-200">
              Want to compare two or three countries side-by-side before combining them into one route?
            </p>
          </div>
          <Link
            to="/compare"
            className="px-5 py-2.5 text-xs font-semibold text-[#0E172A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl"
          >
            Open Compare Studio
          </Link>
        </div>
      </div>
    </div>
  );
};
