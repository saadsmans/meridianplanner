import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Heart,
  Info,
  MapPin,
  Scale,
  ShieldCheck,
  Utensils,
  Bed,
  Clock,
  Plane,
  Receipt,
  Train,
  Compass,
  Sparkles,
  Globe2,
  Plug,
  Droplets,
  CreditCard,
  Smartphone,
  PhoneCall,
  Car,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { formatCurrencyAmount, getDestinationByCode } from '../data/destinations.ts';
import { getCountryCostProfile2026 } from '../data/countryCosts2026.ts';
import { getCountryVisual } from '../data/countryVisuals.ts';
import {
  getScenicTrainsForCountry,
  getSignatureActivitiesForCountry,
} from '../data/countryRailsAndActivities.ts';
import {
  getCountryNationwideSummary,
  getNationwideRegionsForCountry,
} from '../data/nationwideRegions.ts';
import { getCountryDeepIntel, type RouteBlueprint } from '../data/countryDeepIntel.ts';
import { createDefaultWizardConfig, useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';

export const DestinationDetailPage: React.FC = () => {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const {
    addDestination,
    generateAndSaveTrip,
    toggleFavorite,
    isFavorite,
    compareCodes,
    toggleCompareCode,
    recordViewedDestination,
    profile,
  } = useTravel();

  const destination = code ? getDestinationByCode(code) : undefined;

  useEffect(() => {
    if (destination) {
      recordViewedDestination(destination.code);
    }
  }, [destination?.code, recordViewedDestination]);

  if (!destination) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-24 px-4 text-center">
        <h1 className="font-editorial text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
          Destination Not Found
        </h1>
        <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-2">
          We could not find that country in our curated travel directory.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Explore
        </Link>
      </div>
    );
  }

  const fav = isFavorite(destination.code);
  const compared = compareCodes.includes(destination.code);
  const nationwideRegions = getNationwideRegionsForCountry(destination);
  const cost2026 = getCountryCostProfile2026(destination.code);
  const visualMeta = getCountryVisual(destination.code);
  const scenicTrains = getScenicTrainsForCountry(destination);
  const signatureActivities = getSignatureActivitiesForCountry(destination);
  const deepIntel = getCountryDeepIntel(destination);

  const handleGenerateBlueprint = (bp: RouteBlueprint) => {
    const base = createDefaultWizardConfig();
    const created = generateAndSaveTrip({
      ...base,
      totalDays: bp.days,
      budgetTier: bp.budgetTier,
      travelPace: bp.pace,
      transportation: bp.transportation,
      interests: bp.interests,
      destinations: [
        {
          countryCode: destination.code,
          countryName: destination.name,
          flag: destination.flag,
          continent: destination.continent,
          cities: ['Whole Country'],
          lat: destination.cities[0]?.lat ?? 0,
          lng: destination.cities[0]?.lng ?? 0,
        },
      ],
    });
    navigate(`/results/${created.id}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] pb-20 transition-colors">
      {/* Immersive Destination Hero */}
      <section className="relative h-[460px] sm:h-[520px] pt-20 bg-[#0E172A] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={destination.heroImage}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D]/94 via-[#090F1D]/45 to-[#090F1D]/20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Destinations
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-sm text-[#F59E0B] font-medium">
                {destination.flag} {destination.continent} · Best window: {destination.bestTimeToVisit}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight mt-1">
                {destination.name}
              </h1>
              <p className="text-base text-slate-200 mt-2 max-w-2xl">{destination.tagline}</p>
              <p className="text-xs text-slate-300/85 mt-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E5B45B]" />
                Featured Landmark: {visualMeta.landmarkLabel}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (!compared) toggleCompareCode(destination.code);
                  navigate('/compare');
                }}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-white/14 hover:bg-white/24 backdrop-blur-md border border-white/25 rounded-xl transition-colors cursor-pointer"
              >
                <Scale className="w-4 h-4 text-[#F59E0B]" />
                {compared ? 'View Comparison' : 'Compare'}
              </button>
              <button
                type="button"
                onClick={() => toggleFavorite(destination.code)}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-white/14 hover:bg-white/24 backdrop-blur-md border border-white/25 rounded-xl transition-colors cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${fav ? 'fill-[#F59E0B] text-[#F59E0B]' : ''}`} />
                {fav ? 'Saved' : 'Favorite'}
              </button>
              <button
                type="button"
                onClick={() => {
                  addDestination(destination.code);
                  navigate('/wizard');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0E172A] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-xl transition-colors cursor-pointer"
              >
                Plan a Trip Here
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Overview & Key Facts Strip */}
        <div className="atelier-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
              Destination Overview
            </h2>
            <p className="text-sm sm:text-base text-[#556077] dark:text-[#94A3B8] leading-relaxed">
              {destination.description}
            </p>
            <p className="text-xs text-[#556077] dark:text-slate-400">
              Signature interests: {destination.popularInterests.join(' · ')}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-5 border-t lg:border-t-0 lg:border-l border-[#EAE4DB] dark:border-[#1E2C45] pt-5 lg:pt-0 lg:pl-8">
            <div>
              <p className="text-xs text-[#556077] dark:text-[#94A3B8] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                Best Time to Visit
              </p>
              <p className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                {destination.bestTimeToVisit}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#556077] dark:text-[#94A3B8]">2026 Daily Budget / Person</p>
              <p className="font-editorial text-base font-semibold font-mono-num text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                {formatCurrencyAmount(destination.budgetRangePerDayUsd[0], profile.preferredCurrency)}–
                {formatCurrencyAmount(destination.budgetRangePerDayUsd[1], profile.preferredCurrency)}
              </p>
              <p className="text-[11px] text-[#C6923A] dark:text-[#E5B45B] font-medium">
                2026 {cost2026.costLevel2026} Tier · Excl. airfare
              </p>
            </div>
            <div>
              <p className="text-xs text-[#556077] dark:text-[#94A3B8]">Local Currency</p>
              <p className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                {destination.currencyCode}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#556077] dark:text-[#94A3B8]">Trip Coverage</p>
              <p className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                Whole Country ({nationwideRegions.length} Regions)
              </p>
              <p className="text-[11px] text-slate-400 line-clamp-1">
                {getCountryNationwideSummary(destination)}
              </p>
            </div>
          </div>
        </div>

        {/* 2026 Real-World Travel Cost Intelligence Card */}
        <section className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
                2026 Real-World Pricing Benchmarks
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                What {destination.name} Actually Costs in 2026
              </h2>
            </div>
            <span className="text-xs font-mono-num text-[#556077] dark:text-[#94A3B8]">
              Shown in {profile.preferredCurrency} · Per-person &amp; double-room averages
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#F5EFE6] dark:bg-[#141F35] border border-[#E6DFD3] dark:border-[#233250]">
              <p className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] flex items-center gap-1.5">
                <Plane className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
                Round-Trip Flight (2026)
              </p>
              <p className="font-mono-num text-xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1.5">
                ~{formatCurrencyAmount(cost2026.roundTripFlightUsd, profile.preferredCurrency)}
              </p>
              <p className="text-[11px] text-[#556077] dark:text-slate-400 mt-1">
                Int&apos;l Economy RT · Regional hop ~
                {formatCurrencyAmount(cost2026.regionalHopFlightUsd, profile.preferredCurrency)}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F5EFE6] dark:bg-[#141F35] border border-[#E6DFD3] dark:border-[#233250]">
              <p className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] flex items-center gap-1.5">
                <Bed className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
                Nightly Stay (Double Room)
              </p>
              <p className="font-mono-num text-xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1.5">
                {formatCurrencyAmount(cost2026.hotelNightlyUsd.moderate, profile.preferredCurrency)}
                <span className="text-xs font-normal text-slate-400"> / night</span>
              </p>
              <p className="text-[11px] text-[#556077] dark:text-slate-400 mt-1">
                Value {formatCurrencyAmount(cost2026.hotelNightlyUsd.budget, profile.preferredCurrency)} · 5★ Luxury{' '}
                {formatCurrencyAmount(cost2026.hotelNightlyUsd.luxury, profile.preferredCurrency)}+
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F5EFE6] dark:bg-[#141F35] border border-[#E6DFD3] dark:border-[#233250]">
              <p className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
                Daily Dining / Person
              </p>
              <p className="font-mono-num text-xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1.5">
                {cost2026.dailyMealsUsd.moderate === 0
                  ? 'Full Board Incl.'
                  : `${formatCurrencyAmount(cost2026.dailyMealsUsd.budget, profile.preferredCurrency)}–${formatCurrencyAmount(cost2026.dailyMealsUsd.luxury, profile.preferredCurrency)}`}
              </p>
              <p className="text-[11px] text-[#556077] dark:text-slate-400 mt-1">
                {cost2026.dailyMealsUsd.moderate === 0
                  ? 'All expedition meals included in berth'
                  : `Mid-range avg ~${formatCurrencyAmount(cost2026.dailyMealsUsd.moderate, profile.preferredCurrency)}/day`}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F5EFE6] dark:bg-[#141F35] border border-[#E6DFD3] dark:border-[#233250]">
              <p className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] flex items-center gap-1.5">
                <Train className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
                Transit &amp; Experiences / Day
              </p>
              <p className="font-mono-num text-xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1.5">
                ~{formatCurrencyAmount(cost2026.dailyTransitUsd + cost2026.dailyExperiencesUsd, profile.preferredCurrency)}
              </p>
              <p className="text-[11px] text-[#556077] dark:text-slate-400 mt-1">
                Transit {formatCurrencyAmount(cost2026.dailyTransitUsd, profile.preferredCurrency)} + Sites/Tours{' '}
                {formatCurrencyAmount(cost2026.dailyExperiencesUsd, profile.preferredCurrency)}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0B1324]/[0.04] dark:bg-white/[0.04] border border-[#E6DFD3] dark:border-[#233250] flex items-start gap-3">
            <Receipt className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B] shrink-0 mt-0.5" />
            <div className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
              <span className="font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                2026 Entry Fees, Permits &amp; Tourist Taxes:{' '}
              </span>
              {cost2026.taxAndVisaNote2026}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#556077] dark:text-[#94A3B8] pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
              Estimated 7-Day Trip Total (1 Traveler, Mid-Range incl. Flight):{' '}
              <strong className="font-mono-num text-[#0E172A] dark:text-[#F3EFE8]">
                {formatCurrencyAmount(
                  cost2026.roundTripFlightUsd +
                    (cost2026.hotelNightlyUsd.moderate +
                      cost2026.dailyMealsUsd.moderate +
                      cost2026.dailyTransitUsd +
                      cost2026.dailyExperiencesUsd) *
                      7,
                  profile.preferredCurrency,
                )}
              </strong>
            </span>
          </div>
        </section>

        {/* Traveler Quick Specs & Essentials */}
        <section className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
                Know Before You Go
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                Essential Traveler Specs for {destination.name}
              </h2>
            </div>
            <span className="text-xs font-medium text-[#556077] dark:text-[#94A3B8]">
              Ideal trip length: <strong className="text-[#0E172A] dark:text-[#F3EFE8]">{deepIntel.essentials.idealDuration}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1.5">
              <p className="text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B]" />
                Languages &amp; Local Hello
              </p>
              <p className="text-sm font-medium text-[#0E172A] dark:text-slate-100">{deepIntel.essentials.languages}</p>
              <p className="text-xs text-[#556077] dark:text-[#9BA7BE]">{deepIntel.essentials.localGreeting}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1.5">
              <p className="text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5">
                <Plug className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B]" />
                Power Plugs &amp; Voltage
              </p>
              <p className="text-sm font-mono-num font-semibold text-[#0E172A] dark:text-slate-100">{deepIntel.essentials.powerPlug}</p>
              <p className="text-xs text-[#556077] dark:text-[#9BA7BE]">Pack a universal USB-C travel adapter for hotel desks.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1.5">
              <p className="text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B]" />
                Tap Water Safety
              </p>
              <p className="text-sm text-[#0E172A] dark:text-slate-100 leading-snug">{deepIntel.essentials.waterSafety}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1.5">
              <p className="text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B]" />
                Cards &amp; Cash Guidance
              </p>
              <p className="text-sm text-[#0E172A] dark:text-slate-100 leading-snug">{deepIntel.essentials.cardAcceptance}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1.5">
              <p className="text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B]" />
                2026 SIM / eSIM Connectivity
              </p>
              <p className="text-sm text-[#0E172A] dark:text-slate-100 leading-snug">{deepIntel.essentials.simGuidance}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1.5">
              <p className="text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-[#C6923A] dark:text-[#E5B45B]" />
                Emergency Numbers
              </p>
              <p className="text-sm font-mono-num font-semibold text-[#0E172A] dark:text-slate-100">{deepIntel.essentials.emergencyNumber}</p>
              <p className="text-xs text-[#556077] dark:text-[#9BA7BE]">Save offline on your lock screen before arrival.</p>
            </div>
          </div>
        </section>

        {/* Month-by-Month Best Time to Visit Calendar */}
        <section className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
                Month-by-Month Weather &amp; Crowd Calendar
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                When to Visit {destination.name}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#556077] dark:text-[#9BA7BE]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 dark:bg-emerald-400" />
                Peak (Best Weather)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 dark:bg-amber-400" />
                Shoulder (Balanced)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-400 dark:bg-slate-500" />
                Value (Lowest Fares)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {deepIntel.months.map((m) => {
              const style =
                m.rating === 'Peak'
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70'
                  : m.rating === 'Shoulder'
                    ? 'bg-amber-50/90 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70'
                    : 'bg-[#F5F1EA] dark:bg-[#141F35] border-[#E6DFD3] dark:border-[#233250]';
              const badgeColor =
                m.rating === 'Peak'
                  ? 'text-emerald-800 dark:text-emerald-300'
                  : m.rating === 'Shoulder'
                    ? 'text-amber-800 dark:text-amber-300'
                    : 'text-[#556077] dark:text-slate-400';
              return (
                <div key={m.month} className={`p-3.5 rounded-xl border ${style} flex flex-col justify-between gap-1.5`}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-sm font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                      {m.month}
                    </span>
                    <span className={`text-[11px] font-bold uppercase tracking-wide ${badgeColor}`}>
                      {m.rating}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#556077] dark:text-[#9BA7BE] leading-snug">{m.note}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Ready-to-Use Nationwide Route Blueprints (1-Click Generate) */}
        <section className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
                Instant Whole-Country Templates
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                Ready-to-Use {destination.name} Trip Blueprints
              </h2>
            </div>
            <span className="text-xs text-[#556077] dark:text-[#94A3B8]">
              Generate a full day-by-day schedule &amp; 2026 budget in one click
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {deepIntel.routeBlueprints.map((bp) => (
              <article
                key={bp.id}
                className="p-5 rounded-2xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#E5DDD0] dark:border-[#233250] flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#C6923A] dark:text-[#E5B45B]">{bp.style}</span>
                    <span className="font-mono-num font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                      {bp.days} Days
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#0E172A] dark:text-[#F3EFE8] leading-snug">
                    {bp.title}
                  </h3>
                  <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] leading-relaxed">
                    {bp.routeSummary}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {bp.highlights.map((h) => (
                      <li key={h} className="text-xs text-[#556077] dark:text-[#9BA7BE] flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#EAE4DB] dark:border-[#1E2C45] space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#556077] dark:text-slate-400">
                    <span>Pace: <strong className="text-[#0E172A] dark:text-slate-200">{bp.pace}</strong></span>
                    <span>Transit: <strong className="text-[#0E172A] dark:text-slate-200">{bp.transportation}</strong></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleGenerateBlueprint(bp)}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0B1324] hover:bg-[#1B2B4B] dark:bg-[#E5B45B] dark:text-[#070C18] dark:hover:bg-[#F3C978] rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Generate This {bp.days}-Day Itinerary
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Must-Try Local Dishes & Domestic Getting-Around Playbook */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 atelier-card rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B] flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5" />
                Authentic Culinary Guide
              </p>
              <h2 className="font-editorial text-2xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                Must-Try Dishes &amp; Drinks in {destination.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {deepIntel.mustTryDishes.map((dish) => (
                <div
                  key={dish.name}
                  className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold uppercase tracking-wide text-[#C6923A] dark:text-[#E5B45B]">
                        {dish.type}
                      </span>
                      <span className="font-mono-num font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                        {dish.avgUsd2026 === 0
                          ? 'Included'
                          : `~${formatCurrencyAmount(dish.avgUsd2026, profile.preferredCurrency)}`}
                      </span>
                    </div>
                    <h3 className="font-editorial text-base font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1 leading-snug">
                      {dish.name}
                    </h3>
                    <p className="text-xs text-[#556077] dark:text-[#9BA7BE] mt-1.5 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 atelier-card rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B] flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5" />
                Getting Around Smoothly
              </p>
              <h2 className="font-editorial text-2xl font-bold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                Domestic Transport Playbook
              </h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1">
                <p className="text-xs font-bold text-[#0E172A] dark:text-[#F3EFE8]">Rail &amp; Intercity Connections</p>
                <p className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
                  {deepIntel.transportPlaybook.railAndIntercity}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1">
                <p className="text-xs font-bold text-[#0E172A] dark:text-[#F3EFE8]">Best Ride-Hailing &amp; Transit Apps</p>
                <p className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
                  {deepIntel.transportPlaybook.rideHailingApps}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] space-y-1">
                <p className="text-xs font-bold text-[#0E172A] dark:text-[#F3EFE8]">Tipping &amp; Service Etiquette</p>
                <p className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
                  {deepIntel.transportPlaybook.tippingCulture}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Scenic Train Journeys & Signature Activities To Do */}
        {(scenicTrains.length > 0 || signatureActivities.length > 0) && (
          <section className="space-y-8">
            {scenicTrains.length > 0 && (
              <div className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B] flex items-center gap-1.5">
                      <Train className="w-3.5 h-3.5" />
                      Panoramic Rail &amp; Scenic Corridors
                    </p>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                      Scenic Train Journeys in {destination.name}
                    </h2>
                  </div>
                  <span className="text-xs text-[#556077] dark:text-[#94A3B8]">
                    Automatically woven into generated itineraries
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {scenicTrains.map((train) => (
                    <article
                      key={train.name}
                      className="p-5 rounded-2xl bg-[#F5EFE6]/85 dark:bg-[#141F35] border border-[#E5DAC8] dark:border-[#233250] flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8832E] dark:text-[#E5B45B]">
                            {train.journeyType}
                          </span>
                          <span className="font-mono-num text-xs font-bold text-[#0E172A] dark:text-[#F3EFE8] shrink-0">
                            {train.estimatedTicketUsd2026 === 0
                              ? 'Included in Expedition'
                              : `~${formatCurrencyAmount(train.estimatedTicketUsd2026, profile.preferredCurrency)} (2026 fare)`}
                          </span>
                        </div>
                        <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                          {train.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] flex items-center gap-1.5">
                          <Train className="w-3.5 h-3.5 shrink-0" />
                          <span>{train.route}</span>
                        </p>
                        <p className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
                          {train.scenicHighlight}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E5DAC8] dark:border-[#233250] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#556077] dark:text-slate-400 font-mono-num">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#C6923A] dark:text-[#E5B45B]" />
                          Duration: {train.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#C6923A] dark:text-[#E5B45B]" />
                          Best season: {train.bestWindow}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {signatureActivities.length > 0 && (
              <div className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Curated Experiences &amp; Activities To Do
                    </p>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                      Unforgettable Things To Do Across {destination.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addDestination(destination.code);
                      navigate('/wizard');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1324] dark:bg-[#E5B45B] dark:text-[#070C18] hover:bg-[#1B2B4B] dark:hover:bg-[#F3C978] rounded-full whitespace-nowrap cursor-pointer"
                  >
                    Include in My Itinerary
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {signatureActivities.map((act) => (
                    <article
                      key={act.title}
                      className="p-5 rounded-2xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-[#60A5FA]">
                            {act.category}
                          </span>
                          <span className="font-mono-num text-[#556077] dark:text-slate-400 inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {act.duration}
                          </span>
                        </div>
                        <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8] leading-snug">
                          {act.title}
                        </h3>
                        <p className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
                          {act.highlight}
                        </p>
                      </div>
                      <p className="pt-3 border-t border-[#EAE4DB] dark:border-[#1E2C45] text-xs font-mono-num text-[#556077] dark:text-slate-300">
                        2026 est.:{' '}
                        <strong className="text-[#0E172A] dark:text-[#F3EFE8]">
                          {act.estimatedCostUsd2026 === 0
                            ? 'Included / Free'
                            : formatCurrencyAmount(act.estimatedCostUsd2026, profile.preferredCurrency)}
                        </strong>
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Nationwide Regions, Highlights, Dining & Stays */}
        {nationwideRegions.map((city) => (
          <section key={city.name} className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                  {city.name}
                </h2>
                <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">{city.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  addDestination(destination.code);
                  navigate('/wizard');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1324] dark:bg-[#E5B45B] dark:text-[#070C18] hover:bg-[#1B2B4B] dark:hover:bg-[#F3C978] rounded-full whitespace-nowrap cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#E5B45B] dark:text-[#070C18]" />
                Plan All of {destination.name}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {city.attractions.map((attr) => (
                <div
                  key={attr.placeName}
                  className="atelier-card rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#556077] dark:text-[#94A3B8] flex items-center gap-2">
                      <span>{attr.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-mono-num">
                        <Clock className="w-3 h-3" /> {attr.durationMinutes} min
                      </span>
                    </p>
                    <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1.5">
                      {attr.placeName}
                    </h3>
                    <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-2 leading-relaxed">
                      {attr.description}
                    </p>
                    <p className="text-xs text-[#0E172A] dark:text-slate-200 mt-3 pt-3 border-t border-[#EAE4DB] dark:border-[#1E2C45]">
                      <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">Why visit:</span>{' '}
                      {attr.whyVisit}
                    </p>
                  </div>
                  <p className="text-xs font-mono-num text-[#556077] dark:text-slate-400 mt-3">
                    Est. entry:{' '}
                    {attr.entryFeeEstimateUsd === 0
                      ? 'Free'
                      : formatCurrencyAmount(attr.entryFeeEstimateUsd, profile.preferredCurrency)}
                  </p>
                </div>
              ))}
            </div>

            {/* Dining & Stays Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="atelier-card rounded-2xl p-6">
                <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2 mb-4">
                  <Utensils className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />
                  Illustrative Dining Picks in {city.name}
                </h3>
                <div className="divide-y divide-[#EAE4DB] dark:divide-[#1E2C45]">
                  {city.restaurants.map((r) => (
                    <div key={r.name} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8]">{r.name}</p>
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                          {r.cuisine} · {r.neighborhood} · {r.mealType}
                        </p>
                        <p className="text-xs text-[#556077] dark:text-slate-300 mt-0.5">
                          Try: {r.signatureDish}
                        </p>
                      </div>
                      <span className="text-xs font-mono-num font-semibold text-[#0E172A] dark:text-[#F3EFE8] shrink-0">
                        ~{formatCurrencyAmount(r.estimatedCostPerPersonUsd, profile.preferredCurrency)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="atelier-card rounded-2xl p-6">
                <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2 mb-4">
                  <Bed className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                  Sample Stay Ideas in {city.name}
                </h3>
                <div className="divide-y divide-[#EAE4DB] dark:divide-[#1E2C45]">
                  {city.stays.map((s) => (
                    <div key={s.name} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8]">{s.name}</p>
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                          {s.style} · {s.neighborhood}
                        </p>
                        <p className="text-xs text-[#556077] dark:text-slate-300 mt-0.5">{s.highlight}</p>
                      </div>
                      <span className="text-xs font-mono-num font-semibold text-[#0E172A] dark:text-[#F3EFE8] shrink-0">
                        ~{formatCurrencyAmount(s.nightlyEstimateUsd, profile.preferredCurrency)}/nt
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Safety, Etiquette & General Visa Guidance */}
        <section className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA]" />
            Practical Travel Guidance for {destination.name}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-2">
                General Visa Information
              </h3>
              <p className="text-xs text-[#556077] dark:text-[#94A3B8] leading-relaxed">
                {destination.visaGuidance}
              </p>
            </div>
            <div>
              <h3 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-2">
                Safety Tips
              </h3>
              <ul className="space-y-1.5 text-xs text-[#556077] dark:text-[#94A3B8] leading-relaxed list-disc pl-4">
                {destination.safetyTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-2">
                Local Etiquette & Packing
              </h3>
              <ul className="space-y-1.5 text-xs text-[#556077] dark:text-[#94A3B8] leading-relaxed list-disc pl-4">
                {destination.localEtiquette.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] flex items-start gap-2.5 text-xs text-[#556077] dark:text-[#94A3B8]">
            <Info className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
            <p>
              Visa rules, entry advisories, weather conditions, and travel costs change frequently. Please verify all time-sensitive information directly with official government sources before traveling.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
