import React, { useState } from 'react';
import { CheckCircle2, Moon, RotateCcw, Save, Sun, User } from 'lucide-react';
import { SAMPLE_CURRENCY_RATES } from '../data/destinations.ts';
import {
  TRAVEL_INTERESTS,
  type BudgetTier,
  type TravelInterest,
  type TravelPace,
} from '../types/travel.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { ConfirmDialog } from '../components/ConfirmDialog.tsx';

export const ProfilePage: React.FC = () => {
  const { profile, updateProfile, savedTrips, favorites, clearAllLocalData, theme, toggleTheme } =
    useTravel();

  const [name, setName] = useState(profile.name);
  const [homeCity, setHomeCity] = useState(profile.homeCity);
  const [bio, setBio] = useState(profile.bio);
  const [preferredCurrency, setPreferredCurrency] = useState(profile.preferredCurrency);
  const [defaultBudgetTier, setDefaultBudgetTier] = useState<BudgetTier>(profile.defaultBudgetTier);
  const [defaultPace, setDefaultPace] = useState<TravelPace>(profile.defaultPace);
  const [favoriteInterests, setFavoriteInterests] = useState<TravelInterest[]>(
    profile.favoriteInterests,
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const toggleInterest = (i: TravelInterest) => {
    setFavoriteInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || 'Traveler',
      homeCity: homeCity.trim(),
      bio: bio.trim(),
      preferredCurrency,
      defaultBudgetTier,
      defaultPace,
      favoriteInterests,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2800);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-10 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="pb-6 border-b border-[#E6E0D7] dark:border-[#1E2C45] flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D] flex items-center justify-center font-editorial text-2xl font-semibold">
              {(name.trim()[0] || 'M').toUpperCase()}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F59E0B]">
                Local Traveler Preferences
              </p>
              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                User Profile & Appearance
              </h1>
            </div>
          </div>

          <div className="text-right text-xs text-[#556077] dark:text-[#94A3B8] font-mono-num">
            <p>{savedTrips.length} saved itineraries</p>
            <p>{favorites.length} favorite destinations</p>
          </div>
        </div>

        {/* Appearance Theme Card */}
        <div className="atelier-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
              Website Theme
            </h2>
            <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-0.5">
              Switch between warm ivory Sunlit Atelier (Light) and deep obsidian Twilight Atlas (Dark).
            </p>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] hover:bg-[#EAE4DB] dark:hover:bg-[#24324E] border border-[#E6E0D7] dark:border-[#2B3B5E] rounded-xl cursor-pointer whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-[#F59E0B]" /> Switch to Sunlit Light
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#2563EB]" /> Switch to Twilight Dark
              </>
            )}
          </button>
        </div>

        <form onSubmit={handleSave} className="atelier-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
              Personal Details
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                Traveler Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                Home City / Airport
              </label>
              <input
                type="text"
                value={homeCity}
                onChange={(e) => setHomeCity(e.target.value)}
                placeholder="e.g., London, Mumbai, San Francisco"
                className="w-full px-4 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
              Travel Style Bio
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="pt-4 border-t border-[#EAE4DB] dark:border-[#1E2C45] grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                Display Currency (Sample Rates)
              </label>
              <select
                value={preferredCurrency}
                onChange={(e) => setPreferredCurrency(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {Object.entries(SAMPLE_CURRENCY_RATES).map(([code, info]) => (
                  <option key={code} value={code} className="bg-white dark:bg-[#111A2E]">
                    {code} — {info.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                Default Budget Tier
              </label>
              <select
                value={defaultBudgetTier}
                onChange={(e) => setDefaultBudgetTier(e.target.value as BudgetTier)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {(['Budget-friendly', 'Moderate', 'Premium', 'Luxury'] as const).map((b) => (
                  <option key={b} value={b} className="bg-white dark:bg-[#111A2E]">
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1.5">
                Default Travel Pace
              </label>
              <select
                value={defaultPace}
                onChange={(e) => setDefaultPace(e.target.value as TravelPace)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {(['Relaxed', 'Balanced', 'Fast-paced'] as const).map((p) => (
                  <option key={p} value={p} className="bg-white dark:bg-[#111A2E]">
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EAE4DB] dark:border-[#1E2C45]">
            <p className="text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-2.5">
              Favorite Travel Interests
            </p>
            <div className="flex flex-wrap gap-2">
              {TRAVEL_INTERESTS.map((interest) => {
                const active = favoriteInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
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

          <div className="pt-4 border-t border-[#EAE4DB] dark:border-[#1E2C45] flex flex-wrap items-center justify-between gap-4">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Profile preferences saved locally
              </span>
            ) : (
              <span className="text-xs text-[#556077] dark:text-[#94A3B8]">
                Stored exclusively in your browser’s local storage.
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1B2E5A] dark:hover:bg-[#FBBF24] rounded-xl transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Preferences
            </button>
          </div>
        </form>

        {/* Local Storage Data Controls */}
        <div className="atelier-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
              Reset Local Browser Data
            </h2>
            <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-0.5">
              Clear all saved itineraries, booking vault entries, favorites, and preferences from this device.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 hover:bg-red-100 dark:hover:bg-red-900/50 border border-red-200 dark:border-red-900 rounded-xl whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All Local Data
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset all local Meridian data?"
        message="This will remove all saved trips, favorite destinations, booking vault entries, and custom profile settings stored in your browser."
        confirmLabel="Yes, Reset Data"
        destructive
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          clearAllLocalData();
          setName('Alex Morgan');
          setHomeCity('San Francisco');
          setPreferredCurrency('USD');
          setConfirmReset(false);
        }}
      />
    </div>
  );
};
