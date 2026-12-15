import React, { useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Copy,
  FileDown,
  Info,
  MapPin,
  Printer,
  RefreshCw,
  Sliders,
  Sparkles,
  Train,
  Users,
  Wallet,
} from 'lucide-react';
import { formatCurrencyAmount, getDestinationByCode } from '../data/destinations.ts';
import {
  getScenicTrainsForCountry,
  getSignatureActivitiesForCountry,
} from '../data/countryRailsAndActivities.ts';
import { exportTripToPdf } from '../lib/pdfExporter.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';

export const ItineraryResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    getTripById,
    duplicateTrip,
    regenerateWholeTrip,
    setActiveTripId,
    profile,
  } = useTravel();

  const trip = id ? getTripById(id) : undefined;

  useEffect(() => {
    setActiveTripId(trip?.id ?? null);
    return () => setActiveTripId(null);
  }, [trip?.id, setActiveTripId]);

  const totalBudgetUsd = useMemo(
    () => (trip ? trip.budgetCategories.reduce((s, c) => s + c.estimatedUsd, 0) : 0),
    [trip],
  );

  const scenicRails = useMemo(() => {
    if (!trip) return [];
    if (trip.scenicRailJourneys && trip.scenicRailJourneys.length > 0) {
      return trip.scenicRailJourneys;
    }
    return trip.config.destinations.flatMap((sel) => {
      const dest = getDestinationByCode(sel.countryCode);
      return dest ? getScenicTrainsForCountry(dest) : [];
    });
  }, [trip]);

  const signatureActivities = useMemo(() => {
    if (!trip) return [];
    if (trip.signatureActivities && trip.signatureActivities.length > 0) {
      return trip.signatureActivities;
    }
    return trip.config.destinations.flatMap((sel) => {
      const dest = getDestinationByCode(sel.countryCode);
      return dest ? getSignatureActivitiesForCountry(dest) : [];
    });
  }, [trip]);

  if (!trip) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-24 px-4 text-center">
        <h1 className="font-editorial text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
          Itinerary Not Found
        </h1>
        <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-2">
          This trip may have been deleted from local browser storage.
        </p>
        <Link
          to="/wizard"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl"
        >
          Create a New Itinerary
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] pb-20 transition-colors">
      {/* Editorial Dossier Hero */}
      <section className="relative bg-[#0E172A] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage src={trip.heroImage} alt={trip.title} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D] via-[#0E172A]/78 to-[#090F1D]/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
          <Link
            to="/saved"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white mb-6 no-print"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Saved Trips
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
                Personalized Itinerary Results · Saved Locally
              </p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-balance">
                {trip.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-200">{trip.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 no-print">
              <Link
                to={`/itinerary/${trip.id}`}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#070C18] bg-[#E5B45B] hover:bg-[#F3C978] rounded-full transition-colors whitespace-nowrap shadow-lg"
              >
                <Sliders className="w-4 h-4" />
                Open Interactive Atelier
              </Link>
              <button
                type="button"
                onClick={() => exportTripToPdf(trip, profile.preferredCurrency)}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#F5F0E6] bg-white/15 hover:bg-white/25 border border-[#E5B45B]/45 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileDown className="w-4 h-4 text-[#E5B45B]" />
                Download PDF Dossier
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button
                type="button"
                onClick={() => {
                  const copy = duplicateTrip(trip.id);
                  if (copy) navigate(`/results/${copy.id}`);
                }}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <Copy className="w-4 h-4" />
                Duplicate
              </button>
              <button
                type="button"
                onClick={() => regenerateWholeTrip(trip.id)}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" />
                Regenerate
              </button>
            </div>
          </div>

          {/* 4-Column Overview Strip */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#60A5FA]" /> Route
              </p>
              <p className="font-editorial text-base font-semibold mt-1">
                {trip.selectedCountries.join(' → ')}
              </p>
              <p className="text-xs text-slate-300 mt-0.5 truncate">
                {trip.selectedCities.join(' · ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#60A5FA]" /> Duration
              </p>
              <p className="font-editorial text-base font-semibold mt-1 font-mono-num">
                {trip.totalDays} Days
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                {trip.config.flexibleDates
                  ? 'Flexible schedule'
                  : `${trip.config.startDate} → ${trip.config.endDate}`}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#60A5FA]" /> Travelers
              </p>
              <p className="font-editorial text-base font-semibold mt-1">{trip.travelerSummary}</p>
              <p className="text-xs text-slate-300 mt-0.5">{trip.travelStyle}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5 text-[#F59E0B]" /> Illustrative Total Budget
              </p>
              <p className="font-editorial text-xl font-semibold mt-0.5 font-mono-num text-[#F59E0B]">
                {formatCurrencyAmount(totalBudgetUsd, profile.preferredCurrency)}
              </p>
              <p className="text-xs text-slate-300">
                ~{formatCurrencyAmount(Math.round(totalBudgetUsd / Math.max(1, trip.totalTravelers)), profile.preferredCurrency)} / person est.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        {/* Verification Disclaimer */}
        <div className="atelier-card rounded-2xl p-4 flex items-start gap-3 text-xs text-[#556077] dark:text-[#94A3B8]">
          <Info className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#0E172A] dark:text-[#F3EFE8]">Illustrative Itinerary & Estimates:</strong>{' '}
            This travel plan was generated using local curated destination data and estimated cost models. Verify live opening hours, seasonal weather, entry visas, and booking prices before finalizing reservations.
          </p>
        </div>

        {/* Scenic Train Journeys & Signature Experiences Showcase */}
        {(scenicRails.length > 0 || signatureActivities.length > 0) && (
          <section className="atelier-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B] flex items-center gap-1.5">
                  <Train className="w-3.5 h-3.5" />
                  Scenic Rail &amp; Signature Activities Included
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                  Panoramic Train Journeys &amp; Must-Do Experiences
                </h2>
              </div>
              <span className="text-xs font-mono-num text-[#556077] dark:text-[#94A3B8]">
                {scenicRails.length} scenic rail corridor{scenicRails.length === 1 ? '' : 's'} · {signatureActivities.length} signature activities
              </span>
            </div>

            {scenicRails.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scenicRails.slice(0, 4).map((rail) => (
                  <div
                    key={`${rail.countryCode}-${rail.name}`}
                    className="p-4 sm:p-5 rounded-2xl bg-[#F5EFE6]/85 dark:bg-[#141F35] border border-[#E5DAC8] dark:border-[#233250] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold uppercase tracking-[0.1em] text-[#B8832E] dark:text-[#E5B45B]">
                        {rail.flag} {rail.countryName} · {rail.journeyType}
                      </span>
                      <span className="font-mono-num font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                        {rail.estimatedTicketUsd2026 === 0
                          ? 'Incl.'
                          : `~${formatCurrencyAmount(rail.estimatedTicketUsd2026, profile.preferredCurrency)}`}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      {rail.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] flex items-center gap-1.5">
                      <Train className="w-3.5 h-3.5 shrink-0" />
                      <span>{rail.route}</span>
                    </p>
                    <p className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
                      {rail.scenicHighlight}
                    </p>
                    <p className="text-[11px] font-mono-num text-[#556077] dark:text-slate-400 pt-1">
                      Duration: {rail.duration} · Best window: {rail.bestWindow}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {signatureActivities.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#556077] dark:text-[#94A3B8] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
                  Signature Activities Across Your Route
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {signatureActivities.slice(0, 6).map((item) => (
                    <div
                      key={`${item.countryCode}-${item.title}`}
                      className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] flex flex-col justify-between gap-2"
                    >
                      <div>
                        <p className="text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
                          {item.flag} {item.countryName} · {item.category} · {item.duration}
                        </p>
                        <h4 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1 leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#556077] dark:text-[#9BA7BE] mt-1 leading-relaxed">
                          {item.highlight}
                        </p>
                      </div>
                      <p className="text-[11px] font-mono-num text-[#556077] dark:text-slate-400 pt-2 border-t border-[#EAE4DB] dark:border-[#1E2C45]">
                        2026 est.:{' '}
                        <strong className="text-[#0E172A] dark:text-[#F3EFE8]">
                          {item.estimatedCostUsd2026 === 0
                            ? 'Included / Free'
                            : formatCurrencyAmount(item.estimatedCostUsd2026, profile.preferredCurrency)}
                        </strong>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Day-by-Day Editorial Preview */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                Complete Day-by-Day Itinerary ({trip.days.length} Days)
              </h2>
              <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
                Review every day below or open the Interactive Atelier to balance daily timings, split group budgets, and manage bookings.
              </p>
            </div>
            <Link
              to={`/itinerary/${trip.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1E315E] dark:hover:bg-[#FBBF24] rounded-xl transition-colors no-print"
            >
              Customize in Interactive Atelier
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-6">
            {trip.days.map((day) => (
              <motion.article
                key={day.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="atelier-card rounded-3xl overflow-hidden print-break-inside-avoid shadow-[0_12px_32px_-20px_rgba(11,19,36,0.16)]"
              >
                <div className="px-6 py-4 bg-[#F3EDE4]/85 dark:bg-[#141F36] border-b border-[#E5DDD0] dark:border-[#23304C] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono-num text-[#B8832E] dark:text-[#E5B45B] font-semibold">
                      Day {day.dayNumber} · {day.date} · {day.flag} {day.city}, {day.country}
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] mt-0.5">
                      {day.theme}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-[#5A6275] dark:text-[#9BA7BE]">Est. daily spend</p>
                    <p className="font-mono-num text-sm font-bold text-[#0B1324] dark:text-[#F5F0E6]">
                      {formatCurrencyAmount(day.estimatedDailyExpenseUsd, profile.preferredCurrency)}
                    </p>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <div className="divide-y divide-[#E5DDD0] dark:divide-[#1E2C45]">
                    {day.activities.map((act) => (
                      <div
                        key={act.id}
                        className={`py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-3 ${
                          act.isScenicRail
                            ? 'px-4 my-2 rounded-2xl bg-[#F5EFE6]/90 dark:bg-[#17233B] border border-[#E5B45B]/50 first:pt-3.5 last:pb-3.5'
                            : ''
                        }`}
                      >
                        <div className="md:col-span-2">
                          <p className="font-mono-num text-sm font-bold text-[#0B1324] dark:text-[#F5F0E6]">
                            {act.arrivalTime}
                          </p>
                          <p className="text-xs text-[#C6923A] dark:text-[#E5B45B] font-medium capitalize">
                            {act.timeSlot}
                          </p>
                          <p className="text-[11px] text-[#5A6275] dark:text-slate-400 inline-flex items-center gap-1 mt-1 font-mono-num">
                            <Clock className="w-3 h-3" /> {act.durationMinutes} min
                          </p>
                        </div>
                        <div className="md:col-span-7">
                          {act.isScenicRail && (
                            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8832E] dark:text-[#E5B45B] mb-1">
                              <Train className="w-3.5 h-3.5" />
                              Scenic Train Journey{act.railRoute ? ` · ${act.railRoute}` : ''}
                            </p>
                          )}
                          <h4 className="font-editorial text-xl font-semibold text-[#0B1324] dark:text-[#F5F0E6]">
                            {act.placeName}
                          </h4>
                          <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-0.5">{act.location}</p>
                          <p className="text-sm text-[#556077] dark:text-slate-300 mt-1.5 leading-relaxed">
                            {act.description}
                          </p>
                          <p className="text-xs text-[#0E172A] dark:text-slate-200 mt-1.5">
                            <span className="font-semibold text-[#D97706] dark:text-[#F59E0B]">
                              {act.isScenicRail ? 'Scenic highlight:' : 'Why visit:'}
                            </span>{' '}
                            {act.whyVisit}
                          </p>
                        </div>
                        <div className="md:col-span-3 md:text-right text-xs text-[#556077] dark:text-[#94A3B8] space-y-1">
                          <p className="font-mono-num">
                            {act.isScenicRail ? 'Rail fare est.: ' : 'Entry est.: '}
                            <strong className="text-[#0E172A] dark:text-[#F3EFE8]">
                              {act.entryFeeEstimateUsd === 0
                                ? act.isScenicRail
                                  ? 'Included'
                                  : 'Free'
                                : formatCurrencyAmount(act.entryFeeEstimateUsd, profile.preferredCurrency)}
                            </strong>
                          </p>
                          <p className="font-mono-num">
                            Transit ({act.transportMode}):{' '}
                            <strong className="text-[#0E172A] dark:text-[#F3EFE8]">
                              {formatCurrencyAmount(act.transportExpenseEstimateUsd, profile.preferredCurrency)}
                            </strong>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Day Dining, Stay & Tips Summary */}
                  <div className="pt-4 border-t border-[#EAE4DB] dark:border-[#1E2C45] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1">
                        Food Recommendations
                      </p>
                      {day.foodRecommendations.map((f) => (
                        <p key={`${day.id}-${f.mealType}`} className="text-[#556077] dark:text-[#94A3B8]">
                          <strong className="text-[#0E172A] dark:text-[#F3EFE8]">{f.mealType}:</strong>{' '}
                          {f.name} (~
                          {formatCurrencyAmount(f.estimatedCostPerPersonUsd, profile.preferredCurrency)})
                        </p>
                      ))}
                    </div>
                    <div>
                      <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1">
                        Accommodation Suggestion
                      </p>
                      <p className="text-[#0E172A] dark:text-slate-200 font-medium">
                        {day.accommodationSuggestion.name}
                      </p>
                      <p className="text-[#556077] dark:text-[#94A3B8]">
                        {day.accommodationSuggestion.style} · {day.accommodationSuggestion.neighborhood} · ~
                        {formatCurrencyAmount(day.accommodationSuggestion.nightlyEstimateUsd, profile.preferredCurrency)}/nt
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1">
                        Transit & Local Tips
                      </p>
                      <p className="text-[#556077] dark:text-[#94A3B8]">{day.transportationSuggestion}</p>
                      {day.travelTips[1] && (
                        <p className="text-[#556077] dark:text-slate-400 mt-1">{day.travelTips[1]}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
