import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  ChevronDown,
  Compass,
  Heart,
  LayoutDashboard,
  Map,
  Menu,
  Scale,
  Search,
  Sparkles,
  User,
  Wand2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DESTINATIONS,
  IMAGES,
  formatCurrencyAmount,
} from '../data/destinations.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from './ResilientImage.tsx';

type DropdownKey = 'explore' | 'plan' | null;

const FEATURED_DROPDOWN_CODES = ['JP', 'IT', 'CH', 'TH', 'KE', 'NZ'];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    savedTrips,
    favorites,
    wizardConfig,
    profile,
    setCommandPaletteOpen,
  } = useTravel();

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Dark full-bleed hero routes where the top header merges seamlessly over the obsidian hero
  const isDarkHeroRoute =
    pathname === '/' ||
    pathname.startsWith('/destinations/') ||
    pathname.startsWith('/results/');

  // Scroll listener to smoothly morph between full-width merged header and floating pill header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close menus on outside click or Escape key
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const overDarkHero = isDarkHeroRoute && !scrolled;

  const featuredDestinations = FEATURED_DROPDOWN_CODES.map((code) =>
    DESTINATIONS.find((d) => d.code === code),
  ).filter((d): d is (typeof DESTINATIONS)[number] => Boolean(d));

  const spotlightDestination = DESTINATIONS.find((d) => d.code === 'JP') ?? DESTINATIONS[0];
  const latestSavedTrip = savedTrips[0];

  const isExploreActive =
    pathname.startsWith('/explore') || pathname.startsWith('/destinations/');
  const isPlanActive =
    pathname.startsWith('/planner') ||
    pathname.startsWith('/wizard') ||
    pathname.startsWith('/saved') ||
    pathname.startsWith('/favorites') ||
    pathname.startsWith('/itinerary/');
  const isCompareActive = pathname.startsWith('/compare');
  const isInspirationActive = pathname.startsWith('/inspiration');
  const isDashboardActive = pathname.startsWith('/dashboard') || pathname.startsWith('/profile');

  const navItemClass = (active: boolean) => {
    if (overDarkHero) {
      return active
        ? 'text-white'
        : 'text-white/80 hover:text-white';
    }
    return active
      ? 'text-[#0E172A] dark:text-[#F3EFE8]'
      : 'text-[#5C6578] dark:text-[#9AA6BD] hover:text-[#0E172A] dark:hover:text-white';
  };

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      className={`${
        isDarkHeroRoute ? 'fixed top-0 inset-x-0' : 'sticky top-0 w-full'
      } z-40 no-print pointer-events-none transition-[padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? 'pt-3 px-3 sm:px-6' : 'pt-0 px-0'
      }`}
    >
      {/* Primary Morphing Bar: Merged Full-Width at Top -> Floating Pill on Scroll */}
      <div
        className={`pointer-events-auto mx-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'max-w-5xl rounded-full bg-[#FAF8F5]/90 dark:bg-[#0D1526]/90 backdrop-blur-xl border border-[#E6E0D7] dark:border-[#24324E] shadow-[0_14px_38px_-14px_rgba(14,23,42,0.22)] dark:shadow-[0_18px_44px_-14px_rgba(0,0,0,0.68)]'
            : overDarkHero
              ? 'max-w-full rounded-none bg-gradient-to-b from-[#090F1D]/65 via-[#090F1D]/28 to-transparent border-b border-transparent'
              : 'max-w-full rounded-none bg-[#FAF8F5] dark:bg-[#090F1D] border-b border-transparent'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-6 transition-all duration-300 ${
            scrolled
              ? 'h-14 px-4 sm:px-6'
              : 'max-w-7xl h-16 px-4 sm:px-6 lg:px-8'
          }`}
        >
          {/* Zone 1: Editorial Brand Wordmark */}
          <Link
            to="/"
            className={`font-editorial font-semibold tracking-tight whitespace-nowrap shrink-0 transition-all duration-300 ${
              scrolled ? 'text-xl sm:text-2xl' : 'text-2xl'
            } ${
              overDarkHero
                ? 'text-white'
                : 'text-[#0E172A] dark:text-[#F3EFE8]'
            }`}
          >
            Meridian
          </Link>

          {/* Zone 2: Single-Line Navigation with Sticky Sculpted Dropdown Triggers */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {/* Explore Dropdown Trigger */}
            <button
              type="button"
              onClick={() => toggleDropdown('explore')}
              onMouseEnter={() => {
                if (openMenu && openMenu !== 'explore') setOpenMenu('explore');
              }}
              aria-expanded={openMenu === 'explore'}
              aria-haspopup="true"
              className={`relative inline-flex items-center gap-1.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${navItemClass(
                isExploreActive || openMenu === 'explore',
              )}`}
            >
              <span>Explore</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'explore' ? 'rotate-180 text-[#D97706] dark:text-[#F59E0B]' : ''
                }`}
              />
              {(isExploreActive || openMenu === 'explore') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#D97706] dark:bg-[#F59E0B]" />
              )}
            </button>

            {/* Plan Dropdown Trigger */}
            <button
              type="button"
              onClick={() => toggleDropdown('plan')}
              onMouseEnter={() => {
                if (openMenu && openMenu !== 'plan') setOpenMenu('plan');
              }}
              aria-expanded={openMenu === 'plan'}
              aria-haspopup="true"
              className={`relative inline-flex items-center gap-1.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${navItemClass(
                isPlanActive || openMenu === 'plan',
              )}`}
            >
              <span>Plan</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'plan' ? 'rotate-180 text-[#D97706] dark:text-[#F59E0B]' : ''
                }`}
              />
              {(isPlanActive || openMenu === 'plan') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#D97706] dark:bg-[#F59E0B]" />
              )}
            </button>

            <Link
              to="/compare"
              onMouseEnter={() => setOpenMenu(null)}
              className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${navItemClass(
                isCompareActive,
              )}`}
            >
              Compare
              {isCompareActive && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#D97706] dark:bg-[#F59E0B]" />
              )}
            </Link>

            <Link
              to="/inspiration"
              onMouseEnter={() => setOpenMenu(null)}
              className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${navItemClass(
                isInspirationActive,
              )}`}
            >
              Inspiration
              {isInspirationActive && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#D97706] dark:bg-[#F59E0B]" />
              )}
            </Link>

            <Link
              to="/dashboard"
              onMouseEnter={() => setOpenMenu(null)}
              className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${navItemClass(
                isDashboardActive,
              )}`}
            >
              Dashboard
              {isDashboardActive && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#D97706] dark:bg-[#F59E0B]" />
              )}
            </Link>
          </nav>

          {/* Zone 3: Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/wizard"
              className={`hidden sm:inline-flex items-center justify-center text-sm font-semibold transition-all duration-300 whitespace-nowrap shrink-0 ${
                scrolled
                  ? 'px-5 py-2 rounded-full'
                  : 'px-5 py-2.5 rounded-xl'
              } ${
                overDarkHero
                  ? 'bg-[#F59E0B] hover:bg-[#D97706] text-[#0E172A] hover:text-white shadow-lg'
                  : 'text-white dark:text-[#090F1D] bg-[#0E172A] dark:bg-[#F59E0B] hover:bg-[#1B2B4F] dark:hover:bg-[#E58E26]'
              }`}
            >
              Start Planning
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 transition-colors cursor-pointer ${
                scrolled ? 'rounded-full' : 'rounded-xl'
              } ${
                overDarkHero
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#0E172A] dark:text-[#F3EFE8] hover:bg-[#F3EFEA] dark:hover:bg-[#18233B]'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Sculpted Architectural Dropdown Navigation Box (Desktop) */}
      <AnimatePresence>
        {openMenu && (
          <div
            className={`hidden md:block pointer-events-none mx-auto transition-all duration-300 ${
              scrolled ? 'max-w-4xl mt-3' : 'max-w-5xl px-6 lg:px-8 mt-2.5'
            }`}
          >
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              role="region"
              aria-label={openMenu === 'explore' ? 'Explore navigation menu' : 'Planning studio menu'}
              className="pointer-events-auto relative bg-[#FAF8F5]/96 dark:bg-[#0E172A]/96 backdrop-blur-2xl border border-[#E6E0D7] dark:border-[#24324E] ring-1 ring-inset ring-[#D97706]/15 dark:ring-[#F59E0B]/15 rounded-tl-[36px] rounded-tr-[14px] rounded-br-[36px] rounded-bl-[14px] shadow-[0_28px_65px_-22px_rgba(14,23,42,0.32)] dark:shadow-[0_30px_70px_-18px_rgba(0,0,0,0.78)] overflow-visible"
            >
              {/* Sculpted Top Diamond Pointer Crest */}
              <span
                aria-hidden="true"
                className={`absolute -top-2 w-4 h-4 rotate-45 bg-[#FAF8F5] dark:bg-[#0E172A] border-l border-t border-[#E6E0D7] dark:border-[#24324E] transition-all duration-200 ${
                  openMenu === 'explore' ? 'left-[35%]' : 'left-[45%]'
                }`}
              />

              {/* Subtle Architectural Header Strip inside Dropdown */}
              <div className="flex items-center justify-between px-7 pt-5 pb-3 border-b border-[#EAE3D9] dark:border-[#1E2C47]">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-tl-[10px] rounded-tr-[4px] rounded-br-[10px] rounded-bl-[4px] bg-[#FEF3C7] dark:bg-[#2A2213] text-[#B45309] dark:text-[#F59E0B]">
                    {openMenu === 'explore' ? (
                      <Compass className="w-4 h-4" />
                    ) : (
                      <Wand2 className="w-4 h-4" />
                    )}
                  </span>
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#B45309] dark:text-[#F59E0B]">
                      {openMenu === 'explore' ? 'Destination Atlas' : 'Journey Atelier'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      setCommandPaletteOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#556077] dark:text-[#9AA6BD] hover:text-[#0E172A] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                    Quick Search · ⌘K
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenMenu(null)}
                    aria-label="Close dropdown menu"
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[#556077] dark:text-[#9AA6BD] hover:bg-[#EFEAE2] dark:hover:bg-[#1A2640] transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {openMenu === 'explore' ? (
                <div className="grid grid-cols-12 gap-6 p-7">
                  {/* Left: Structured Discovery Views & Quick Country Shortcuts */}
                  <div className="col-span-7 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <Link
                        to="/explore"
                        onClick={() => setOpenMenu(null)}
                        className="group p-3.5 rounded-tl-[18px] rounded-tr-[8px] rounded-br-[18px] rounded-bl-[8px] bg-white/80 dark:bg-[#131E34]/80 hover:bg-white dark:hover:bg-[#182641] border border-[#EAE3D9] dark:border-[#24324E] transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <Compass className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />
                          <ArrowRight className="w-3.5 h-3.5 text-[#8A94A6] group-hover:translate-x-0.5 group-hover:text-[#D97706] transition-all" />
                        </div>
                        <p className="font-display text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-2">
                          Explore All Countries
                        </p>
                        <p className="text-xs text-[#556077] dark:text-[#9AA6BD] mt-0.5">
                          Filter {DESTINATIONS.length} curated countries across 7 continents.
                        </p>
                      </Link>

                      <Link
                        to="/compare"
                        onClick={() => setOpenMenu(null)}
                        className="group p-3.5 rounded-tl-[18px] rounded-tr-[8px] rounded-br-[18px] rounded-bl-[8px] bg-white/80 dark:bg-[#131E34]/80 hover:bg-white dark:hover:bg-[#182641] border border-[#EAE3D9] dark:border-[#24324E] transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <Scale className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />
                          <ArrowRight className="w-3.5 h-3.5 text-[#8A94A6] group-hover:translate-x-0.5 group-hover:text-[#D97706] transition-all" />
                        </div>
                        <p className="font-display text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-2">
                          Compare Studio
                        </p>
                        <p className="text-xs text-[#556077] dark:text-[#9AA6BD] mt-0.5">
                          Side-by-side budgets, seasons, and highlights.
                        </p>
                      </Link>

                      <Link
                        to="/inspiration"
                        onClick={() => setOpenMenu(null)}
                        className="group p-3.5 rounded-tl-[18px] rounded-tr-[8px] rounded-br-[18px] rounded-bl-[8px] bg-white/80 dark:bg-[#131E34]/80 hover:bg-white dark:hover:bg-[#182641] border border-[#EAE3D9] dark:border-[#24324E] transition-all sm:col-span-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />
                            <p className="font-display text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                              12-Month Seasonal Calendar & Curated Collections
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#8A94A6] group-hover:translate-x-0.5 group-hover:text-[#D97706] transition-all" />
                        </div>
                        <p className="text-xs text-[#556077] dark:text-[#9AA6BD] mt-1">
                          Discover which countries peak in every month of the year.
                        </p>
                      </Link>
                    </div>

                    {/* Quick Jump Countries */}
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E778B] dark:text-[#8E9BB5] mb-2.5">
                        Direct Destination Dossiers
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {featuredDestinations.map((dest) => (
                          <Link
                            key={dest.code}
                            to={`/destinations/${dest.code}`}
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#1F2937] dark:text-[#E2E8F0] hover:bg-[#EFEAE2] dark:hover:bg-[#1A2640] transition-colors"
                          >
                            <span className="truncate">
                              {dest.flag} {dest.name}
                            </span>
                            <ArrowRight className="w-3 h-3 shrink-0 opacity-50" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Sculpted Editorial Spotlight Card */}
                  <div className="col-span-5">
                    <Link
                      to={`/destinations/${spotlightDestination.code}`}
                      onClick={() => setOpenMenu(null)}
                      className="group relative block h-full min-h-[250px] overflow-hidden rounded-tl-[26px] rounded-tr-[10px] rounded-br-[26px] rounded-bl-[10px] bg-[#0E172A]"
                    >
                      <ResilientImage
                        src={spotlightDestination.heroImage}
                        alt={spotlightDestination.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D]/92 via-[#090F1D]/35 to-transparent" />
                      <div className="relative h-full p-5 flex flex-col justify-end text-white">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
                          Featured Dossier · {spotlightDestination.bestTimeToVisit}
                        </p>
                        <h3 className="font-editorial text-2xl font-semibold mt-1">
                          {spotlightDestination.flag} {spotlightDestination.name}
                        </h3>
                        <p className="text-xs text-slate-200/90 mt-1 line-clamp-2">
                          {spotlightDestination.tagline}
                        </p>
                        <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
                          <span className="text-slate-200">
                            From {formatCurrencyAmount(spotlightDestination.budgetRangePerDayUsd[0], profile.preferredCurrency)}/day
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#FDE68A] group-hover:translate-x-0.5 transition-transform">
                            Open Guide <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-12 gap-6 p-7">
                  {/* Left: Planning Studio Links */}
                  <div className="col-span-7 grid grid-cols-2 gap-2.5">
                    {[
                      {
                        to: '/planner',
                        icon: Map,
                        title: 'Multi-Country Planner',
                        desc: 'Chain countries, reorder stops, and inspect routes.',
                      },
                      {
                        to: '/wizard',
                        icon: Sparkles,
                        title: '7-Step Trip Wizard',
                        desc: 'Configure dates, budget, pace, and interests.',
                      },
                      {
                        to: '/saved',
                        icon: Bookmark,
                        title: `Saved Trips · ${savedTrips.length}`,
                        desc: 'Reopen, duplicate, or export your itineraries.',
                      },
                      {
                        to: '/favorites',
                        icon: Heart,
                        title: `Favorites · ${favorites.length}`,
                        desc: 'Shortlisted countries ready for your next route.',
                      },
                      {
                        to: '/dashboard',
                        icon: LayoutDashboard,
                        title: 'Travel Dashboard',
                        desc: 'Overview of trips, checklist progress, and notes.',
                      },
                      {
                        to: '/profile',
                        icon: User,
                        title: 'Profile & Currency',
                        desc: `Active display currency: ${profile.preferredCurrency}`,
                      },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setOpenMenu(null)}
                          className="group p-3.5 rounded-tl-[18px] rounded-tr-[8px] rounded-br-[18px] rounded-bl-[8px] bg-white/80 dark:bg-[#131E34]/80 hover:bg-white dark:hover:bg-[#182641] border border-[#EAE3D9] dark:border-[#24324E] transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <Icon className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />
                            <ArrowRight className="w-3.5 h-3.5 text-[#8A94A6] group-hover:translate-x-0.5 group-hover:text-[#D97706] transition-all" />
                          </div>
                          <p className="font-display text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-2">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#556077] dark:text-[#9AA6BD] mt-0.5">
                            {item.desc}
                          </p>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Right: Active Draft or Latest Saved Trip Continuity Card */}
                  <div className="col-span-5 flex flex-col justify-between p-5 rounded-tl-[26px] rounded-tr-[10px] rounded-br-[26px] rounded-bl-[10px] bg-[#0E172A] dark:bg-[#131E34] text-white border border-white/10">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
                        {wizardConfig.destinations.length > 0 ? 'Active Route Draft' : 'Ready to Resume'}
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold mt-1.5 leading-snug">
                        {wizardConfig.destinations.length > 0
                          ? wizardConfig.destinations.map((d) => d.countryName).join(' → ')
                          : latestSavedTrip
                            ? latestSavedTrip.title
                            : 'Design a New Journey'}
                      </h3>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        {wizardConfig.destinations.length > 0
                          ? `${wizardConfig.totalDays} days · ${wizardConfig.adults + wizardConfig.children} travelers · ${wizardConfig.travelPace} pace`
                          : latestSavedTrip
                            ? `${latestSavedTrip.days.length} days · ${latestSavedTrip.selectedCountries.join(', ')}`
                            : 'Pick one or multiple countries and generate an editable day-by-day itinerary in seconds.'}
                      </p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-white/10 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          if (wizardConfig.destinations.length > 0) {
                            navigate('/wizard');
                          } else if (latestSavedTrip) {
                            navigate(`/itinerary/${latestSavedTrip.id}`);
                          } else {
                            navigate('/wizard');
                          }
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0E172A] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-full transition-colors cursor-pointer"
                      >
                        {wizardConfig.destinations.length > 0
                          ? 'Continue in Trip Wizard'
                          : latestSavedTrip
                            ? 'Open Latest Itinerary'
                            : 'Launch 7-Step Wizard'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <Link
                        to="/planner"
                        onClick={() => setOpenMenu(null)}
                        className="w-full inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                      >
                        Add Countries in Route Builder
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sticky Sculpted Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`md:hidden pointer-events-auto mx-auto mt-2.5 bg-[#FAF8F5]/96 dark:bg-[#0E172A]/96 backdrop-blur-2xl border border-[#E6E0D7] dark:border-[#24324E] rounded-tl-[30px] rounded-tr-[12px] rounded-br-[30px] rounded-bl-[12px] px-5 pt-4 pb-5 shadow-2xl ${
              scrolled ? 'max-w-5xl' : 'mx-3'
            }`}
          >
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/explore', label: 'Explore' },
                { to: '/planner', label: 'Trip Planner' },
                { to: '/compare', label: 'Compare Studio' },
                { to: '/inspiration', label: 'Inspiration' },
                { to: '/dashboard', label: 'Dashboard' },
                { to: '/saved', label: `Saved (${savedTrips.length})` },
                { to: '/favorites', label: `Favorites (${favorites.length})` },
                { to: '/profile', label: 'Profile & Currency' },
              ].map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#EFEAE2] dark:bg-[#18233B] text-[#0E172A] dark:text-white'
                        : 'text-[#5C6578] dark:text-[#9AA6BD] hover:bg-[#F3EFEA]/70 dark:hover:bg-[#18233B]/70'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#E6E0D7] dark:border-[#24324E] flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCommandPaletteOpen(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-[#0E172A] dark:text-[#F3EFE8] bg-[#EFEAE2] dark:bg-[#18233B] rounded-full cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Search
              </button>
              <Link
                to="/wizard"
                onClick={() => setMobileOpen(false)}
                className="flex-1 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white dark:text-[#090F1D] bg-[#0E172A] dark:bg-[#F59E0B] rounded-full transition-colors"
              >
                Start Planning
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
