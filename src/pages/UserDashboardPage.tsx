import React, { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Compass,
  Copy,
  Download,
  FileText,
  Heart,
  MapPin,
  Plus,
  Scale,
  Search,
  Sliders,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { formatCurrencyAmount, getDestinationByCode } from '../data/destinations.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { ConfirmDialog } from '../components/ConfirmDialog.tsx';
import type { SavedTrip } from '../types/travel.ts';

interface UserDashboardPageProps {
  mode: 'dashboard' | 'saved' | 'favorites';
}

export const UserDashboardPage: React.FC<UserDashboardPageProps> = ({ mode }) => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    savedTrips,
    duplicateTrip,
    deleteTrip,
    importTripFromJson,
    favorites,
    toggleFavorite,
    recentlyViewed,
    addDestination,
    profile,
  } = useTravel();

  const [tripQuery, setTripQuery] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [importNotice, setImportNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null,
  );

  const favoriteDestinations = useMemo(
    () =>
      favorites
        .map((code) => getDestinationByCode(code))
        .filter((d): d is NonNullable<typeof d> => Boolean(d)),
    [favorites],
  );

  const recentDestinations = useMemo(
    () =>
      recentlyViewed
        .map((code) => getDestinationByCode(code))
        .filter((d): d is NonNullable<typeof d> => Boolean(d)),
    [recentlyViewed],
  );

  const filteredTrips = useMemo(() => {
    const q = tripQuery.trim().toLowerCase();
    if (!q) return savedTrips;
    return savedTrips.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.selectedCountries.some((c) => c.toLowerCase().includes(q)) ||
        t.selectedCities.some((c) => c.toLowerCase().includes(q)),
    );
  }, [savedTrips, tripQuery]);

  const totalPlannedDays = savedTrips.reduce((s, t) => s + t.totalDays, 0);
  const uniqueCountriesPlanned = new Set(savedTrips.flatMap((t) => t.selectedCountries)).size;
  const targetDeleteTrip = savedTrips.find((t) => t.id === deleteTargetId);

  const handleExportTrip = (trip: SavedTrip) => {
    const slug = trip.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const blob = new Blob([JSON.stringify(trip, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug || 'meridian-trip'}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = importTripFromJson(content);
      if (result.ok) {
        setImportNotice({
          kind: 'ok',
          text: `Imported "${result.trip.title}" into your saved library.`,
        });
      } else {
        setImportNotice({ kind: 'err', text: result.error });
      }
      window.setTimeout(() => setImportNotice(null), 4200);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Hidden JSON Importer */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleImportFile}
          className="hidden"
          aria-label="Import Meridian itinerary JSON file"
        />

        {/* Top Welcome & Quick Switch Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E6E0D7] dark:border-[#1E2C45]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F59E0B]">
              {mode === 'dashboard'
                ? `Welcome back, ${profile.name}`
                : mode === 'saved'
                  ? 'Local Itinerary Library'
                  : 'Curated Wishlist'}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] tracking-tight mt-1.5">
              {mode === 'dashboard'
                ? 'Your Travel Atelier'
                : mode === 'saved'
                  ? 'Saved Trips & Portable Backups'
                  : 'Favorite Destinations'}
            </h1>
            <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1.5">
              {mode === 'dashboard'
                ? 'Manage itineraries, favorite destinations, recently viewed places, and portable JSON backups—all stored privately on this device.'
                : mode === 'saved'
                  ? 'Open any trip in the Interactive Dashboard, export portable .json files, or import shared itineraries.'
                  : 'Your saved countries across the globe, ready to compare or combine into your next multi-country route.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-white dark:bg-[#111A2E] hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl whitespace-nowrap cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
              Import JSON Trip
            </button>
            <Link
              to="/profile"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-white dark:bg-[#111A2E] hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5" />
              Profile ({profile.preferredCurrency})
            </Link>
            <Link
              to="/wizard"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-[#0E172A] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-xl whitespace-nowrap transition-colors"
            >
              <Plus className="w-4 h-4" />
              Plan New Trip
            </Link>
          </div>
        </div>

        {/* Import Toast Banner */}
        {importNotice && (
          <div
            className={`p-4 rounded-xl border text-xs font-medium ${
              importNotice.kind === 'ok'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
            }`}
          >
            {importNotice.text}
          </div>
        )}

        {/* Sub-navigation Tabs across Dashboard / Saved / Favorites */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { to: '/dashboard', label: 'Overview Dashboard', active: mode === 'dashboard' },
            { to: '/saved', label: `Saved Trips (${savedTrips.length})`, active: mode === 'saved' },
            { to: '/favorites', label: `Favorites (${favoriteDestinations.length})`, active: mode === 'favorites' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                item.active
                  ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D]'
                  : 'bg-white dark:bg-[#111A2E] border border-[#E6E0D7] dark:border-[#24324E] text-[#556077] dark:text-[#94A3B8] hover:text-[#0E172A] dark:hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* ==================== DASHBOARD OVERVIEW STATS ==================== */}
        {mode === 'dashboard' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: 'Saved Itineraries', value: savedTrips.length, sub: 'Stored locally' },
                { label: 'Total Planned Days', value: totalPlannedDays, sub: 'Across all trips' },
                { label: 'Countries Planned', value: uniqueCountriesPlanned, sub: 'Unique destinations' },
                { label: 'Favorite Places', value: favoriteDestinations.length, sub: 'Bookmarked countries' },
              ].map((stat) => (
                <div key={stat.label} className="atelier-card rounded-2xl p-5">
                  <p className="text-xs text-[#556077] dark:text-[#94A3B8]">{stat.label}</p>
                  <p className="font-editorial text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] font-mono-num mt-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{stat.sub}</p>
                </div>
              ))}
            </div>

            {/* Quick Planning Shortcuts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link
                to="/compare"
                className="group bg-[#0E172A] dark:bg-[#111A2E] border border-white/10 text-white rounded-2xl p-6 flex flex-col justify-between hover:bg-[#17274D] dark:hover:bg-[#18233B] transition-colors"
              >
                <div>
                  <p className="text-xs text-[#F59E0B] font-semibold flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5" /> Side-by-Side Studio
                  </p>
                  <h2 className="font-editorial text-xl font-semibold mt-1">
                    Compare Destinations
                  </h2>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    Compare up to three countries across daily budgets, weather seasons, and flight distances before planning.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B]">
                  Open Compare Studio <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                to="/planner"
                className="group atelier-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB] dark:hover:border-[#60A5FA] transition-colors"
              >
                <div>
                  <p className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-semibold">
                    Route Builder
                  </p>
                  <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                    Multi-Country Planner
                  </h2>
                  <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1.5 leading-relaxed">
                    Chain countries like India → Thailand → Singapore → Malaysia and preview arcs on our interactive atlas.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]">
                  Open Planner <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                to="/inspiration"
                className="group atelier-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#2563EB] dark:hover:border-[#60A5FA] transition-colors"
              >
                <div>
                  <p className="text-xs text-[#D97706] dark:text-[#F59E0B] font-semibold">
                    12-Month Atlas
                  </p>
                  <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                    Seasonal Calendar & Matcher
                  </h2>
                  <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1.5 leading-relaxed">
                    Discover peak weather windows across all 12 months and match destinations to your budget.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]">
                  Explore Seasons <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </>
        )}

        {/* ==================== SAVED & UPCOMING TRIPS ==================== */}
        {(mode === 'dashboard' || mode === 'saved') && (
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                {mode === 'dashboard' ? 'Upcoming & Saved Itineraries' : 'All Saved Itineraries'}
              </h2>

              {mode === 'saved' && savedTrips.length > 0 && (
                <div className="relative sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={tripQuery}
                    onChange={(e) => setTripQuery(e.target.value)}
                    placeholder="Filter saved trips..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              )}
            </div>

            {filteredTrips.length === 0 ? (
              <div className="atelier-card rounded-2xl p-12 text-center">
                <Compass className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                  {savedTrips.length === 0 ? 'No saved trips yet' : 'No trips match your search'}
                </h3>
                <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1 max-w-md mx-auto">
                  Start the 7-step configuration wizard or import a Meridian .json itinerary file—everything saves automatically in your browser.
                </p>
                <Link
                  to="/wizard"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl"
                >
                  Create Your First Trip
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTrips.map((trip) => {
                  const totalUsd = trip.budgetCategories.reduce((s, c) => s + c.estimatedUsd, 0);
                  return (
                    <article
                      key={trip.id}
                      className="atelier-card rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
                    >
                      <div className="h-44 overflow-hidden relative">
                        <Link to={`/itinerary/${trip.id}`} className="block w-full h-full">
                          <ResilientImage src={trip.heroImage} alt={trip.title} />
                        </Link>
                      </div>

                      <div className="p-5 flex-1 flex flex-col">
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8] font-mono-num">
                          {trip.totalDays} days · {trip.travelerSummary}
                        </p>
                        <Link to={`/itinerary/${trip.id}`} className="mt-1 block">
                          <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors line-clamp-2">
                            {trip.title}
                          </h3>
                        </Link>
                        <p className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-medium mt-1">
                          {trip.selectedCountries.join(' → ')}
                        </p>
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-2 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {trip.config.flexibleDates
                            ? 'Flexible dates'
                            : `${trip.config.startDate} → ${trip.config.endDate}`}
                        </p>

                        <div className="mt-auto pt-4 border-t border-[#EAE4DB] dark:border-[#1E2C45] space-y-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#556077] dark:text-slate-400">Est. total budget</span>
                            <span className="font-mono-num font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                              {formatCurrencyAmount(totalUsd, profile.preferredCurrency)}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <Link
                              to={`/itinerary/${trip.id}`}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1C2F5C] dark:hover:bg-[#FBBF24] rounded-lg whitespace-nowrap"
                            >
                              <Sliders className="w-3.5 h-3.5" />
                              Open Studio
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleExportTrip(trip)}
                              className="inline-flex items-center justify-center p-2 text-[#556077] dark:text-[#94A3B8] hover:text-[#2563EB] dark:hover:text-[#60A5FA] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg cursor-pointer"
                              title="Export JSON backup"
                              aria-label="Export JSON backup"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                            <Link
                              to={`/results/${trip.id}`}
                              className="inline-flex items-center justify-center p-2 text-[#556077] dark:text-[#94A3B8] hover:text-[#0E172A] dark:hover:text-white border border-[#E6E0D7] dark:border-[#24324E] rounded-lg"
                              title="View Itinerary Summary"
                              aria-label="View Itinerary Summary"
                            >
                              <FileText className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => duplicateTrip(trip.id)}
                              className="inline-flex items-center justify-center p-2 text-[#556077] dark:text-[#94A3B8] hover:text-[#2563EB] dark:hover:text-[#60A5FA] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg cursor-pointer"
                              title="Duplicate trip"
                              aria-label="Duplicate trip"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTargetId(trip.id)}
                              className="inline-flex items-center justify-center p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 border border-[#E6E0D7] dark:border-[#24324E] rounded-lg cursor-pointer"
                              title="Delete trip"
                              aria-label="Delete trip"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ==================== FAVORITE DESTINATIONS ==================== */}
        {(mode === 'dashboard' || mode === 'favorites') && (
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                Favorite Destinations ({favoriteDestinations.length})
              </h2>
              {mode === 'dashboard' && favoriteDestinations.length > 0 && (
                <Link
                  to="/favorites"
                  className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                >
                  Manage all favorites →
                </Link>
              )}
            </div>

            {favoriteDestinations.length === 0 ? (
              <div className="atelier-card rounded-2xl p-10 text-center">
                <Heart className="w-9 h-9 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                  No favorite destinations saved yet
                </h3>
                <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1">
                  Tap the heart icon on any country while exploring to keep a shortlist here.
                </p>
                <Link
                  to="/explore"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl"
                >
                  Explore Destinations
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {(mode === 'dashboard' ? favoriteDestinations.slice(0, 3) : favoriteDestinations).map(
                  (dest) => (
                    <article
                      key={dest.code}
                      className="atelier-card rounded-2xl overflow-hidden flex flex-col"
                    >
                      <div className="h-40 relative overflow-hidden">
                        <Link to={`/destinations/${dest.code}`} className="block w-full h-full">
                          <ResilientImage src={dest.heroImage} alt={dest.name} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(dest.code)}
                          aria-label={`Remove ${dest.name} from favorites`}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-[#0E172A]/85 flex items-center justify-center cursor-pointer"
                        >
                          <Heart className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                        </button>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                          {dest.flag} {dest.continent} · {dest.bestTimeToVisit}
                        </p>
                        <Link to={`/destinations/${dest.code}`} className="mt-1">
                          <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                            {dest.name}
                          </h3>
                        </Link>
                        <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1 line-clamp-2">
                          {dest.tagline}
                        </p>

                        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                          <Link
                            to={`/destinations/${dest.code}`}
                            className="text-xs font-semibold text-[#556077] dark:text-[#94A3B8] hover:text-[#0E172A] dark:hover:text-white"
                          >
                            View Guide
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              addDestination(dest.code);
                              navigate('/wizard');
                            }}
                            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-lg cursor-pointer"
                          >
                            Add to Trip
                          </button>
                        </div>
                      </div>
                    </article>
                  ),
                )}
              </div>
            )}
          </section>
        )}

        {/* ==================== RECENTLY VIEWED DESTINATIONS ==================== */}
        {mode === 'dashboard' && recentDestinations.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
              Recently Viewed Destinations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentDestinations.slice(0, 4).map((dest) => (
                <Link
                  key={`recent-${dest.code}`}
                  to={`/destinations/${dest.code}`}
                  className="atelier-card rounded-xl p-3.5 flex items-center gap-3 hover:border-[#2563EB] dark:hover:border-[#60A5FA] transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                    <ResilientImage src={dest.heroImage} alt={dest.name} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-editorial text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] truncate">
                      {dest.flag} {dest.name}
                    </p>
                    <p className="text-xs text-[#556077] dark:text-[#94A3B8] truncate flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Whole Country · {dest.continent}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTargetId)}
        title="Delete saved itinerary?"
        message={
          targetDeleteTrip
            ? `"${targetDeleteTrip.title}" will be permanently removed from your local browser storage.`
            : 'This trip will be removed from local storage.'
        }
        confirmLabel="Delete Trip"
        destructive
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteTrip(deleteTargetId);
          setDeleteTargetId(null);
        }}
      />
    </div>
  );
};
