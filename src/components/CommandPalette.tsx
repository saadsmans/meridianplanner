import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Compass,
  GitCompare,
  MapPin,
  Moon,
  Search,
  Sliders,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { DESTINATIONS, RECOMMENDED_ROUTES } from '../data/destinations.ts';
import { getCountryNationwideSummary } from '../data/nationwideRegions.ts';
import { useTravel } from '../context/TravelContext.tsx';

export const CommandPalette: React.FC = () => {
  const navigate = useNavigate();
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    savedTrips,
    theme,
    toggleTheme,
    generateFromPreset,
  } = useTravel();

  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!commandPaletteOpen) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCommandPaletteOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  const q = query.trim().toLowerCase();

  const matchingDestinations = useMemo(() => {
    if (!q) return DESTINATIONS.slice(0, 5);
    return DESTINATIONS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.continent.toLowerCase().includes(q) ||
        d.cities.some((c) => c.name.toLowerCase().includes(q)),
    ).slice(0, 6);
  }, [q]);

  const matchingTrips = useMemo(() => {
    if (!q) return savedTrips.slice(0, 3);
    return savedTrips
      .filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.selectedCountries.some((c) => c.toLowerCase().includes(q)),
      )
      .slice(0, 4);
  }, [savedTrips, q]);

  const matchingRoutes = useMemo(() => {
    if (!q) return RECOMMENDED_ROUTES.slice(0, 2);
    return RECOMMENDED_ROUTES.filter(
      (r) => r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q),
    );
  }, [q]);

  const go = (to: string) => {
    setCommandPaletteOpen(false);
    navigate(to);
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={() => setCommandPaletteOpen(false)}
          className="fixed inset-0 z-50 bg-[#090F1D]/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Global quick search"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white dark:bg-[#111A2E] rounded-2xl border border-[#E6E0D7] dark:border-[#24324E] shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="px-4 py-3.5 border-b border-[#E6E0D7] dark:border-[#24324E] flex items-center gap-3">
              <Search className="w-5 h-5 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a country, city, saved trip, route, or tool..."
                className="flex-1 bg-transparent text-sm text-[#141C2F] dark:text-[#F3EFE8] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(false)}
                className="p-1.5 text-slate-400 hover:text-[#141C2F] dark:hover:text-white rounded-lg cursor-pointer"
                aria-label="Close quick search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
              {/* Quick Actions */}
              {!q && (
                <div>
                  <p className="px-3 py-1 text-[11px] font-semibold text-slate-400">Quick Actions</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1">
                    <button
                      type="button"
                      onClick={() => go('/wizard')}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-medium text-[#141C2F] dark:text-[#F3EFE8] hover:bg-[#F3EFEA] dark:hover:bg-[#18233B] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Sparkles className="w-4 h-4 text-[#D97706]" />
                        Launch 7-Step Trip Wizard
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    <button
                      type="button"
                      onClick={() => go('/compare')}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-medium text-[#141C2F] dark:text-[#F3EFE8] hover:bg-[#F3EFEA] dark:hover:bg-[#18233B] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <GitCompare className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                        Compare Destinations Side-by-Side
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    <button
                      type="button"
                      onClick={() => go('/planner')}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-medium text-[#141C2F] dark:text-[#F3EFE8] hover:bg-[#F3EFEA] dark:hover:bg-[#18233B] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Compass className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                        Multi-Country Route Builder
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        toggleTheme();
                        setCommandPaletteOpen(false);
                      }}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-medium text-[#141C2F] dark:text-[#F3EFE8] hover:bg-[#F3EFEA] dark:hover:bg-[#18233B] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        {theme === 'light' ? (
                          <Moon className="w-4 h-4 text-[#D97706]" />
                        ) : (
                          <Sun className="w-4 h-4 text-[#F59E0B]" />
                        )}
                        Switch to {theme === 'light' ? 'Twilight Dark Mode' : 'Sunlit Ivory Mode'}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Destinations */}
              {matchingDestinations.length > 0 && (
                <div>
                  <p className="px-3 py-1 text-[11px] font-semibold text-slate-400">Destinations</p>
                  <div className="space-y-0.5 mt-1">
                    {matchingDestinations.map((dest) => (
                      <button
                        key={dest.code}
                        type="button"
                        onClick={() => go(`/destinations/${dest.code}`)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#F3EFEA] dark:hover:bg-[#18233B] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-lg">{dest.flag}</span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#141C2F] dark:text-[#F3EFE8] truncate">
                              {dest.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              Whole Country ({dest.continent}) · {getCountryNationwideSummary(dest)}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 shrink-0">View Guide →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Saved Trips */}
              {matchingTrips.length > 0 && (
                <div>
                  <p className="px-3 py-1 text-[11px] font-semibold text-slate-400">Your Saved Trips</p>
                  <div className="space-y-0.5 mt-1">
                    {matchingTrips.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => go(`/itinerary/${t.id}`)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#F3EFEA] dark:hover:bg-[#18233B] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Sliders className="w-4 h-4 text-[#D97706] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#141C2F] dark:text-[#F3EFE8] truncate">
                              {t.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                              {t.totalDays} days · {t.selectedCountries.join(' → ')}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 shrink-0">Open Dashboard →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Generate Multi-Country Routes */}
              {matchingRoutes.length > 0 && (
                <div>
                  <p className="px-3 py-1 text-[11px] font-semibold text-slate-400">
                    Instant Multi-Country Blueprints
                  </p>
                  <div className="space-y-0.5 mt-1">
                    {matchingRoutes.map((route) => (
                      <button
                        key={route.id}
                        type="button"
                        onClick={() => {
                          const created = generateFromPreset(route);
                          setCommandPaletteOpen(false);
                          navigate(`/results/${created.id}`);
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#F3EFEA] dark:hover:bg-[#18233B] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <MapPin className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#141C2F] dark:text-[#F3EFE8] truncate">
                              {route.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              {route.subtitle} · {route.days} days
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#D97706] shrink-0">Generate →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchingDestinations.length === 0 &&
                matchingTrips.length === 0 &&
                matchingRoutes.length === 0 && (
                  <p className="py-10 text-center text-sm text-slate-500">
                    No matching countries, trips, or routes for “{query}”.
                  </p>
                )}
            </div>

            <div className="px-4 py-2.5 bg-[#FAF8F5] dark:bg-[#0C1324] border-t border-[#E6E0D7] dark:border-[#24324E] flex items-center justify-between text-[11px] text-slate-500">
              <span>Press Esc to close</span>
              <span className="font-mono-num">Meridian Quick Search · ⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
