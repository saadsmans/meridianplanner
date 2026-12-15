import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { Calculator, RefreshCw, Info, Users, SplitSquareVertical } from 'lucide-react';
import { SAMPLE_CURRENCY_RATES, formatCurrencyAmount } from '../data/destinations.ts';
import { getCountryCostProfile2026 } from '../data/countryCosts2026.ts';
import { useTravel } from '../context/TravelContext.tsx';
import type { BudgetCategoryItem, SavedTrip } from '../types/travel.ts';

interface BudgetCalculatorPanelProps {
  trip: SavedTrip;
  defaultCurrency?: string;
  onUpdateBudgetCategories: (nextCategories: BudgetCategoryItem[]) => void;
  onResetBudget?: () => void;
}

const CHART_COLORS = [
  '#0B1324',
  '#C6923A',
  '#2D5A7B',
  '#8C6239',
  '#3D7A74',
  '#5A6B8C',
  '#B8734B',
  '#7A6C8F',
];

const DARK_CHART_COLORS = [
  '#E5B45B',
  '#60A5FA',
  '#34D399',
  '#F59E0B',
  '#93C5FD',
  '#C084FC',
  '#FB923C',
  '#94A3B8',
];

export const BudgetCalculatorPanel: React.FC<BudgetCalculatorPanelProps> = ({
  trip,
  defaultCurrency = 'USD',
  onUpdateBudgetCategories,
  onResetBudget,
}) => {
  const { theme } = useTravel();
  const [currency, setCurrency] = useState<string>(defaultCurrency);

  // Interactive Group Expense Splitter state
  const [splitMode, setSplitMode] = useState<'equal' | 'weighted'>('equal');
  const [splitAdults, setSplitAdults] = useState<number>(Math.max(1, trip.config.adults || 1));
  const [splitChildren, setSplitChildren] = useState<number>(Math.max(0, trip.config.children || 0));
  const [childWeightPct, setChildWeightPct] = useState<number>(60);

  const isDark = theme === 'dark';
  const palette = isDark ? DARK_CHART_COLORS : CHART_COLORS;

  const totalUsd = useMemo(
    () => trip.budgetCategories.reduce((sum, item) => sum + Math.max(0, item.estimatedUsd), 0),
    [trip.budgetCategories],
  );

  const dailyAverageUsd = Math.round(totalUsd / Math.max(1, trip.totalDays));
  const perPersonUsd = Math.round(totalUsd / Math.max(1, trip.totalTravelers));

  // Group Splitter calculations
  const splitSummary = useMemo(() => {
    const totalPeople = Math.max(1, splitAdults + splitChildren);
    if (splitMode === 'equal' || splitChildren === 0) {
      const share = Math.round(totalUsd / totalPeople);
      return {
        totalPeople,
        adultShareUsd: share,
        childShareUsd: splitChildren > 0 ? share : 0,
        adultDailyUsd: Math.round(share / Math.max(1, trip.totalDays)),
        childDailyUsd: splitChildren > 0 ? Math.round(share / Math.max(1, trip.totalDays)) : 0,
      };
    }
    const childFactor = childWeightPct / 100;
    const weightedUnits = splitAdults + splitChildren * childFactor;
    const adultShareUsd = Math.round(totalUsd / Math.max(0.1, weightedUnits));
    const childShareUsd = Math.round(adultShareUsd * childFactor);
    return {
      totalPeople,
      adultShareUsd,
      childShareUsd,
      adultDailyUsd: Math.round(adultShareUsd / Math.max(1, trip.totalDays)),
      childDailyUsd: Math.round(childShareUsd / Math.max(1, trip.totalDays)),
    };
  }, [splitAdults, splitChildren, splitMode, childWeightPct, totalUsd, trip.totalDays]);

  const rate = SAMPLE_CURRENCY_RATES[currency]?.rateFromUsd ?? 1;
  const symbol = SAMPLE_CURRENCY_RATES[currency]?.symbol ?? '$';

  const pieData = useMemo(
    () =>
      trip.budgetCategories.map((c) => ({
        name: c.category,
        value: Math.round(c.estimatedUsd * rate),
      })),
    [trip.budgetCategories, rate],
  );

  // Dynamically scale country breakdown proportionally to any user edits on totalUsd
  const countryData = useMemo(() => {
    const baseCountryTotal = trip.countryBudgets.reduce((s, c) => s + c.estimatedUsd, 0) || 1;
    return trip.countryBudgets.map((c) => ({
      name: `${c.flag} ${c.countryName}`,
      days: c.days,
      amount: Math.round((c.estimatedUsd / baseCountryTotal) * totalUsd * rate),
    }));
  }, [trip.countryBudgets, totalUsd, rate]);

  const handleAmountChange = (category: BudgetCategoryItem['category'], rawValue: string) => {
    const parsed = Number(rawValue);
    const safeVal = Number.isFinite(parsed) && parsed >= 0 ? Math.round(parsed) : 0;
    const next = trip.budgetCategories.map((item) =>
      item.category === category ? { ...item, estimatedUsd: safeVal } : item,
    );
    onUpdateBudgetCategories(next);
  };

  const tooltipStyle = {
    borderRadius: '12px',
    border: isDark ? '1px solid #24324E' : '1px solid #E6E0D7',
    backgroundColor: isDark ? '#111A2E' : '#FFFFFF',
    color: isDark ? '#F3EFE8' : '#0E172A',
    fontSize: '12px',
  };

  return (
    <div className="space-y-6">
      {/* Header + Currency Switcher */}
      <div className="atelier-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EAE4DB] dark:border-[#1E2C45]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA]" />
              2026 Smart Trip Budget &amp; Group Splitter
            </h2>
            <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-1">
              Calibrated to 2026 airfares, hotel rates, dining &amp; park/tourist taxes. Adjust any category to recalculate live.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] flex items-center gap-2">
              <span>Display currency</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="px-3 py-2 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {Object.entries(SAMPLE_CURRENCY_RATES).map(([code, info]) => (
                  <option key={code} value={code} className="bg-white dark:bg-[#111A2E]">
                    {code} — {info.name}
                  </option>
                ))}
              </select>
            </label>

            {onResetBudget && (
              <button
                type="button"
                onClick={onResetBudget}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#556077] dark:text-[#94A3B8] hover:text-[#0E172A] dark:hover:text-white border border-[#E6E0D7] dark:border-[#24324E] rounded-lg hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset Estimates
              </button>
            )}
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-b border-[#EAE4DB] dark:border-[#1E2C45]">
          <div>
            <p className="text-xs text-[#556077] dark:text-[#94A3B8]">Estimated Total Budget</p>
            <p className="font-editorial text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1 font-mono-num">
              {formatCurrencyAmount(totalUsd, currency)}
            </p>
            <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1">
              {trip.totalDays} days · {trip.totalTravelers} traveler{trip.totalTravelers !== 1 ? 's' : ''}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE]">Estimated Daily Average</p>
            <p className="font-editorial text-3xl font-semibold text-[#B8832E] dark:text-[#E5B45B] mt-1 font-mono-num">
              {formatCurrencyAmount(dailyAverageUsd, currency)}
            </p>
            <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE] mt-1">
              Combined group spend per day
            </p>
          </div>

          <div>
            <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE]">Estimated Per-Person Share</p>
            <p className="font-editorial text-3xl font-semibold text-[#0B1324] dark:text-[#F5F0E6] mt-1 font-mono-num">
              {formatCurrencyAmount(perPersonUsd, currency)}
            </p>
            <p className="text-xs text-[#5A6275] dark:text-[#9BA7BE] mt-1">
              {formatCurrencyAmount(Math.round(perPersonUsd / Math.max(1, trip.totalDays)), currency)} / person / day · 2026 benchmarks
            </p>
          </div>
        </div>

        {/* 2026 Country Tax, Permit & Entry Fee Reference */}
        {trip.countryBudgets.length > 0 && (
          <div className="pt-4 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6923A] dark:text-[#E5B45B]">
              2026 Country Taxes, Permits &amp; Real-World Cost Notes
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {trip.countryBudgets.map((cb) => {
                const profile2026 = getCountryCostProfile2026(cb.countryCode);
                return (
                  <div
                    key={cb.countryCode}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F5EFE6] dark:bg-[#141F35] border border-[#E6DFD3] dark:border-[#233250] text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed"
                  >
                    <span className="font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      {cb.flag} {cb.countryName}:{' '}
                    </span>
                    {profile2026.taxAndVisaNote2026}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 2026 Benchmark Planning Note */}
        <div className="mt-4 flex items-start gap-2.5 text-xs text-[#556077] dark:text-[#94A3B8] bg-[#F5F1EA] dark:bg-[#18233B] rounded-xl p-3.5 border border-[#E6E0D7] dark:border-[#24324E]">
          <Info className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#0E172A] dark:text-[#F3EFE8]">2026 real-world planning benchmarks:</strong>{' '}
            All estimates reflect 2026 average airfares, hospitality tiers, dining, park/museum fees, and exchange rates ({currency} at{' '}
            <span className="font-mono-num">1 USD ≈ {rate} {currency}</span>). Seasonal surges and exact booking dates can shift live prices.
          </p>
        </div>
      </div>

      {/* Group Expense Splitter Studio */}
      <div className="atelier-card rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#EAE4DB] dark:border-[#1E2C45]">
          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2">
              <SplitSquareVertical className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" />
              Group Cost Splitter & Per-Traveler Breakdown
            </h3>
            <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1">
              Simulate equal or adult/child-weighted shares for couples, friends, or family groups.
            </p>
          </div>

          <div className="inline-flex rounded-xl p-1 bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E]">
            <button
              type="button"
              onClick={() => setSplitMode('equal')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                splitMode === 'equal'
                  ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D]'
                  : 'text-[#556077] dark:text-[#94A3B8]'
              }`}
            >
              Equal Split
            </button>
            <button
              type="button"
              onClick={() => setSplitMode('weighted')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                splitMode === 'weighted'
                  ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D]'
                  : 'text-[#556077] dark:text-[#94A3B8]'
              }`}
            >
              Adult / Child Weighted
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 items-center">
          {/* Controls */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] flex items-center gap-1.5 mb-1.5">
                <Users className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                Adults
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={splitAdults}
                onChange={(e) => setSplitAdults(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3 py-2 text-sm font-mono-num font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] mb-1.5 block">
                Children
              </span>
              <input
                type="number"
                min={0}
                max={12}
                value={splitChildren}
                onChange={(e) => setSplitChildren(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm font-mono-num font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] mb-1.5 block">
                Child Share ({childWeightPct}%)
              </span>
              <input
                type="range"
                min={25}
                max={100}
                step={5}
                disabled={splitMode === 'equal' || splitChildren === 0}
                value={childWeightPct}
                onChange={(e) => setChildWeightPct(Number(e.target.value))}
                className="w-full mt-2 accent-[#D97706] disabled:opacity-40 cursor-pointer"
              />
            </label>
          </div>

          {/* Live Share Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E]">
              <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                {splitMode === 'equal' || splitChildren === 0
                  ? `Each Traveler (${splitSummary.totalPeople} total)`
                  : `Per Adult (${splitAdults} adult${splitAdults > 1 ? 's' : ''})`}
              </p>
              <p className="font-editorial text-2xl font-semibold font-mono-num text-[#0E172A] dark:text-[#F3EFE8] mt-1">
                {formatCurrencyAmount(splitSummary.adultShareUsd, currency)}
              </p>
              <p className="text-[11px] text-[#556077] dark:text-slate-400 font-mono-num mt-0.5">
                {formatCurrencyAmount(splitSummary.adultDailyUsd, currency)} / day
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E]">
              <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                {splitChildren > 0
                  ? `Per Child (${splitChildren} child${splitChildren > 1 ? 'ren' : ''})`
                  : 'Group Settlement Check'}
              </p>
              {splitChildren > 0 ? (
                <>
                  <p className="font-editorial text-2xl font-semibold font-mono-num text-[#D97706] dark:text-[#F59E0B] mt-1">
                    {formatCurrencyAmount(splitSummary.childShareUsd, currency)}
                  </p>
                  <p className="text-[11px] text-[#556077] dark:text-slate-400 font-mono-num mt-0.5">
                    {formatCurrencyAmount(splitSummary.childDailyUsd, currency)} / day
                  </p>
                </>
              ) : (
                <>
                  <p className="font-editorial text-2xl font-semibold font-mono-num text-[#2563EB] dark:text-[#60A5FA] mt-1">
                    {formatCurrencyAmount(totalUsd, currency)}
                  </p>
                  <p className="text-[11px] text-[#556077] dark:text-slate-400 mt-0.5">
                    Add children to test weighted shares
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Editable 8-Category Breakdown + Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Editable Category Table */}
        <div className="lg:col-span-7 atelier-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
              Category-Wise Expenses (Editable)
            </h3>
            <span className="text-xs text-[#556077] dark:text-[#94A3B8]">
              Edit USD amounts · Auto-saves locally
            </span>
          </div>

          <div className="divide-y divide-[#EAE4DB] dark:divide-[#1E2C45]">
            {trip.budgetCategories.map((item, idx) => {
              const pct = totalUsd > 0 ? Math.round((item.estimatedUsd / totalUsd) * 100) : 0;
              return (
                <div
                  key={item.category}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: palette[idx % palette.length] }}
                      />
                      <span className="font-medium text-sm text-[#0E172A] dark:text-[#F3EFE8]">
                        {item.category}
                      </span>
                      <span className="text-xs text-[#556077] dark:text-slate-400 font-mono-num">
                        {pct}%
                      </span>
                    </div>
                    <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-0.5 pl-5 truncate">
                      {item.notes}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pl-5 sm:pl-0">
                    <div className="flex items-center bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg px-2.5 py-1.5 focus-within:ring-2 focus-within:ring-[#2563EB]">
                      <span className="text-xs text-[#556077] dark:text-slate-400 mr-1">$</span>
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={item.estimatedUsd}
                        onChange={(e) => handleAmountChange(item.category, e.target.value)}
                        aria-label={`Estimated USD for ${item.category}`}
                        className="w-24 bg-transparent text-right text-sm font-semibold font-mono-num text-[#0E172A] dark:text-[#F3EFE8] focus:outline-none"
                      />
                    </div>
                    {currency !== 'USD' && (
                      <span className="text-xs text-[#556077] dark:text-[#94A3B8] font-mono-num w-24 text-right">
                        {formatCurrencyAmount(item.estimatedUsd, currency)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual Charts */}
        <div className="lg:col-span-5 space-y-6">
          <div className="atelier-card rounded-2xl p-6">
            <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1">
              Expense Share by Category
            </h3>
            <p className="text-xs text-[#556077] dark:text-[#94A3B8] mb-4">
              Estimated distribution in {currency}
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={92}
                    paddingAngle={2}
                  >
                    {pieData.map((entry, idx) => (
                      <Cell key={entry.name} fill={palette[idx % palette.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: unknown) => [`${symbol}${Number(value).toLocaleString()}`, 'Estimate']}
                    contentStyle={tooltipStyle}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="atelier-card rounded-2xl p-6">
            <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1">
              Country-Wise Estimated Expenses
            </h3>
            <p className="text-xs text-[#556077] dark:text-[#94A3B8] mb-4">
              Proportional estimate across route stops
            </p>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={countryData} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1E2C45' : '#EAE4DB'} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#556077' }} />
                  <YAxis tick={{ fontSize: 11, fill: isDark ? '#94A3B8' : '#556077' }} />
                  <Tooltip
                    formatter={(value: unknown) => [`${symbol}${Number(value).toLocaleString()}`, 'Est. Spend']}
                    contentStyle={tooltipStyle}
                  />
                  <Bar dataKey="amount" fill={isDark ? '#E5B45B' : '#C6923A'} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
