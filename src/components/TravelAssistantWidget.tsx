import React, { useState } from 'react';
import { MessageSquare, Send, X, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DESTINATIONS, formatCurrencyAmount } from '../data/destinations.ts';
import { getCountryNationwideSummary } from '../data/nationwideRegions.ts';
import { useTravel } from '../context/TravelContext.tsx';
import type { SavedTrip } from '../types/travel.ts';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

function buildLocalAssistantReply(query: string, activeTrip: SavedTrip | undefined, currency: string): string {
  const q = query.toLowerCase();

  const matchedCountry = DESTINATIONS.find(
    (d) =>
      q.includes(d.name.toLowerCase()) ||
      d.cities.some((c) => q.includes(c.name.toLowerCase().split(' ')[0])),
  );

  if (matchedCountry) {
    const nationwideSummary = getCountryNationwideSummary(matchedCountry);
    const low = formatCurrencyAmount(matchedCountry.budgetRangePerDayUsd[0], currency);
    const high = formatCurrencyAmount(matchedCountry.budgetRangePerDayUsd[1], currency);

    if (q.includes('visa') || q.includes('entry') || q.includes('passport')) {
      return `${matchedCountry.flag} ${matchedCountry.name} general visa note: ${matchedCountry.visaGuidance} Always verify current entry requirements directly with an official embassy before departure.`;
    }
    if (q.includes('safety') || q.includes('safe') || q.includes('tip')) {
      return `${matchedCountry.flag} Practical tips for ${matchedCountry.name}: ${matchedCountry.safetyTips.join(' ')} Also note local etiquette: ${matchedCountry.localEtiquette[0]}`;
    }
    if (q.includes('food') || q.includes('eat') || q.includes('restaurant')) {
      const sampleFood = matchedCountry.cities[0].restaurants
        .slice(0, 2)
        .map((r) => `${r.name} (${r.signatureDish})`)
        .join(' and ');
      return `For dining in ${matchedCountry.name}, travelers love trying ${sampleFood || 'local regional markets'}. Typical estimated daily trip spend ranges around ${low}–${high} per person depending on your style.`;
    }
    return `${matchedCountry.flag} All of ${matchedCountry.name} (${matchedCountry.continent}) — Nationwide coverage: ${nationwideSummary}. Best general window: ${matchedCountry.bestTimeToVisit}. Illustrative daily budget estimate: ${low}–${high}. Top interests: ${matchedCountry.popularInterests.slice(0, 4).join(', ')}.`;
  }

  if (activeTrip && (q.includes('my trip') || q.includes('itinerary') || q.includes('budget') || q.includes('packing'))) {
    if (q.includes('budget') || q.includes('cost') || q.includes('spend')) {
      const total = activeTrip.budgetCategories.reduce((s, c) => s + c.estimatedUsd, 0);
      return `Your current itinerary "${activeTrip.title}" has an illustrative total estimate of ${formatCurrencyAmount(total, currency)} across ${activeTrip.totalDays} days (${formatCurrencyAmount(Math.round(total / Math.max(1, activeTrip.totalTravelers)), currency)} per traveler). Use the Group Cost Splitter inside the Budget tab to test equal or adult/child splits.`;
    }
    if (q.includes('pack')) {
      const topPack = activeTrip.packingList.slice(0, 5).map((p) => p.label).join('; ');
      return `Key packing items for "${activeTrip.title}": ${topPack}. Check off items inside the Packing & Guide tab of your dashboard.`;
    }
    return `You are viewing "${activeTrip.title}" (${activeTrip.totalDays} days covering ${activeTrip.selectedCities.join(' → ')}). Try "Balance Day Timings" to space out activities automatically, store confirmation codes in the Booking Vault, or export a portable .json backup.`;
  }

  if (q.includes('compare') || q.includes('versus') || q.includes('vs')) {
    return 'Open the Compare Studio (/compare) or tap Compare on any destination card to weigh up to 3 countries side-by-side on daily budget, weather windows, interest overlap, and inter-city flight distance.';
  }

  if (q.includes('multi') || q.includes('route') || q.includes('asia') || q.includes('europe')) {
    return 'Popular multi-country routes you can load in one click from the Trip Planner include India → Thailand → Singapore → Malaysia (10 days), Italy → Switzerland (7 days), and Morocco → Kenya (7 days).';
  }

  if (q.includes('visa') || q.includes('weather') || q.includes('flight') || q.includes('live')) {
    return 'Meridian runs locally in your browser using curated destination knowledge and illustrative estimates. For time-sensitive details like visas, live weather forecasts, airline fares, and official travel advisories, always verify directly with airlines and official government portals.';
  }

  if (q.includes('pack') || q.includes('checklist')) {
    return 'Essential global packing checklist: passport (with 6+ months validity), travel insurance summary, universal power adapter, broken-in walking shoes, layered weather shell, and offline copies of reservations.';
  }

  if (q.includes('budget') || q.includes('cheap') || q.includes('save')) {
    return 'Smart ways to stretch a travel budget: travel in shoulder seasons (check our 12-Month Seasonal Calendar in Inspiration), combine regional rail passes with walkable neighborhoods, and test group splits in the Budget & Group Splitter tab.';
  }

  return 'I can help with destination overviews, best seasons to visit, side-by-side comparisons, multi-country route ideas, packing lists, or illustrative budgets. Try asking about Japan, Italy, Switzerland, Thailand, Kenya, or your current itinerary!';
}

const QUICK_PROMPTS = [
  'Best time to visit Japan?',
  'How do I compare destinations?',
  'Tell me about Italy food & budget',
  'Multi-country Asia route ideas',
];

export const TravelAssistantWidget: React.FC = () => {
  const { activeTripId, getTripById, profile } = useTravel();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! I am your Meridian local travel guide. Ask me about destinations, seasonal windows, comparing countries, packing tips, or illustrative budgets.',
    },
  ]);

  const activeTrip = activeTripId ? getTripById(activeTripId) : undefined;

  const sendQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const replyText = buildLocalAssistantReply(trimmed, activeTrip, profile.preferredCurrency);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: replyText,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 bg-white dark:bg-[#111A2E] rounded-2xl border border-[#E6E0D7] dark:border-[#24324E] shadow-2xl overflow-hidden flex flex-col max-h-[520px]"
          >
            <div className="px-4 py-3.5 bg-[#0E172A] text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Compass className="w-4 h-4 text-[#F59E0B]" />
                <div>
                  <p className="font-editorial text-sm font-semibold leading-none">
                    Meridian Travel Guide
                  </p>
                  <p className="text-[11px] text-slate-300 mt-1">
                    Local knowledge guide · Instant answers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white rounded-lg cursor-pointer"
                aria-label="Close travel assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F5] dark:bg-[#090F1D]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D]'
                        : 'bg-white dark:bg-[#111A2E] text-[#141C2F] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    className="px-2.5 py-1.5 text-[11px] font-medium text-[#0E172A] dark:text-[#F3EFE8] bg-white dark:bg-[#18233B] hover:bg-[#F5F1EA] dark:hover:bg-[#24324E] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white dark:bg-[#111A2E] border-t border-[#E6E0D7] dark:border-[#24324E] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a destination, route, or budget..."
                className="flex-1 px-3 py-2 text-xs bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] placeholder:text-slate-400 border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#2563EB] dark:bg-[#F59E0B] hover:bg-[#1D4ED8] dark:hover:bg-[#FBBF24] text-white dark:text-[#090F1D] disabled:opacity-40 transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#0E172A] dark:bg-[#18233B] hover:bg-[#192A52] dark:hover:bg-[#223254] border border-white/10 text-white text-sm font-semibold shadow-xl transition-transform active:scale-95 cursor-pointer"
        aria-label="Toggle Travel Guide Assistant"
      >
        <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
        <span className="hidden sm:inline">Travel Guide</span>
      </button>
    </div>
  );
};
