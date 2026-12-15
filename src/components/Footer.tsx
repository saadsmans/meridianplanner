import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Coins,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import {
  DESTINATIONS,
  SAMPLE_CURRENCY_RATES,
} from '../data/destinations.ts';
import { useTravel } from '../context/TravelContext.tsx';

const QUICK_DESTINATION_CODES = ['AE', 'JP', 'IT', 'CH', 'IN', 'TH', 'EG', 'NZ'];

export const Footer: React.FC = () => {
  const {
    profile,
    updateProfile,
    theme,
    toggleTheme,
    setCommandPaletteOpen,
    savedTrips,
    favorites,
    subscribeNewsletterLocal,
  } = useTravel();

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const quickDestinations = QUICK_DESTINATION_CODES.map((code) =>
    DESTINATIONS.find((d) => d.code === code),
  ).filter((d): d is (typeof DESTINATIONS)[number] => Boolean(d));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    subscribeNewsletterLocal(trimmed);
    setStatus('saved');
    setErrorMsg('');
    setEmail('');
  };

  return (
    <footer className="bg-[#0B1222] dark:bg-[#050912] text-slate-300 border-t border-white/10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* Top Convenient Utility Strip: Search, Live Currency, Theme, Back to Top */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-tl-[28px] rounded-tr-[12px] rounded-br-[28px] rounded-bl-[12px] bg-white/[0.04] border border-white/10">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-white/8 hover:bg-white/15 border border-white/12 rounded-full transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#F59E0B]" />
              Quick Search
              <span className="text-slate-400">⌘K</span>
            </button>

            <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-white/8 hover:bg-white/14 border border-white/12 rounded-full transition-colors">
              <Coins className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="sr-only">Display Currency</span>
              <select
                aria-label="Footer display currency"
                value={profile.preferredCurrency}
                onChange={(e) => updateProfile({ preferredCurrency: e.target.value })}
                className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
              >
                {Object.keys(SAMPLE_CURRENCY_RATES).map((curr) => (
                  <option key={curr} value={curr} className="bg-[#0E172A] text-white">
                    {curr}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-white/8 hover:bg-white/15 border border-white/12 rounded-full transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Sunlit Light
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Twilight Dark
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/wizard"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0E172A] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-full transition-colors"
            >
              Start a New Trip
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white bg-white/8 hover:bg-white/15 border border-white/12 rounded-full transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#F59E0B]" />
              Back to Top
            </button>
          </div>
        </div>

        {/* Quick Destination Jump + Local Route Notes Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
              Quick Destination Jump
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              {quickDestinations.map((dest) => (
                <Link
                  key={dest.code}
                  to={`/destinations/${dest.code}`}
                  className="text-slate-300 hover:text-[#FDE68A] transition-colors whitespace-nowrap"
                >
                  {dest.flag} {dest.name}
                </Link>
              ))}
              <Link
                to="/explore"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F59E0B] hover:text-[#FDE68A] transition-colors whitespace-nowrap"
              >
                All {DESTINATIONS.length} Countries <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <form onSubmit={handleSubscribe} noValidate className="space-y-2">
              <label htmlFor="footer-newsletter" className="block text-xs font-medium text-slate-300">
                Save seasonal route notes locally
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="you@example.com"
                  className="flex-1 min-w-0 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 bg-white/[0.06] border border-white/12 rounded-full focus:outline-none focus:border-[#F59E0B]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-[#0E172A] bg-[#FAF8F5] hover:bg-[#F59E0B] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
              {status === 'saved' && (
                <p className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Saved to your local newsletter preferences.
                </p>
              )}
              {status === 'error' && (
                <p className="text-xs text-amber-300">{errorMsg}</p>
              )}
            </form>
          </div>
        </div>

        {/* Main 4-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="lg:col-span-4 space-y-3">
            <Link to="/" className="font-editorial text-3xl font-semibold text-white tracking-tight">
              Meridian
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Editorial global travel design for unhurried, deeply considered journeys. Plan multi-country routes, compare destinations, and balance budgets privately on your device.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              All 2026 budgets, exchange rates, rail fares, and seasonal guides are researched planning benchmarks—not live booking quotes. Always verify official visa rules, travel advisories, and live pricing before booking.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="font-display text-sm font-semibold text-white">Plan & Compare</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/explore" className="hover:text-[#F59E0B] transition-colors">Explore Destinations</Link></li>
              <li><Link to="/planner" className="hover:text-[#F59E0B] transition-colors">Multi-Country Planner</Link></li>
              <li><Link to="/compare" className="hover:text-[#F59E0B] transition-colors">Compare Studio</Link></li>
              <li><Link to="/wizard" className="hover:text-[#F59E0B] transition-colors">7-Step Trip Wizard</Link></li>
              <li><Link to="/inspiration" className="hover:text-[#F59E0B] transition-colors">12-Month Seasonal Calendar</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="font-display text-sm font-semibold text-white">Your Travel Space</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/dashboard" className="hover:text-[#F59E0B] transition-colors">User Dashboard</Link></li>
              <li>
                <Link to="/saved" className="hover:text-[#F59E0B] transition-colors">
                  Saved Trips · {savedTrips.length}
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-[#F59E0B] transition-colors">
                  Favorite Destinations · {favorites.length}
                </Link>
              </li>
              <li><Link to="/profile" className="hover:text-[#F59E0B] transition-colors">Profile & Currency ({profile.preferredCurrency})</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="font-display text-sm font-semibold text-white">Company & Legal</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-[#F59E0B] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#F59E0B] transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy" className="hover:text-[#F59E0B] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#F59E0B] transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>

        {/* Quiet Copyright & Maker Credit Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Meridian Travel Atelier. Crafted for remarkable journeys.</p>
          <p className="text-slate-400">
            Made By{' '}
            <a
              href="https://www.clickncreate.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F59E0B] hover:text-[#FDE68A] underline underline-offset-4 decoration-[#F59E0B]/45 hover:decoration-[#FDE68A] transition-colors"
            >
              Saad M
            </a>
          </p>
          <p>Press ⌘K anywhere for Quick Search · Stored privately in your browser.</p>
        </div>
      </div>
    </footer>
  );
};
