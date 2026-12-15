import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Compass,
  GitCompare,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DESTINATIONS,
  formatCurrencyAmount,
  getDestinationByCode,
} from '../data/destinations.ts';
import { getCountryCostProfile2026 } from '../data/countryCosts2026.ts';
import { getCountryNationwideSummary } from '../data/nationwideRegions.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';

function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

export const ComparePage: React.FC = () => {
  const navigate = useNavigate();
  const { compareCodes, toggleCompareCode, setCompareCodes, addDestination, profile } = useTravel();

  const compared = useMemo(
    () =>
      compareCodes
        .map((code) => getDestinationByCode(code))
        .filter((d): d is NonNullable<typeof d> => Boolean(d)),
    [compareCodes],
  );

  const sharedInterests = useMemo(() => {
    if (compared.length < 2) return [];
    return compared[0].popularInterests.filter((interest) =>
      compared.every((d) => d.popularInterests.includes(interest)),
    );
  }, [compared]);

  const handleCombineRoute = () => {
    compared.forEach((d) => addDestination(d.code));
    navigate('/wizard');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E6E0D7] dark:border-[#24324E]">
          <div>
            <p className="text-sm font-medium text-[#D97706] dark:text-[#F59E0B] flex items-center gap-1.5">
              <GitCompare className="w-4 h-4" />
              Side-by-Side Comparison Studio
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] tracking-tight mt-1.5 text-balance">
              Compare Destinations With Clarity
            </h1>
            <p className="text-sm text-[#5C6578] dark:text-[#9AA6BD] mt-2 max-w-2xl">
              Select up to three countries to weigh estimated daily budgets, ideal seasons, signature cities, flight distances, and combine them into one multi-country route.
            </p>
          </div>

          {compared.length >= 2 && (
            <button
              type="button"
              onClick={handleCombineRoute}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1B2A4A] dark:hover:bg-[#E58E26] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              Combine Into Multi-Country Trip
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Country Picker Bar */}
        <div className="bg-white dark:bg-[#111A2E] rounded-2xl border border-[#E6E0D7] dark:border-[#24324E] p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold text-[#5C6578] dark:text-[#9AA6BD]">
              Select up to 3 countries to compare ({compared.length}/3 active):
            </p>
            {compared.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareCodes([])}
                className="text-xs text-slate-400 hover:text-red-500 cursor-pointer"
              >
                Clear selection
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {DESTINATIONS.map((d) => {
              const active = compareCodes.includes(d.code);
              return (
                <button
                  key={d.code}
                  type="button"
                  onClick={() => toggleCompareCode(d.code)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D] border-[#0E172A] dark:border-[#F59E0B]'
                      : 'bg-[#FAF8F5] dark:bg-[#18233B] text-[#141C2F] dark:text-[#F3EFE8] border-[#E6E0D7] dark:border-[#24324E] hover:border-[#D97706]'
                  }`}
                >
                  <span>{d.flag}</span>
                  <span>{d.name}</span>
                  {active ? <X className="w-3 h-3 ml-0.5" /> : <Plus className="w-3 h-3 ml-0.5 opacity-50" />}
                </button>
              );
            })}
          </div>
        </div>

        {compared.length === 0 ? (
          <div className="bg-white dark:bg-[#111A2E] rounded-2xl border border-[#E6E0D7] dark:border-[#24324E] p-14 text-center">
            <Compass className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
              Pick at least two countries above
            </h2>
            <p className="text-sm text-[#5C6578] dark:text-[#9AA6BD] mt-1">
              We will line up their estimated budgets, seasons, attractions, and geographic proximity side by side.
            </p>
          </div>
        ) : (
          <>
            {/* Comparison Cards Matrix */}
            <div
              className={`grid grid-cols-1 ${
                compared.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
              } gap-6`}
            >
              {compared.map((dest) => {
                const cost2026 = getCountryCostProfile2026(dest.code);
                const weekAllInMid =
                  cost2026.roundTripFlightUsd +
                  (cost2026.hotelNightlyUsd.moderate +
                    cost2026.dailyMealsUsd.moderate +
                    cost2026.dailyTransitUsd +
                    cost2026.dailyExperiencesUsd) *
                    7;
                return (
                  <article
                    key={dest.code}
                    className="bg-white dark:bg-[#111A2E] rounded-2xl border border-[#E6E0D7] dark:border-[#24324E] overflow-hidden flex flex-col"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <ResilientImage src={dest.heroImage} alt={dest.name} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D]/85 via-transparent to-transparent" />
                      <button
                        type="button"
                        onClick={() => toggleCompareCode(dest.code)}
                        aria-label={`Remove ${dest.name}`}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#0E172A] flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-4 left-5 right-5 text-white">
                        <p className="text-xs text-[#F59E0B] font-medium">
                          {dest.flag} {dest.continent} · {cost2026.costLevel2026}
                        </p>
                        <h2 className="font-editorial text-2xl font-semibold mt-0.5">{dest.name}</h2>
                      </div>
                    </div>

                    <div className="p-6 space-y-5 flex-1 flex flex-col">
                      <p className="text-sm text-[#5C6578] dark:text-[#9AA6BD] leading-relaxed">
                        {dest.tagline}
                      </p>

                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E6E0D7] dark:border-[#24324E]">
                        <div>
                          <p className="text-[11px] text-slate-400">2026 Daily Budget</p>
                          <p className="font-mono-num text-sm font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                            {formatCurrencyAmount(dest.budgetRangePerDayUsd[0], profile.preferredCurrency)}–
                            {formatCurrencyAmount(dest.budgetRangePerDayUsd[1], profile.preferredCurrency)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-slate-400">2026 7-Day All-In (Mid)</p>
                          <p className="font-mono-num text-sm font-bold text-[#D97706] dark:text-[#F59E0B] mt-0.5">
                            ~{formatCurrencyAmount(weekAllInMid, profile.preferredCurrency)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-slate-400">2026 Flight Est. (RT)</p>
                          <p className="font-mono-num text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                            ~{formatCurrencyAmount(cost2026.roundTripFlightUsd, profile.preferredCurrency)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-slate-400">2026 Hotel / Night</p>
                          <p className="font-mono-num text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                            {formatCurrencyAmount(cost2026.hotelNightlyUsd.moderate, profile.preferredCurrency)} (Mod)
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div>
                          <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                            Best Travel Window
                          </p>
                          <p className="text-[#5C6578] dark:text-[#9AA6BD] mt-0.5">
                            {dest.bestTimeToVisit}
                          </p>
                        </div>

                        <div>
                          <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                            Nationwide Regions Covered
                          </p>
                          <p className="text-[#5C6578] dark:text-[#9AA6BD] mt-0.5">
                            {getCountryNationwideSummary(dest)}
                          </p>
                        </div>

                        <div>
                          <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                            Strongest Interests
                          </p>
                          <p className="text-[#5C6578] dark:text-[#9AA6BD] mt-0.5">
                            {dest.popularInterests.join(' · ')}
                          </p>
                        </div>

                        <div>
                          <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />
                            2026 Taxes, Permits &amp; Entry Fees
                          </p>
                          <p className="text-[#5C6578] dark:text-[#9AA6BD] mt-0.5 leading-relaxed">
                            {cost2026.taxAndVisaNote2026}
                          </p>
                        </div>
                      </div>

                      <div className="mt-auto pt-4 border-t border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-between gap-2">
                        <Link
                          to={`/destinations/${dest.code}`}
                          className="text-xs font-semibold text-[#5C6578] dark:text-[#9AA6BD] hover:text-[#0E172A] dark:hover:text-white"
                        >
                          Full Country Guide
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            addDestination(dest.code);
                            navigate('/wizard');
                          }}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#2563EB] rounded-xl cursor-pointer"
                        >
                          Plan {dest.name}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Distance & Synergy Analysis + Map */}
            {compared.length >= 2 && (
              <div className="space-y-6">
                <div className="bg-white dark:bg-[#111A2E] rounded-2xl border border-[#E6E0D7] dark:border-[#24324E] p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                      Geographic Distance Between Stops
                    </h3>
                    <div className="mt-3 space-y-2 text-xs">
                      {compared.slice(0, -1).map((a, idx) => {
                        const b = compared[idx + 1];
                        const km = haversineKm(a.cities[0], b.cities[0]);
                        const approxFlightHrs = Math.max(1, Math.round((km / 800) * 10) / 10);
                        return (
                          <div
                            key={`${a.code}-${b.code}`}
                            className="flex items-center justify-between py-2 border-b border-[#E6E0D7]/60 dark:border-[#24324E] last:border-0"
                          >
                            <span className="font-medium text-[#141C2F] dark:text-[#F3EFE8]">
                              {a.flag} All of {a.name} → {b.flag} All of {b.name}
                            </span>
                            <span className="font-mono-num text-[#5C6578] dark:text-[#9AA6BD]">
                              ~{km.toLocaleString()} km · ~{approxFlightHrs}h flight est.
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                      Shared Travel Synergy
                    </h3>
                    <p className="text-xs text-[#5C6578] dark:text-[#9AA6BD] mt-2 leading-relaxed">
                      {sharedInterests.length > 0
                        ? `These destinations overlap strongly on ${sharedInterests.join(', ')}, making them natural companions for a cohesive trip.`
                        : 'These destinations offer a rich contrast of distinct landscapes and cultural atmospheres in a single itinerary.'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
