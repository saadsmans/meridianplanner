import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Globe,
  Heart,
  Printer,
  Scale,
  Sliders,
  Sparkles,
  Wallet,
  CheckCircle2,
} from 'lucide-react';
import {
  DESTINATIONS,
  IMAGES,
  RECOMMENDED_ROUTES,
  formatCurrencyAmount,
} from '../data/destinations.ts';
import { CONTINENTS, type Continent } from '../types/travel.ts';
import { getCountryNationwideSummary } from '../data/nationwideRegions.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { ScrollReveal, Tilt3DCard } from '../components/ScrollReveal.tsx';
import { LuxuryJourneyStudio } from '../components/LuxuryJourneyStudio.tsx';
import { LuxuryEditorialHero } from '../components/LuxuryEditorialHero.tsx';

const REGION_SHOWCASE_IMAGES: Record<Continent, string> = {
  'Middle East': IMAGES.uaeDubai,
  Africa: IMAGES.egyptNile,
  Asia: IMAGES.kyotoSanctuary,
  Europe: IMAGES.lakeComo,
  'North America': IMAGES.banff,
  'South America': IMAGES.brazilRio,
  Oceania: IMAGES.nz,
  Antarctica: IMAGES.antarctica,
};

const EXPERIENCES = [
  {
    title: 'Coastal & Villa Retreats',
    interest: 'Beaches',
    caption: 'Lake Como estates, Amalfi coves, and Andaman limestone lagoons.',
    image: IMAGES.lakeComo,
  },
  {
    title: 'Alpine & Chalet Trails',
    interest: 'Mountains',
    caption: 'Dolomites alpenglow, Swiss glacier rail, and Fiordland valleys.',
    image: IMAGES.dolomites,
  },
  {
    title: 'Sanctuary & Culinary Craft',
    interest: 'Food',
    caption: 'Kyoto kaiseki pavilions, Florentine cellars, and spice markets.',
    image: IMAGES.kyotoSanctuary,
  },
  {
    title: 'Wildlife & Polar Expeditions',
    interest: 'Wildlife',
    caption: 'Masai Mara savanna sunrises and sculpted Antarctic ice channels.',
    image: IMAGES.kenya,
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Before Meridian, organizing a 10-day route across India, Thailand, Singapore, and Malaysia meant juggling five spreadsheets. Reordering our stops and splitting the 8-category budget took twenty minutes.',
    name: 'Priya Nair',
    role: 'Product Designer · Sample Traveler Story',
    trip: 'India → Thailand → Singapore → Malaysia',
  },
  {
    quote:
      'Being able to compare Japan, Italy, and Switzerland side-by-side—then dial the pace down to Relaxed and auto-balance daily timings—made our trip feel genuinely unhurried.',
    name: 'Daniel & Claire Brooks',
    role: 'Architects · Sample Traveler Story',
    trip: 'Italy → Switzerland · 7 Days',
  },
  {
    quote:
      'I exported our Kyoto and Tokyo itinerary as JSON to share with my partner, kept our confirmation references in the vault, and printed the clean dossier right before boarding.',
    name: 'Kenji Watanabe',
    role: 'Editorial Photographer · Sample Traveler Story',
    trip: 'Japan Cultural Rail · 6 Days',
  },
];

const FAQS = [
  {
    q: 'Do I need an account or external API keys to use Meridian?',
    a: 'No. Meridian runs directly in your browser with curated local destination guides, route presets, and an interactive day-by-day itinerary studio. Your saved trips, favorites, booking references, and preferences stay privately in local browser storage.',
  },
  {
    q: 'Can I compare countries and build multi-country itineraries?',
    a: 'Yes. Open Compare Studio to weigh up to three countries side-by-side on daily budgets, seasons, and highlights, or use the Private Journey Composer and Multi-Country Planner to chain destinations in sequence.',
  },
  {
    q: 'How do the pacing optimizer and group cost splitter work?',
    a: 'Inside any saved itinerary, the pacing bar tracks scheduled activity hours and can auto-balance start times with realistic buffers. In the Budget tab, adjust any of the 8 expense categories and toggle between equal or adult/child-weighted shares.',
  },
  {
    q: 'Can I export, back up, or print my itinerary?',
    a: 'Every trip includes a dedicated print stylesheet for clean browser printing or PDF export, plus portable JSON export and import so you can back up or transfer trips across devices.',
  },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const {
    addDestination,
    loadPresetIntoWizard,
    generateFromPreset,
    toggleFavorite,
    isFavorite,
    compareCodes,
    toggleCompareCode,
    subscribeNewsletterLocal,
    profile,
  } = useTravel();

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [newsletterError, setNewsletterError] = useState('');

  const popularDestinations = DESTINATIONS.filter((d) => d.featured).slice(0, 5);
  const trendingDestinations = DESTINATIONS.filter((d) => d.trending).slice(0, 4);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus('error');
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    subscribeNewsletterLocal(trimmed);
    setNewsletterStatus('saved');
    setNewsletterError('');
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#FAF7F2] dark:bg-[#070C18] transition-colors overflow-x-clip">
      {/* ==================== BESPOKE MIDNIGHT MERIDIAN LUXURY HERO ==================== */}
      <LuxuryEditorialHero />

      {/* ==================== EXPLORE EVERY WORLD REGION ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                {DESTINATIONS.length} Curated Countries Worldwide
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] tracking-tight mt-1.5">
                Explore by Continent & Global Region
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6923A] dark:text-[#E5B45B] hover:underline whitespace-nowrap"
            >
              Browse All {DESTINATIONS.length} Countries
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
            {CONTINENTS.map((region) => {
              const regionCountries = DESTINATIONS.filter((d) => d.continent === region);
              const sampleNames = regionCountries
                .slice(0, 3)
                .map((c) => c.name)
                .join(' · ');
              return (
                <Link
                  key={region}
                  to={`/explore?continent=${encodeURIComponent(region)}`}
                  className="group relative h-36 sm:h-44 rounded-3xl overflow-hidden border border-[#E5DDD0] dark:border-[#23304C] shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <ResilientImage
                    src={REGION_SHOWCASE_IMAGES[region]}
                    alt={region}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070C18]/92 via-[#070C18]/45 to-transparent" />
                  <div className="absolute inset-x-4 bottom-3.5 text-white">
                    <p className="text-[10px] font-mono-num uppercase tracking-[0.14em] text-[#E5B45B]">
                      {regionCountries.length} {regionCountries.length === 1 ? 'Destination' : 'Countries'}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-tight mt-0.5">
                      {region}
                    </h3>
                    <p className="text-[11px] text-slate-200/85 truncate mt-0.5">{sampleNames}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </ScrollReveal>
      </section>

      {/* ==================== EDITORIAL BENTO DESTINATION GALLERY ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
                Curated Global Catalog
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] tracking-tight mt-2 text-balance">
                Signature Destinations Across Seven Continents
              </h2>
            </div>
            <div className="flex items-center gap-4">
              {compareCodes.length > 0 && (
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6923A] dark:text-[#E5B45B] hover:underline whitespace-nowrap"
                >
                  <Scale className="w-3.5 h-3.5" />
                  Compare ({compareCodes.length})
                </Link>
              )}
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1324] dark:text-[#F5F0E6] hover:text-[#C6923A] dark:hover:text-[#E5B45B] transition-colors whitespace-nowrap"
              >
                Explore all destinations
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Asymmetric Bento Grid with Choreographed 3D Scroll Reveals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {popularDestinations.map((dest, idx) => {
            const fav = isFavorite(dest.code);
            const compared = compareCodes.includes(dest.code);
            const isLead = idx === 0;

            return (
              <ScrollReveal
                key={dest.code}
                delay={idx * 0.06}
                className={isLead ? 'lg:col-span-2' : ''}
              >
                <article
                  className={`group h-full atelier-card rounded-tl-[30px] rounded-tr-[14px] rounded-br-[30px] rounded-bl-[14px] overflow-hidden flex flex-col hover:shadow-2xl hover:border-[#C6923A]/50 transition-all duration-300 ${
                    isLead ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-slate-100 dark:bg-[#162138] ${
                      isLead ? 'aspect-[16/10] lg:aspect-auto lg:col-span-7 lg:h-full' : 'aspect-[4/3]'
                    }`}
                  >
                    <Link to={`/destinations/${dest.code}`} className="block w-full h-full">
                      <ResilientImage
                        src={dest.heroImage}
                        alt={`${dest.name} travel destination`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </Link>
                    <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleCompareCode(dest.code)}
                        aria-label={compared ? `Remove ${dest.name} from comparison` : `Compare ${dest.name}`}
                        title={compared ? 'In Compare Studio' : 'Add to Compare Studio'}
                        className={`h-9 px-3 rounded-full backdrop-blur-md flex items-center gap-1.5 text-xs font-semibold shadow-sm transition-colors cursor-pointer ${
                          compared
                            ? 'bg-[#0B1324] text-[#E5B45B] border border-[#E5B45B]/40'
                            : 'bg-white/90 dark:bg-[#0B1324]/85 text-[#0B1324] dark:text-[#F5F0E6] hover:bg-white'
                        }`}
                      >
                        <Scale className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{compared ? 'Comparing' : 'Compare'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(dest.code)}
                        aria-label={fav ? `Remove ${dest.name} from favorites` : `Save ${dest.name} to favorites`}
                        className="w-9 h-9 rounded-full bg-white/90 dark:bg-[#0B1324]/85 backdrop-blur-md flex items-center justify-center text-[#0B1324] dark:text-[#F5F0E6] hover:bg-white shadow-sm transition-colors cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${fav ? 'fill-[#C6923A] text-[#C6923A]' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <div className={`p-6 flex-1 flex flex-col ${isLead ? 'lg:col-span-5 justify-between' : ''}`}>
                    <div>
                      <div className="text-xs text-[#5A6275] dark:text-[#9BA7BE] flex items-center gap-1.5">
                        <span>{dest.flag}</span>
                        <span>{dest.continent}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{dest.bestTimeToVisit}</span>
                      </div>

                      <Link to={`/destinations/${dest.code}`} className="mt-2 block">
                        <h3
                          className={`font-editorial font-semibold text-[#0B1324] dark:text-[#F5F0E6] group-hover:text-[#C6923A] dark:group-hover:text-[#E5B45B] transition-colors ${
                            isLead ? 'text-3xl sm:text-4xl leading-tight' : 'text-2xl'
                          }`}
                        >
                          {dest.name}
                        </h3>
                        <p className="text-xs font-medium text-[#C6923A] dark:text-[#E5B45B] mt-0.5 line-clamp-1">
                          Whole Country · {getCountryNationwideSummary(dest)}
                        </p>
                      </Link>

                      <p className="text-sm text-[#5A6275] dark:text-[#9BA7BE] mt-3 leading-relaxed line-clamp-3">
                        {isLead ? dest.description : dest.tagline}
                      </p>

                      <p className="text-xs text-[#5A6275] dark:text-slate-400 mt-3 line-clamp-1">
                        Highlights: {dest.cities[0].attractions.slice(0, 2).map((a) => a.placeName).join(' · ')}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EAE2D6] dark:border-[#1E2B45] flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-[#5A6275] dark:text-slate-400">Est. daily budget</p>
                        <p className="text-sm font-semibold font-mono-num text-[#0B1324] dark:text-[#F5F0E6]">
                          {formatCurrencyAmount(dest.budgetRangePerDayUsd[0], profile.preferredCurrency)}–
                          {formatCurrencyAmount(dest.budgetRangePerDayUsd[1], profile.preferredCurrency)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addDestination(dest.code);
                          navigate('/wizard');
                        }}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1324] dark:bg-[#E5B45B] dark:text-[#070C18] hover:bg-[#1B2B4B] dark:hover:bg-[#F3C978] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Plan Here
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ==================== INTERACTIVE PRIVATE JOURNEY COMPOSER STUDIO ==================== */}
      <div className="bg-[#F3EDE4]/55 dark:bg-[#0B1324]/70 border-y border-[#E5DDD0] dark:border-[#1E2B45]">
        <LuxuryJourneyStudio />
      </div>

      {/* ==================== RECOMMENDED MULTI-COUNTRY ITINERARIES ==================== */}
      <section className="bg-white dark:bg-[#0A1120] border-b border-[#E5DDD0] dark:border-[#1E2B45] py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
                  Ready-to-Personalize Blueprints
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] tracking-tight mt-2 text-balance">
                  Recommended Multi-Country Itineraries
                </h2>
              </div>
              <Link
                to="/inspiration"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1324] dark:text-[#F5F0E6] hover:text-[#C6923A] dark:hover:text-[#E5B45B] transition-colors whitespace-nowrap"
              >
                View 12-Month Seasonal Atlas
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {RECOMMENDED_ROUTES.map((route, idx) => (
              <ScrollReveal key={route.id} delay={idx * 0.07}>
                <div className="group h-full rounded-tl-[28px] rounded-tr-[12px] rounded-br-[28px] rounded-bl-[12px] border border-[#E5DDD0] dark:border-[#23304C] overflow-hidden bg-[#FAF7F2] dark:bg-[#0F172A] grid grid-cols-1 sm:grid-cols-12 hover:border-[#C6923A]/70 transition-all hover:shadow-xl">
                  <div className="sm:col-span-5 h-52 sm:h-full overflow-hidden">
                    <ResilientImage
                      src={route.heroImage}
                      alt={route.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE] font-mono-num">
                        {route.days} Days · {route.pace} Pace · {route.budgetRange}
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] mt-1.5">
                        {route.title}
                      </h3>
                      <p className="text-sm font-medium text-[#C6923A] dark:text-[#E5B45B] mt-1">
                        {route.subtitle}
                      </p>
                      <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE] mt-3">
                        Focus: {route.interests.slice(0, 4).join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 mt-5 pt-4 border-t border-[#E5DDD0] dark:border-[#23304C]">
                      <button
                        type="button"
                        onClick={() => {
                          const created = generateFromPreset(route);
                          navigate(`/results/${created.id}`);
                        }}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1324] dark:bg-[#E5B45B] dark:text-[#070C18] hover:bg-[#1B2B4B] dark:hover:bg-[#F3C978] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Generate Itinerary
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          loadPresetIntoWizard(route);
                          navigate('/wizard');
                        }}
                        className="px-4 py-2 text-xs font-semibold text-[#0B1324] dark:text-[#F5F0E6] bg-white dark:bg-[#162138] hover:bg-[#F3EDE4] dark:hover:bg-[#223151] border border-[#E5DDD0] dark:border-[#2B3B5E] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Customize in Wizard
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TRENDING & POPULAR EXPERIENCES ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {/* Popular Travel Experiences with 3D Tilt Cards */}
        <div>
          <ScrollReveal>
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
                Travel by Feeling
              </p>
              <h2 className="font-editorial text-4xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] tracking-tight mt-1.5">
                Signature Travel Atmospheres
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPERIENCES.map((exp, idx) => (
              <ScrollReveal key={exp.title} delay={idx * 0.07}>
                <Tilt3DCard maxTilt={5} className="rounded-tl-[28px] rounded-tr-[12px] rounded-br-[28px] rounded-bl-[12px]">
                  <Link
                    to={`/explore?interest=${encodeURIComponent(exp.interest)}`}
                    className="group relative rounded-tl-[28px] rounded-tr-[12px] rounded-br-[28px] rounded-bl-[12px] overflow-hidden aspect-[4/5] block shadow-md border border-[#E5DDD0] dark:border-[#23304C]"
                  >
                    <ResilientImage
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover group-hover:scale-107 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070C18]/92 via-[#070C18]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#E5B45B] font-semibold">
                        {exp.interest}
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold mt-1">{exp.title}</h3>
                      <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">{exp.caption}</p>
                    </div>
                  </Link>
                </Tilt3DCard>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Trending Destinations Strip */}
        <ScrollReveal>
          <div>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
                  Seasonal Highlights
                </p>
                <h2 className="font-editorial text-4xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] tracking-tight mt-1.5">
                  Trending Destinations This Season
                </h2>
              </div>
              <Link
                to="/explore"
                className="text-sm font-semibold text-[#0B1324] dark:text-[#F5F0E6] hover:text-[#C6923A] dark:hover:text-[#E5B45B] transition-colors whitespace-nowrap"
              >
                View all destinations →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingDestinations.map((item) => (
                <Link
                  key={item.code}
                  to={`/destinations/${item.code}`}
                  className="group atelier-card rounded-2xl p-4 hover:border-[#C6923A] dark:hover:border-[#E5B45B] transition-all hover:-translate-y-0.5 flex items-center gap-4"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <ResilientImage src={item.heroImage} alt={item.name} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE]">
                      {item.flag} {item.continent}
                    </p>
                    <h3 className="font-editorial text-xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] group-hover:text-[#C6923A] dark:group-hover:text-[#E5B45B] truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#5A6275] dark:text-slate-400 truncate mt-0.5">
                      Whole Country · {item.bestTimeToVisit}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ==================== HOW IT WORKS & ATELIER SUITE ==================== */}
      <section className="bg-[#0B1324] dark:bg-[#050912] text-white py-20 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5B45B]">
                  The Meridian Atelier Suite
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight mt-2 text-balance">
                  From First Inspiration to Balanced Daily Dossier in Three Steps
                </h2>
              </div>
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-[#0B1324] bg-[#E5B45B] hover:bg-[#F3C978] rounded-full transition-colors whitespace-nowrap self-start lg:self-auto"
              >
                <Sparkles className="w-4 h-4" />
                Try Side-by-Side Comparison
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pb-16 border-b border-white/10">
              {[
                {
                  num: '01.',
                  title: 'Compare & Compose Your Route',
                  desc: 'Compare up to three countries on budget, weather windows, and distance—then assemble multi-country city sequences with one click.',
                },
                {
                  num: '02.',
                  title: 'Tailor Pace, Budget & Interests',
                  desc: 'Use the 7-step configuration wizard to calibrate dates, group size, budget tier, accommodation style, and up to 15 travel interests.',
                },
                {
                  num: '03.',
                  title: 'Optimize, Split & Export',
                  desc: 'Auto-balance daily timings, split group costs fairly, store booking codes in your private vault, export JSON backups, or print a clean dossier.',
                },
              ].map((step) => (
                <div key={step.num} className="space-y-3">
                  <p className="font-mono-num text-sm font-semibold text-[#E5B45B]">{step.num}</p>
                  <h3 className="font-editorial text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Advanced Tool Capabilities */}
            <div className="pt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Scale,
                  title: 'Destination Compare Studio',
                  text: 'Weigh budgets, seasonal overlap, and flight distances side-by-side before locking your route.',
                },
                {
                  icon: Sliders,
                  title: 'Day Pacing & Auto-Balance',
                  text: 'Monitor daily activity hours and redistribute start times with built-in meal and transit buffers.',
                },
                {
                  icon: Wallet,
                  title: 'Group Cost Splitter',
                  text: 'Edit 8 budget categories live and calculate equal or adult/child-weighted per-traveler shares.',
                },
                {
                  icon: Printer,
                  title: 'Booking Vault & JSON Sync',
                  text: 'Track confirmation numbers locally, export portable .json trip files, or print crisp dossiers.',
                },
              ].map((feat) => (
                <div key={feat.title} className="space-y-2.5">
                  <feat.icon className="w-5 h-5 text-[#E5B45B]" />
                  <h3 className="font-editorial text-xl font-semibold text-white">{feat.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{feat.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== ILLUSTRATIVE TESTIMONIALS ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal>
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6923A] dark:text-[#E5B45B]">
              Illustrative Traveler Stories
            </p>
            <h2 className="font-editorial text-4xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] tracking-tight mt-1.5">
              Designed for Real Multi-Stop Journeys
            </h2>
            <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE] mt-2">
              The stories below are illustrative sample scenarios demonstrating typical planning workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="atelier-card rounded-tl-[26px] rounded-tr-[12px] rounded-br-[26px] rounded-bl-[12px] p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-[#121A2C] dark:text-slate-200 leading-relaxed">“{t.quote}”</p>
                <footer className="mt-6 pt-4 border-t border-[#EAE2D6] dark:border-[#1E2B45]">
                  <p className="font-editorial text-xl font-semibold text-[#0B1324] dark:text-[#F5F0E6]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE] mt-0.5">{t.role}</p>
                  <p className="text-xs font-medium text-[#C6923A] dark:text-[#E5B45B] mt-1">{t.trip}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ==================== FAQ & NEWSLETTER ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* FAQ Accordion */}
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] mb-6">
                Frequently Asked Questions
              </h2>
              <div className="atelier-card rounded-tl-[28px] rounded-tr-[12px] rounded-br-[28px] rounded-bl-[12px] divide-y divide-[#EAE2D6] dark:divide-[#1E2B45]">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="p-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-editorial text-xl font-semibold text-[#0B1324] dark:text-[#F5F0E6]">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#5A6275] dark:text-[#9BA7BE] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#C6923A] dark:text-[#E5B45B]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-sm text-[#5A6275] dark:text-[#9BA7BE] leading-relaxed pr-6">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Newsletter Visual Section */}
            <div className="lg:col-span-5 atelier-card rounded-tl-[28px] rounded-tr-[12px] rounded-br-[28px] rounded-bl-[12px] overflow-hidden">
              <div className="h-44 overflow-hidden relative">
                <ResilientImage src={IMAGES.nz} alt="New Zealand fjords editorial dispatch" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070C18]/88 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#E5B45B] font-semibold">
                    Seasonal Dispatch
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold mt-0.5">
                    Monthly Route Notes & Quiet Seasons
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm text-[#5A6275] dark:text-[#9BA7BE] leading-relaxed">
                  Save your email locally to bookmark our seasonal itinerary notes and multi-country route templates.
                </p>

                {newsletterStatus === 'saved' ? (
                  <div className="mt-5 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-sm flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Preferences recorded locally</p>
                      <p className="text-xs opacity-90 mt-0.5">
                        Your email has been saved in your browser newsletter list.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletter} className="mt-5 space-y-3" noValidate>
                    <div>
                      <label htmlFor="home-newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        id="home-newsletter-email"
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterStatus === 'error') setNewsletterStatus('idle');
                        }}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 text-sm bg-[#F3EDE4] dark:bg-[#162138] text-[#0B1324] dark:text-[#F5F0E6] border border-[#E5DDD0] dark:border-[#2B3B5E] rounded-full focus:outline-none focus:ring-2 focus:ring-[#C6923A] dark:focus:ring-[#E5B45B]"
                      />
                      {newsletterStatus === 'error' && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1.5">{newsletterError}</p>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B1324] dark:bg-[#E5B45B] dark:text-[#070C18] hover:bg-[#1B2B4B] dark:hover:bg-[#F3C978] rounded-full transition-colors cursor-pointer"
                    >
                      Subscribe to Route Notes
                    </button>
                  </form>
                )}

                <div className="mt-5 pt-4 border-t border-[#EAE2D6] dark:border-[#1E2B45] flex items-center justify-between text-xs text-[#5A6275] dark:text-[#9BA7BE]">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
                    Ready to design your trip?
                  </span>
                  <Link
                    to="/wizard"
                    className="font-semibold text-[#0B1324] dark:text-[#F5F0E6] hover:text-[#C6923A] dark:hover:text-[#E5B45B]"
                  >
                    Open Wizard →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
