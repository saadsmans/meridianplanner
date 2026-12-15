import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { RECOMMENDED_ROUTES, getDestinationByCode } from '../data/destinations.ts';
import { generateLocalItinerary, regenerateDayLocally } from '../lib/itineraryEngine.ts';
import type {
  RoutePreset,
  SavedTrip,
  SelectedDestination,
  TravelerProfile,
  TripWizardConfig,
} from '../types/travel.ts';

const STORAGE_KEYS = {
  wizard: 'meridian_wizard_v2',
  trips: 'meridian_trips_v2',
  favorites: 'meridian_favorites_v2',
  recent: 'meridian_recent_v2',
  profile: 'meridian_profile_v2',
  newsletter: 'meridian_newsletter_v2',
  contacts: 'meridian_contacts_v2',
  theme: 'meridian_theme_v2',
  compare: 'meridian_compare_v2',
} as const;

export type ThemeMode = 'light' | 'dark';

function getDefaultStartDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 21);
  return d.toISOString().slice(0, 10);
}

function getDefaultEndDate(startIso: string, days: number): string {
  const d = new Date(`${startIso}T12:00:00`);
  d.setDate(d.getDate() + Math.max(1, days - 1));
  return d.toISOString().slice(0, 10);
}

export function createDefaultWizardConfig(): TripWizardConfig {
  const startDate = getDefaultStartDate();
  return {
    destinations: [],
    startDate,
    endDate: getDefaultEndDate(startDate, 7),
    totalDays: 7,
    flexibleDates: false,
    travelerGroup: 'Couple',
    adults: 2,
    children: 0,
    budgetTier: 'Moderate',
    customBudgetUsd: 3200,
    interests: ['Culture', 'Food', 'Photography'],
    travelPace: 'Balanced',
    accommodation: 'Boutique hotels',
    transportation: 'Public transportation',
    additionalInstructions: '',
  };
}

const DEFAULT_PROFILE: TravelerProfile = {
  name: 'Alex Morgan',
  homeCity: 'San Francisco',
  bio: 'Curious slow traveler drawn to regional architecture, scenic rail corridors, and local culinary markets.',
  preferredCurrency: 'USD',
  defaultBudgetTier: 'Moderate',
  defaultPace: 'Balanced',
  favoriteInterests: ['Culture', 'Food', 'Photography', 'Hidden gems'],
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function buildStarterTrip(): SavedTrip {
  const preset = RECOMMENDED_ROUTES[2];
  const start = getDefaultStartDate();
  const config: TripWizardConfig = {
    destinations: preset.destinations.map((d) => {
      const country = getDestinationByCode(d.countryCode)!;
      return {
        countryCode: country.code,
        countryName: country.name,
        flag: country.flag,
        continent: country.continent,
        cities: d.cities,
        lat: country.cities[0].lat,
        lng: country.cities[0].lng,
      };
    }),
    startDate: start,
    endDate: getDefaultEndDate(start, preset.days),
    totalDays: preset.days,
    flexibleDates: false,
    travelerGroup: 'Couple',
    adults: 2,
    children: 0,
    budgetTier: preset.budgetTier,
    customBudgetUsd: 2600,
    interests: preset.interests,
    travelPace: preset.pace,
    accommodation: preset.accommodation,
    transportation: preset.transportation,
    additionalInstructions:
      'Sample starter itinerary saved locally so you can explore timeline optimization, group cost splitting, booking vault, and printing right away.',
  };
  const trip = generateLocalItinerary(config);
  trip.bookingVault = [
    {
      id: 'vault-1',
      type: 'Flight',
      title: 'Outbound Arrival (HND / KIX)',
      referenceCode: 'SAMPLE-JP01',
      dateNote: start,
      confirmed: false,
    },
    {
      id: 'vault-2',
      type: 'Rail / Transit',
      title: 'Shinkansen Kyoto → Tokyo Transfer',
      referenceCode: 'JR-TBD',
      dateNote: 'Mid-trip',
      confirmed: false,
    },
  ];
  return trip;
}

interface TravelContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;

  commandPaletteOpen: boolean;
  setCommandPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;

  compareCodes: string[];
  toggleCompareCode: (countryCode: string) => void;
  setCompareCodes: React.Dispatch<React.SetStateAction<string[]>>;

  wizardConfig: TripWizardConfig;
  setWizardConfig: React.Dispatch<React.SetStateAction<TripWizardConfig>>;
  addDestination: (countryCode: string, specificCity?: string) => void;
  removeDestination: (countryCode: string) => void;
  toggleCityInDestination: (countryCode: string, cityName: string) => void;
  moveDestination: (index: number, direction: 'up' | 'down') => void;
  loadPresetIntoWizard: (preset: RoutePreset) => void;
  resetWizard: () => void;

  savedTrips: SavedTrip[];
  getTripById: (id: string) => SavedTrip | undefined;
  generateAndSaveTrip: (overrideConfig?: TripWizardConfig) => SavedTrip;
  generateFromPreset: (preset: RoutePreset) => SavedTrip;
  updateTrip: (trip: SavedTrip) => void;
  duplicateTrip: (tripId: string) => SavedTrip | null;
  deleteTrip: (tripId: string) => void;
  regenerateSingleDay: (tripId: string, dayNumber: number) => SavedTrip | null;
  regenerateWholeTrip: (tripId: string) => SavedTrip | null;
  balanceDayTimings: (tripId: string, dayNumber: number) => SavedTrip | null;
  importTripFromJson: (rawJson: string) => { ok: true; trip: SavedTrip } | { ok: false; error: string };

  favorites: string[];
  toggleFavorite: (countryCode: string) => void;
  isFavorite: (countryCode: string) => boolean;

  recentlyViewed: string[];
  recordViewedDestination: (countryCode: string) => void;

  profile: TravelerProfile;
  updateProfile: (patch: Partial<TravelerProfile>) => void;
  clearAllLocalData: () => void;

  activeTripId: string | null;
  setActiveTripId: (id: string | null) => void;

  subscribeNewsletterLocal: (email: string) => void;
  submitContactLocal: (payload: { name: string; email: string; subject: string; message: string }) => void;
}

const TravelContext = createContext<TravelContextValue | null>(null);

export const TravelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.theme);
      return stored === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const [compareCodes, setCompareCodes] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.compare, ['JP', 'IT']),
  );

  const [wizardConfig, setWizardConfig] = useState<TripWizardConfig>(() =>
    readJson<TripWizardConfig>(STORAGE_KEYS.wizard, createDefaultWizardConfig()),
  );

  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>(() => {
    const existing = readJson<SavedTrip[] | null>(STORAGE_KEYS.trips, null);
    if (existing !== null) return existing;
    return [buildStarterTrip()];
  });

  const [favorites, setFavorites] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.favorites, ['JP', 'IT', 'CH']),
  );

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.recent, ['JP', 'GR', 'NZ']),
  );

  const [profile, setProfile] = useState<TravelerProfile>(() =>
    readJson<TravelerProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE),
  );

  const [activeTripId, setActiveTripId] = useState<string | null>(null);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {}
  }, [theme]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareCodes));
    } catch {}
  }, [compareCodes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wizard, JSON.stringify(wizardConfig));
    } catch {}
  }, [wizardConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.trips, JSON.stringify(savedTrips));
    } catch {}
  }, [savedTrips]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewed));
    } catch {}
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {}
  }, [profile]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleCompareCode = useCallback((countryCode: string) => {
    setCompareCodes((prev) => {
      if (prev.includes(countryCode)) return prev.filter((c) => c !== countryCode);
      if (prev.length >= 3) return [...prev.slice(1), countryCode];
      return [...prev, countryCode];
    });
  }, []);

  const addDestination = useCallback((countryCode: string, specificCity?: string) => {
    const country = getDestinationByCode(countryCode);
    if (!country) return;
    setWizardConfig((prev) => {
      const existing = prev.destinations.find((d) => d.countryCode === country.code);
      if (existing) {
        if (specificCity && !existing.cities.includes(specificCity)) {
          return {
            ...prev,
            destinations: prev.destinations.map((d) =>
              d.countryCode === country.code ? { ...d, cities: [...d.cities, specificCity] } : d,
            ),
          };
        }
        return prev;
      }
      const nextDest: SelectedDestination = {
        countryCode: country.code,
        countryName: country.name,
        flag: country.flag,
        continent: country.continent,
        cities: specificCity ? [specificCity] : country.cities.map((c) => c.name),
        lat: country.cities[0].lat,
        lng: country.cities[0].lng,
      };
      return { ...prev, destinations: [...prev.destinations, nextDest] };
    });
  }, []);

  const removeDestination = useCallback((countryCode: string) => {
    setWizardConfig((prev) => ({
      ...prev,
      destinations: prev.destinations.filter((d) => d.countryCode !== countryCode),
    }));
  }, []);

  const toggleCityInDestination = useCallback((countryCode: string, cityName: string) => {
    setWizardConfig((prev) => ({
      ...prev,
      destinations: prev.destinations.map((d) => {
        if (d.countryCode !== countryCode) return d;
        const exists = d.cities.includes(cityName);
        if (exists && d.cities.length === 1) return d;
        return {
          ...d,
          cities: exists ? d.cities.filter((c) => c !== cityName) : [...d.cities, cityName],
        };
      }),
    }));
  }, []);

  const moveDestination = useCallback((index: number, direction: 'up' | 'down') => {
    setWizardConfig((prev) => {
      const target = direction === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= prev.destinations.length) return prev;
      const copy = [...prev.destinations];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return { ...prev, destinations: copy };
    });
  }, []);

  const loadPresetIntoWizard = useCallback((preset: RoutePreset) => {
    const startDate = getDefaultStartDate();
    const mapped: SelectedDestination[] = preset.destinations
      .map((item) => {
        const country = getDestinationByCode(item.countryCode);
        if (!country) return null;
        return {
          countryCode: country.code,
          countryName: country.name,
          flag: country.flag,
          continent: country.continent,
          cities: item.cities,
          lat: country.cities[0].lat,
          lng: country.cities[0].lng,
        };
      })
      .filter((x): x is SelectedDestination => Boolean(x));

    setWizardConfig((prev) => ({
      ...prev,
      destinations: mapped,
      startDate,
      endDate: getDefaultEndDate(startDate, preset.days),
      totalDays: preset.days,
      interests: preset.interests,
      travelPace: preset.pace,
      budgetTier: preset.budgetTier,
      accommodation: preset.accommodation,
      transportation: preset.transportation,
    }));
  }, []);

  const resetWizard = useCallback(() => {
    setWizardConfig(createDefaultWizardConfig());
  }, []);

  const getTripById = useCallback(
    (id: string) => savedTrips.find((t) => t.id === id),
    [savedTrips],
  );

  const generateAndSaveTrip = useCallback(
    (overrideConfig?: TripWizardConfig) => {
      const cfg = overrideConfig || wizardConfig;
      const trip = generateLocalItinerary(cfg);
      setSavedTrips((prev) => [trip, ...prev]);
      setActiveTripId(trip.id);
      return trip;
    },
    [wizardConfig],
  );

  const generateFromPreset = useCallback((preset: RoutePreset) => {
    const startDate = getDefaultStartDate();
    const destinations: SelectedDestination[] = preset.destinations
      .map((item) => {
        const country = getDestinationByCode(item.countryCode);
        if (!country) return null;
        return {
          countryCode: country.code,
          countryName: country.name,
          flag: country.flag,
          continent: country.continent,
          cities: item.cities,
          lat: country.cities[0].lat,
          lng: country.cities[0].lng,
        };
      })
      .filter((x): x is SelectedDestination => Boolean(x));

    const cfg: TripWizardConfig = {
      ...createDefaultWizardConfig(),
      destinations,
      startDate,
      endDate: getDefaultEndDate(startDate, preset.days),
      totalDays: preset.days,
      interests: preset.interests,
      travelPace: preset.pace,
      budgetTier: preset.budgetTier,
      accommodation: preset.accommodation,
      transportation: preset.transportation,
    };
    const trip = generateLocalItinerary(cfg);
    setSavedTrips((prev) => [trip, ...prev]);
    setActiveTripId(trip.id);
    return trip;
  }, []);

  const updateTrip = useCallback((updated: SavedTrip) => {
    const stamped = { ...updated, updatedAt: new Date().toISOString() };
    setSavedTrips((prev) => prev.map((t) => (t.id === stamped.id ? stamped : t)));
  }, []);

  const duplicateTrip = useCallback(
    (tripId: string) => {
      const original = savedTrips.find((t) => t.id === tripId);
      if (!original) return null;
      const now = new Date().toISOString();
      const copy: SavedTrip = {
        ...JSON.parse(JSON.stringify(original)),
        id: `trip-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        title: `${original.title} (Copy)`,
        createdAt: now,
        updatedAt: now,
      };
      setSavedTrips((prev) => [copy, ...prev]);
      return copy;
    },
    [savedTrips],
  );

  const deleteTrip = useCallback((tripId: string) => {
    setSavedTrips((prev) => prev.filter((t) => t.id !== tripId));
    setActiveTripId((prev) => (prev === tripId ? null : prev));
  }, []);

  const regenerateSingleDay = useCallback(
    (tripId: string, dayNumber: number) => {
      const target = savedTrips.find((t) => t.id === tripId);
      if (!target) return null;
      const updated = regenerateDayLocally(target, dayNumber);
      setSavedTrips((prev) => prev.map((t) => (t.id === tripId ? updated : t)));
      return updated;
    },
    [savedTrips],
  );

  const regenerateWholeTrip = useCallback(
    (tripId: string) => {
      const target = savedTrips.find((t) => t.id === tripId);
      if (!target) return null;
      const fresh = generateLocalItinerary(target.config, (target.days[0]?.regenCount || 0) + 1);
      const merged: SavedTrip = {
        ...fresh,
        id: target.id,
        createdAt: target.createdAt,
        travelNotes: target.travelNotes,
        bookingVault: target.bookingVault,
      };
      setSavedTrips((prev) => prev.map((t) => (t.id === tripId ? merged : t)));
      return merged;
    },
    [savedTrips],
  );

  // Intelligently space out a day's activities with realistic meal & transit buffers
  const balanceDayTimings = useCallback(
    (tripId: string, dayNumber: number) => {
      const target = savedTrips.find((t) => t.id === tripId);
      if (!target) return null;

      const updated: SavedTrip = {
        ...target,
        updatedAt: new Date().toISOString(),
        days: target.days.map((day) => {
          if (day.dayNumber !== dayNumber) return day;
          let cursorMinutes = 9 * 60; // Start fresh at 09:00
          const balanced = day.activities.map((act, idx) => {
            // Insert natural lunch break around 12:30-13:45 if crossing midday
            if (idx > 0 && cursorMinutes >= 12 * 60 + 15 && cursorMinutes < 13 * 60 + 30) {
              cursorMinutes = 13 * 60 + 45;
            }
            const hrs = Math.min(21, Math.floor(cursorMinutes / 60));
            const mins = cursorMinutes % 60;
            const formatted = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
            const slot: 'morning' | 'afternoon' | 'evening' =
              hrs < 12 ? 'morning' : hrs < 17 ? 'afternoon' : 'evening';
            cursorMinutes += Math.max(45, act.durationMinutes) + 30; // +30m realistic transit/rest buffer
            return { ...act, arrivalTime: formatted, timeSlot: slot };
          });
          return { ...day, activities: balanced };
        }),
      };

      setSavedTrips((prev) => prev.map((t) => (t.id === tripId ? updated : t)));
      return updated;
    },
    [savedTrips],
  );

  const importTripFromJson = useCallback(
    (rawJson: string): { ok: true; trip: SavedTrip } | { ok: false; error: string } => {
      try {
        const parsed = JSON.parse(rawJson) as Partial<SavedTrip>;
        if (
          !parsed ||
          typeof parsed.title !== 'string' ||
          !Array.isArray(parsed.days) ||
          parsed.days.length === 0 ||
          !Array.isArray(parsed.budgetCategories)
        ) {
          return { ok: false, error: 'This file is not a valid Meridian itinerary export.' };
        }
        const now = new Date().toISOString();
        const imported: SavedTrip = {
          ...(parsed as SavedTrip),
          id: `trip-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
          title: `${parsed.title} (Imported)`,
          createdAt: now,
          updatedAt: now,
        };
        setSavedTrips((prev) => [imported, ...prev]);
        return { ok: true, trip: imported };
      } catch {
        return { ok: false, error: 'Could not read JSON file. Please choose a valid Meridian .json itinerary.' };
      }
    },
    [],
  );

  const toggleFavorite = useCallback((countryCode: string) => {
    setFavorites((prev) =>
      prev.includes(countryCode) ? prev.filter((c) => c !== countryCode) : [countryCode, ...prev],
    );
  }, []);

  const isFavorite = useCallback((countryCode: string) => favorites.includes(countryCode), [favorites]);

  const recordViewedDestination = useCallback((countryCode: string) => {
    setRecentlyViewed((prev) => [countryCode, ...prev.filter((c) => c !== countryCode)].slice(0, 8));
  }, []);

  const updateProfile = useCallback((patch: Partial<TravelerProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const clearAllLocalData = useCallback(() => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setWizardConfig(createDefaultWizardConfig());
    setSavedTrips([]);
    setFavorites([]);
    setRecentlyViewed([]);
    setProfile(DEFAULT_PROFILE);
    setCompareCodes(['JP', 'IT']);
  }, []);

  const subscribeNewsletterLocal = useCallback((email: string) => {
    const existing = readJson<string[]>(STORAGE_KEYS.newsletter, []);
    if (!existing.includes(email.toLowerCase())) {
      localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify([...existing, email.toLowerCase()]));
    }
  }, []);

  const submitContactLocal = useCallback(
    (payload: { name: string; email: string; subject: string; message: string }) => {
      const existing = readJson<Array<typeof payload & { sentAt: string }>>(STORAGE_KEYS.contacts, []);
      localStorage.setItem(
        STORAGE_KEYS.contacts,
        JSON.stringify([{ ...payload, sentAt: new Date().toISOString() }, ...existing]),
      );
    },
    [],
  );

  return (
    <TravelContext.Provider
      value={{
        theme,
        toggleTheme,
        commandPaletteOpen,
        setCommandPaletteOpen,
        compareCodes,
        toggleCompareCode,
        setCompareCodes,
        wizardConfig,
        setWizardConfig,
        addDestination,
        removeDestination,
        toggleCityInDestination,
        moveDestination,
        loadPresetIntoWizard,
        resetWizard,
        savedTrips,
        getTripById,
        generateAndSaveTrip,
        generateFromPreset,
        updateTrip,
        duplicateTrip,
        deleteTrip,
        regenerateSingleDay,
        regenerateWholeTrip,
        balanceDayTimings,
        importTripFromJson,
        favorites,
        toggleFavorite,
        isFavorite,
        recentlyViewed,
        recordViewedDestination,
        profile,
        updateProfile,
        clearAllLocalData,
        activeTripId,
        setActiveTripId,
        subscribeNewsletterLocal,
        submitContactLocal,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
};

export function useTravel() {
  const ctx = useContext(TravelContext);
  if (!ctx) throw new Error('useTravel must be used inside TravelProvider');
  return ctx;
}
