import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Command,
  Globe,
  Scale,
  Search,
  Users,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations.ts';
import { useTravel } from '../context/TravelContext.tsx';
import heroBackdropImg from '../assets/images/meridian_luxury_hero_1797332445271.jpg';
import heroBackdropMobileImg from '../assets/images/meridian_hero_mobile_1797334976328.jpg';

export const LuxuryEditorialHero: React.FC = () => {
  const navigate = useNavigate();
  const { addDestination, setWizardConfig, setCommandPaletteOpen } = useTravel();

  const sectionRef = useRef<HTMLElement>(null);
  const [heroQuery, setHeroQuery] = useState('');
  const [heroDays, setHeroDays] = useState(7);
  const [heroTravelers, setHeroTravelers] = useState(2);
  const [pointer, setPointer] = useState({ x: 64, y: 28 });

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setPointer({ x, y });
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim().toLowerCase();
    if (q) {
      const match = DESTINATIONS.find(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.continent.toLowerCase().includes(q) ||
          d.cities.some((c) => c.name.toLowerCase().includes(q)),
      );
      if (match) {
        addDestination(match.code);
        setWizardConfig((prev) => ({
          ...prev,
          totalDays: heroDays,
          adults: heroTravelers,
          travelerGroup: heroTravelers === 1 ? 'Solo' : heroTravelers === 2 ? 'Couple' : 'Group',
        }));
        navigate('/wizard');
        return;
      }
      navigate(`/explore?q=${encodeURIComponent(heroQuery.trim())}`);
      return;
    }

    setWizardConfig((prev) => ({
      ...prev,
      totalDays: heroDays,
      adults: heroTravelers,
    }));
    navigate('/wizard');
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden bg-[#060B16] text-[#FAF7F2] border-b border-[#1E2B44] min-h-[82svh] md:min-h-[680px] flex items-center"
    >
      {/* Art-Directed Responsive Backdrop: 9:16 Portrait for Mobile + 16:9 Panoramic for Tablet/Desktop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <picture className="block w-full h-full">
          <source media="(max-width: 767px)" srcSet={heroBackdropMobileImg} />
          <img
            src={heroBackdropImg}
            alt=""
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top md:object-center scale-[1.01] opacity-90 md:opacity-82"
          />
        </picture>

        {/* Mobile-Specific Vertical Scrim: preserves starry top sky, golden peaks & candlelit terrace */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#060B16]/70 via-[#060B16]/34 to-[#060B16]/88" />
        <div className="md:hidden absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(6,11,22,0.48),transparent_62%)]" />

        {/* Desktop/Tablet Editorial Reading Scrim: keeps glowing peaks & mirror lake unobstructed on right */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#060B16]/92 via-[#060B16]/54 to-[#060B16]/18" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-[#060B16]/68 via-transparent to-[#060B16]/92" />
      </div>

      {/* Whisper-quiet champagne radial light tracking pointer (desktop only for zero mobile overhead) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(740px circle at ${pointer.x}% ${pointer.y}%, rgba(229, 180, 91, 0.11), transparent 62%)`,
        }}
      />

      {/* Subtle Bottom Horizon Champagne Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E5B45B]/45 to-transparent"
      />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 space-y-9 sm:space-y-12">
        {/* Monumental Editorial Typography + Primary CTA + Proof Strip */}
        <div className="max-w-3xl space-y-5 sm:space-y-6">
          {/* Quiet Unboxed Editorial Lead-in */}
          <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[11px] sm:text-[13px] font-medium tracking-[0.07em] text-[#E5B45B]">
            <span
              className="inline-block w-6 sm:w-9 h-px bg-gradient-to-r from-[#E5B45B] to-transparent"
              aria-hidden="true"
            />
            <span>Private Collection</span>
            <span className="text-[#E5B45B]/40" aria-hidden="true">·</span>
            <span>{DESTINATIONS.length} Whole Countries</span>
            <span className="hidden sm:inline text-[#E5B45B]/40" aria-hidden="true">·</span>
            <span className="hidden sm:inline">2026 Verified Benchmarks</span>
          </div>

          {/* Showstopper Haute-Editorial Headline */}
          <h1 className="font-luxury text-[38px] sm:text-[64px] lg:text-[76px] font-semibold text-[#FAF7F2] leading-[1.04] sm:leading-[1.01] tracking-[-0.025em] text-balance drop-shadow-[0_2px_18px_rgba(6,11,22,0.45)]">
            The World, Composed{' '}
            <span className="block italic font-medium text-champagne-foil pb-1">
              Like a Private Masterpiece.
            </span>
          </h1>

          {/* Refined Readable Body Copy */}
          <p className="text-[15px] sm:text-[19px] text-[#E2E8F0] sm:text-[#CBD5E4] max-w-xl leading-[1.65] sm:leading-[1.68] font-normal">
            From Kyoto’s cedar sanctuaries and Swiss alpine rail to Arabia’s golden dunes and the South Pacific—craft balanced, day-by-day journeys across {DESTINATIONS.length} countries with transparent 2026 pricing.
          </p>

          {/* Primary CTA + Quiet Subordinate Actions */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
            <Link
              to="/wizard"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3.5 text-sm font-semibold text-[#060B16] bg-gradient-to-r from-[#F3D189] via-[#E5B45B] to-[#D49B3F] hover:from-[#FCE5AC] hover:to-[#E5B45B] rounded-xl shadow-[0_12px_32px_-10px_rgba(229,180,91,0.52)] transition-all duration-200 whitespace-nowrap"
            >
              Start Planning a Trip
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <div className="flex items-center gap-2.5">
              <Link
                to="/explore"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[46px] px-4 sm:px-5 py-3.5 text-sm font-semibold text-[#F5EFE4] bg-[#060B16]/60 hover:bg-[#060B16]/78 backdrop-blur-md border border-white/[0.2] hover:border-[#E5B45B]/55 rounded-xl transition-colors whitespace-nowrap"
              >
                <Globe className="w-4 h-4 text-[#E5B45B]" />
                Explore {DESTINATIONS.length} Countries
              </Link>

              <Link
                to="/compare"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3.5 text-sm font-medium text-[#E2E8F0] hover:text-white bg-[#060B16]/45 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none border border-white/[0.14] sm:border-transparent rounded-xl transition-colors whitespace-nowrap"
              >
                <Scale className="w-4 h-4 text-[#E5B45B]/90" />
                Compare
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-3.5 text-xs font-medium text-[#B8C4D8] hover:text-[#FAF7F2] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Command className="w-3.5 h-3.5 text-[#E5B45B]/85" />
              ⌘K
            </button>
          </div>

          {/* Quiet Unboxed Editorial Metrics Strip */}
          <div className="pt-5 sm:pt-6 border-t border-white/[0.16] grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-4 sm:gap-6 max-w-2xl">
            <div>
              <p className="font-luxury text-[24px] sm:text-[28px] font-semibold text-[#FAF7F2] tabular-nums leading-none">
                {DESTINATIONS.length}
              </p>
              <p className="text-xs text-[#CBD5E4] sm:text-[#B8C4D8] mt-1.5">Whole Countries</p>
            </div>
            <div>
              <p className="font-luxury text-[24px] sm:text-[28px] font-semibold text-[#FAF7F2] tabular-nums leading-none">
                2026
              </p>
              <p className="text-xs text-[#CBD5E4] sm:text-[#B8C4D8] mt-1.5">Verified Cost Index</p>
            </div>
            <div>
              <p className="font-luxury text-[24px] sm:text-[28px] font-semibold text-[#FAF7F2] tabular-nums leading-none">
                180+
              </p>
              <p className="text-xs text-[#CBD5E4] sm:text-[#B8C4D8] mt-1.5">Scenic Rail Routes</p>
            </div>
            <div>
              <p className="font-luxury text-[24px] sm:text-[28px] font-semibold text-[#E8BA63] leading-none">
                Private
              </p>
              <p className="text-xs text-[#CBD5E4] sm:text-[#B8C4D8] mt-1.5">Zero-Login Dossiers</p>
            </div>
          </div>
        </div>

        {/* Glass-Obsidian Concierge Search Bar (Mobile-Friendly 2-Col Select Row + Touch Targets) */}
        <form
          onSubmit={handleHeroSearch}
          className="bg-[#081021]/84 backdrop-blur-xl rounded-2xl p-2 border border-white/[0.16] focus-within:border-[#E5B45B]/60 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] grid grid-cols-2 sm:grid-cols-12 gap-2 transition-colors"
        >
          <div className="col-span-2 sm:col-span-5 flex items-center gap-2.5 min-h-[46px] px-4 py-3 rounded-xl bg-[#060C18]/85 border border-white/[0.08] focus-within:border-[#E5B45B]/60 transition-colors">
            <Search className="w-4 h-4 text-[#E5B45B] shrink-0" />
            <input
              type="text"
              value={heroQuery}
              onChange={(e) => setHeroQuery(e.target.value)}
              placeholder={`Search ${DESTINATIONS.length} countries (Japan, UAE, Italy...)`}
              aria-label="Search destination"
              className="w-full bg-transparent text-sm text-[#FAF7F2] placeholder:text-[#8897B0] focus:outline-none"
            />
          </div>

          <div className="col-span-1 sm:col-span-3 flex items-center gap-2 min-h-[46px] px-3.5 py-3 rounded-xl bg-[#060C18]/85 border border-white/[0.08]">
            <Calendar className="w-4 h-4 text-[#A7B5CC] shrink-0" />
            <select
              value={heroDays}
              onChange={(e) => setHeroDays(Number(e.target.value))}
              aria-label="Trip duration"
              className="w-full bg-transparent text-sm font-medium text-[#FAF7F2] focus:outline-none cursor-pointer"
            >
              {[3, 5, 7, 10, 14].map((d) => (
                <option key={d} value={d} className="bg-[#0B1324] text-[#FAF7F2]">
                  {d} Days
                </option>
              ))}
            </select>
          </div>

          <div className="col-span-1 sm:col-span-2 flex items-center gap-2 min-h-[46px] px-3.5 py-3 rounded-xl bg-[#060C18]/85 border border-white/[0.08]">
            <Users className="w-4 h-4 text-[#A7B5CC] shrink-0" />
            <select
              value={heroTravelers}
              onChange={(e) => setHeroTravelers(Number(e.target.value))}
              aria-label="Travelers"
              className="w-full bg-transparent text-sm font-medium text-[#FAF7F2] focus:outline-none cursor-pointer"
            >
              {[1, 2, 3, 4, 6].map((n) => (
                <option key={n} value={n} className="bg-[#0B1324] text-[#FAF7F2]">
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="col-span-2 sm:col-span-2 inline-flex items-center justify-center min-h-[46px] px-4 py-3 text-sm font-semibold text-[#060B16] bg-[#E5B45B] hover:bg-[#F3D189] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            Plan Trip
          </button>
        </form>
      </div>
    </section>
  );
};
