import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Shield, ArrowRight } from 'lucide-react';
import { DESTINATIONS, IMAGES } from '../data/destinations.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-12 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F59E0B]">
              About Meridian
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] tracking-tight text-balance">
              Calm, Thoughtful Travel Planning Without the Friction
            </h1>
            <p className="text-sm sm:text-base text-[#556077] dark:text-[#94A3B8] leading-relaxed">
              Meridian was designed around a straightforward belief: planning a multi-country journey across {DESTINATIONS.length} whole countries should feel as inspiring as taking it. Instead of burying travelers under dozens of browser tabs, spreadsheets, and mandatory sign-up walls, Meridian brings destination comparison, scenic train journeys, 2026 travel budget modeling, daily rhythm optimization, and group expense splitting together in one serene workspace.
            </p>
            <Link
              to="/wizard"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1C2F5A] dark:hover:bg-[#FBBF24] rounded-xl"
            >
              Start Planning Your Trip
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E6E0D7] dark:border-[#24324E] aspect-[4/3]">
            <ResilientImage src={IMAGES.swiss} alt="Swiss alpine valley overlooking emerald lakes" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01.',
              title: 'Privacy-First Local Persistence',
              body: 'Your itineraries, booking vault, packing lists, favorites, and travel notes remain in your own browser storage with portable JSON backups.',
            },
            {
              num: '02.',
              title: 'Realistic, Human Pacing',
              body: 'Every generated schedule balances landmark visits with neighborhood strolls, meal windows, and 1-click daily timing balance.',
            },
            {
              num: '03.',
              title: 'Transparent Estimates',
              body: 'We clearly label all budgets, entry fees, and sample currency rates as illustrative planning guides so you always know what to verify before booking.',
            },
          ].map((item) => (
            <div key={item.num} className="atelier-card rounded-2xl p-6 space-y-2">
              <p className="font-mono-num text-xs font-bold text-[#D97706] dark:text-[#F59E0B]">
                {item.num}
              </p>
              <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                {item.title}
              </h2>
              <p className="text-sm text-[#556077] dark:text-[#94A3B8] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { submitContactLocal } = useTravel();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Destination suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    submitContactLocal({
      name: name.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
    });
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-12 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#F59E0B]">
            Contact Meridian
          </p>
          <h1 className="font-editorial text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
            We’d Love to Hear From You
          </h1>
          <p className="text-sm text-[#556077] dark:text-[#94A3B8] leading-relaxed">
            Have a destination you want to see expanded in our local catalog, feedback on the itinerary builder, or a product question? Leave us a note here.
          </p>

          <div className="space-y-3 pt-2 text-sm text-[#556077] dark:text-[#94A3B8]">
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
              hello@meridian-planner.example
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />
              Global Editorial Studio · Remote Worldwide
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 atelier-card rounded-2xl p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
              <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                Message Recorded
              </h2>
              <p className="text-sm text-[#556077] dark:text-[#94A3B8] max-w-sm mx-auto">
                Thank you for reaching out. Your note has been validated and saved locally in your browser’s inquiry log.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl cursor-pointer"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1">
                  Topic
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option className="bg-white dark:bg-[#111A2E]">Destination suggestion</option>
                  <option className="bg-white dark:bg-[#111A2E]">Itinerary planner feedback</option>
                  <option className="bg-white dark:bg-[#111A2E]">Partnership inquiry</option>
                  <option className="bg-white dark:bg-[#111A2E]">General question</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#556077] dark:text-[#94A3B8] mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how we can make Meridian even more helpful for your next journey..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1C2F5C] dark:hover:bg-[#FBBF24] rounded-xl transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const PrivacyPage: React.FC = () => (
  <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-12 transition-colors">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 atelier-card rounded-2xl p-8 space-y-6">
      <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#60A5FA]">
        <Shield className="w-5 h-5" />
        <span className="text-xs font-semibold">Privacy Policy</span>
      </div>
      <h1 className="font-editorial text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
        Privacy Policy
      </h1>
      <p className="text-sm text-[#556077] dark:text-[#94A3B8] leading-relaxed">
        Meridian is engineered as a local-first travel planning web application. Your saved itineraries, booking vault references, favorite destinations, recently viewed history, packing checklists, and profile preferences are stored strictly inside your own web browser’s <code>localStorage</code>.
      </p>
      <div className="space-y-4 text-sm text-[#556077] dark:text-[#94A3B8] leading-relaxed">
        <div>
          <h2 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
            1. No External Account Tracking
          </h2>
          <p className="mt-1">
            Meridian does not require external sign-in, third-party analytics tracking, or remote database synchronization to use any trip planning feature.
          </p>
        </div>
        <div>
          <h2 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
            2. Control Over Your Local Data
          </h2>
          <p className="mt-1">
            You can view, export as JSON, duplicate, or permanently erase all locally stored itineraries and preferences at any time from your{' '}
            <Link to="/profile" className="text-[#2563EB] dark:text-[#60A5FA] underline">
              User Profile
            </Link>{' '}
            page or your browser settings.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-12 transition-colors">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 atelier-card rounded-2xl p-8 space-y-6">
      <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">Terms and Conditions</p>
      <h1 className="font-editorial text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
        Terms and Conditions
      </h1>
      <p className="text-sm text-[#556077] dark:text-[#94A3B8] leading-relaxed">
        By using Meridian, you acknowledge that all generated itineraries, attraction timings, accommodation ideas, dining picks, budget figures, and currency conversions are provided solely for inspirational and illustrative trip planning purposes.
      </p>
      <div className="space-y-4 text-sm text-[#556077] dark:text-[#94A3B8] leading-relaxed">
        <div>
          <h2 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
            1. 2026 Benchmark Estimates Only
          </h2>
          <p className="mt-1">
            Displayed 2026 daily cost ranges, flight benchmarks, nightly hotel tiers, scenic rail estimates, local dining prices, entry fees, and reference exchange rates are researched planning averages—not live airline quotes, confirmed hotel availability, or binding booking prices. Actual prices vary with booking lead time, currency fluctuations, and peak holiday demand.
          </p>
        </div>
        <div>
          <h2 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
            2. Independent Verification Required
          </h2>
          <p className="mt-1">
            Time-sensitive travel requirements—including passport validity, eVisas/ETAs, municipal tourist taxes, vaccinations, official government travel advisories, seasonal weather, and rail timetables—change regularly. Always confirm current rules directly with official embassies, carriers, and local tourism authorities before booking or departing.
          </p>
        </div>
        <div>
          <h2 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
            3. No Third-Party Booking Liability
          </h2>
          <p className="mt-1">
            Meridian is a private, browser-based trip planning workspace and does not sell tickets, process payments, or act as a travel agency or tour operator. Any bookings you arrange with third-party airlines, hotels, rail operators, or local guides are governed strictly by those providers’ terms.
          </p>
        </div>
      </div>
    </div>
  </div>
);
