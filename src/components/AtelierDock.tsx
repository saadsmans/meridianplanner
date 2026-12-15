import React from 'react';
import { Coins, Moon, Search, Sun } from 'lucide-react';
import { useTravel } from '../context/TravelContext.tsx';

const QUICK_CURRENCIES = ['USD', 'AED', 'SAR', 'EUR', 'GBP', 'INR', 'JPY', 'AUD'] as const;

export const AtelierDock: React.FC = () => {
  const { theme, toggleTheme, setCommandPaletteOpen, profile, updateProfile } = useTravel();

  const handleCycleCurrency = () => {
    const idx = QUICK_CURRENCIES.indexOf(profile.preferredCurrency as (typeof QUICK_CURRENCIES)[number]);
    const next = QUICK_CURRENCIES[(idx + 1) % QUICK_CURRENCIES.length];
    updateProfile({ preferredCurrency: next });
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-1 p-1 rounded-full bg-white/92 dark:bg-[#0B1324]/92 backdrop-blur-xl border border-[#E5DDD0] dark:border-[#23304C] shadow-[0_14px_38px_-12px_rgba(11,19,36,0.32)] no-print">
      <button
        type="button"
        onClick={() => setCommandPaletteOpen(true)}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[#0B1324] dark:text-[#F5F0E6] hover:bg-[#F3EDE4] dark:hover:bg-[#162138] transition-colors text-xs font-semibold cursor-pointer whitespace-nowrap"
        aria-label="Open Quick Search (Command K)"
      >
        <Search className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden md:inline font-mono-num text-[10px] text-[#5A6275] dark:text-[#9BA7BE] pl-0.5">
          ⌘K
        </kbd>
      </button>

      <span className="w-px h-4 bg-[#E5DDD0] dark:bg-[#23304C]" aria-hidden="true" />

      <button
        type="button"
        onClick={handleCycleCurrency}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[#0B1324] dark:text-[#F5F0E6] hover:bg-[#F3EDE4] dark:hover:bg-[#162138] transition-colors text-xs font-mono-num font-semibold cursor-pointer whitespace-nowrap"
        aria-label={`Switch display currency (currently ${profile.preferredCurrency})`}
        title="Click to cycle site-wide currency"
      >
        <Coins className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
        <span>{profile.preferredCurrency}</span>
      </button>

      <span className="w-px h-4 bg-[#E5DDD0] dark:bg-[#23304C]" aria-hidden="true" />

      <button
        type="button"
        onClick={toggleTheme}
        className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#0B1324] dark:text-[#F5F0E6] hover:bg-[#F3EDE4] dark:hover:bg-[#162138] transition-colors cursor-pointer"
        aria-label={theme === 'light' ? 'Switch to Dark Twilight Mode' : 'Switch to Sunlit Ivory Mode'}
        title={theme === 'light' ? 'Switch to Twilight Dark Theme' : 'Switch to Sunlit Ivory Theme'}
      >
        {theme === 'light' ? (
          <Moon className="w-3.5 h-3.5 text-[#0B1324]" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-[#E5B45B]" />
        )}
      </button>
    </div>
  );
};
