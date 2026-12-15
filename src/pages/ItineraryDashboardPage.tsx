import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  Bed,
  Briefcase,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Clock,
  Copy,
  Download,
  Edit3,
  FileDown,
  FileText,
  Gauge,
  Info,
  MapPin,
  Plus,
  Printer,
  RefreshCw,
  Save,
  ShieldCheck,
  Sparkles,
  Square,
  Train,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import { formatCurrencyAmount, getDestinationByCode } from '../data/destinations.ts';
import {
  getScenicTrainsForCountry,
  getSignatureActivitiesForCountry,
} from '../data/countryRailsAndActivities.ts';
import { generateLocalItinerary } from '../lib/itineraryEngine.ts';
import { exportTripToPdf } from '../lib/pdfExporter.ts';
import { useTravel } from '../context/TravelContext.tsx';
import { BudgetCalculatorPanel } from '../components/BudgetCalculatorPanel.tsx';
import { ConfirmDialog } from '../components/ConfirmDialog.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import type {
  ActivityItem,
  BookingVaultItem,
  BudgetCategoryItem,
  CountrySignatureActivity,
  ScenicTrainJourney,
} from '../types/travel.ts';

type DashboardTab = 'itinerary' | 'budget' | 'stays' | 'vault' | 'guide';

const VAULT_TYPES: BookingVaultItem['type'][] = [
  'Flight',
  'Stay',
  'Rail / Transit',
  'Experience',
  'Document',
];

export const ItineraryDashboardPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    getTripById,
    updateTrip,
    duplicateTrip,
    deleteTrip,
    regenerateSingleDay,
    regenerateWholeTrip,
    balanceDayTimings,
    setActiveTripId,
    profile,
  } = useTravel();

  const trip = id ? getTripById(id) : undefined;

  const [tab, setTab] = useState<DashboardTab>('itinerary');
  const [selectedDayNum, setSelectedDayNum] = useState<number>(1);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState('');
  const [editingActivityId, setEditingActivityId] = useState<string | null>(null);
  const [actDraft, setActDraft] = useState<Partial<ActivityItem>>({});
  const [addingActivity, setAddingActivity] = useState(false);
  const [newAct, setNewAct] = useState<{
    timeSlot: 'morning' | 'afternoon' | 'evening';
    placeName: string;
    location: string;
    arrivalTime: string;
    durationMinutes: number;
    entryFeeEstimateUsd: number;
    transportExpenseEstimateUsd: number;
    transportMode: string;
    description: string;
    whyVisit: string;
  }>({
    timeSlot: 'afternoon',
    placeName: '',
    location: '',
    arrivalTime: '15:00',
    durationMinutes: 90,
    entryFeeEstimateUsd: 15,
    transportExpenseEstimateUsd: 8,
    transportMode: 'Walking',
    description: '',
    whyVisit: '',
  });
  const [newPackItem, setNewPackItem] = useState('');
  const [vaultDraft, setVaultDraft] = useState<{
    type: BookingVaultItem['type'];
    title: string;
    referenceCode: string;
    dateNote: string;
  }>({
    type: 'Flight',
    title: '',
    referenceCode: '',
    dateNote: '',
  });
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmRegenAllOpen, setConfirmRegenAllOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setActiveTripId(trip?.id ?? null);
    return () => setActiveTripId(null);
  }, [trip?.id, setActiveTripId]);

  useEffect(() => {
    if (trip && !trip.days.some((d) => d.dayNumber === selectedDayNum)) {
      setSelectedDayNum(trip.days[0]?.dayNumber ?? 1);
    }
  }, [trip, selectedDayNum]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  if (!trip) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] py-24 px-4 text-center">
        <h1 className="font-editorial text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
          Itinerary Not Found
        </h1>
        <p className="text-sm text-[#556077] dark:text-[#94A3B8] mt-2">
          We couldn’t locate that itinerary in your saved local trips.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            to="/saved"
            className="px-5 py-2.5 text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-white dark:bg-[#111A2E] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl"
          >
            Saved Trips
          </Link>
          <Link
            to="/wizard"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl"
          >
            Plan a New Trip
          </Link>
        </div>
      </div>
    );
  }

  const activeDay = trip.days.find((d) => d.dayNumber === selectedDayNum) || trip.days[0];
  const totalBudgetUsd = trip.budgetCategories.reduce((s, c) => s + c.estimatedUsd, 0);
  const bookingVault = trip.bookingVault || [];

  const activeDayCountry = activeDay ? getDestinationByCode(activeDay.countryCode) : undefined;
  const activeDayScenicTrains = activeDayCountry ? getScenicTrainsForCountry(activeDayCountry) : [];
  const activeDaySignatureActivities = activeDayCountry
    ? getSignatureActivitiesForCountry(activeDayCountry)
    : [];

  // Daily pacing metrics
  const activeDayMinutes = activeDay
    ? activeDay.activities.reduce((sum, a) => sum + (a.durationMinutes || 0), 0)
    : 0;
  const activeDayHours = Math.round((activeDayMinutes / 60) * 10) / 10;
  const pacingStatus =
    activeDayHours <= 4.5
      ? { label: 'Relaxed Rhythm', tone: 'text-emerald-700 dark:text-emerald-400', bar: 'bg-emerald-500', pct: Math.min(100, Math.round((activeDayHours / 9) * 100)) }
      : activeDayHours <= 7.2
        ? { label: 'Balanced Rhythm', tone: 'text-[#2563EB] dark:text-[#60A5FA]', bar: 'bg-[#2563EB] dark:bg-[#60A5FA]', pct: Math.min(100, Math.round((activeDayHours / 9) * 100)) }
        : { label: 'Packed Schedule', tone: 'text-[#D97706] dark:text-[#F59E0B]', bar: 'bg-[#F59E0B]', pct: Math.min(100, Math.round((activeDayHours / 9) * 100)) };

  const handleExportJson = () => {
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
    showToast('Exported portable itinerary (.json)');
  };

  const handleExportPdf = () => {
    exportTripToPdf(trip, profile.preferredCurrency);
    showToast('Downloaded luxury PDF travel dossier');
  };

  const handleSaveTitle = () => {
    if (titleDraft.trim()) {
      updateTrip({ ...trip, title: titleDraft.trim() });
      showToast('Trip title updated');
    }
    setEditingTitle(false);
  };

  const handleStartDateChange = (newStartIso: string) => {
    if (!newStartIso) return;
    const base = new Date(`${newStartIso}T12:00:00`);
    if (Number.isNaN(base.getTime())) return;
    const nextDays = trip.days.map((d, idx) => {
      const dt = new Date(base);
      dt.setDate(dt.getDate() + idx);
      return {
        ...d,
        date: dt.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };
    });
    const endDt = new Date(base);
    endDt.setDate(endDt.getDate() + Math.max(0, trip.days.length - 1));
    updateTrip({
      ...trip,
      config: {
        ...trip.config,
        startDate: newStartIso,
        endDate: endDt.toISOString().slice(0, 10),
        flexibleDates: false,
      },
      days: nextDays,
    });
    showToast('Trip dates updated across all days');
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAct.placeName.trim() || !activeDay) return;
    const item: ActivityItem = {
      id: `act-${Date.now().toString(36)}`,
      timeSlot: newAct.timeSlot,
      placeName: newAct.placeName.trim(),
      location: newAct.location.trim() || activeDay.city,
      arrivalTime: newAct.arrivalTime || '15:00',
      durationMinutes: Number(newAct.durationMinutes) || 90,
      entryFeeEstimateUsd: Number(newAct.entryFeeEstimateUsd) || 0,
      transportExpenseEstimateUsd: Number(newAct.transportExpenseEstimateUsd) || 0,
      transportMode: newAct.transportMode || 'Walking',
      description: newAct.description.trim() || `Custom stop added to Day ${activeDay.dayNumber}.`,
      whyVisit: newAct.whyVisit.trim() || 'Personalized traveler highlight.',
      category: 'Custom',
    };
    const nextDays = trip.days.map((d) =>
      d.id === activeDay.id ? { ...d, activities: [...d.activities, item] } : d,
    );
    updateTrip({ ...trip, days: nextDays });
    setAddingActivity(false);
    setNewAct({
      timeSlot: 'afternoon',
      placeName: '',
      location: '',
      arrivalTime: '15:00',
      durationMinutes: 90,
      entryFeeEstimateUsd: 15,
      transportExpenseEstimateUsd: 8,
      transportMode: 'Walking',
      description: '',
      whyVisit: '',
    });
    showToast('Activity added to itinerary');
  };

  const handleQuickAddScenicRail = (rail: ScenicTrainJourney) => {
    if (!activeDay) return;
    const item: ActivityItem = {
      id: `rail-${Date.now().toString(36)}`,
      timeSlot: 'morning',
      placeName: `Scenic Rail: ${rail.name}`,
      location: rail.route,
      arrivalTime: '09:30',
      durationMinutes: 150,
      entryFeeEstimateUsd: rail.estimatedTicketUsd2026,
      transportExpenseEstimateUsd: 0,
      transportMode: rail.journeyType,
      description: `${rail.scenicHighlight} Route: ${rail.route} (${rail.duration}).`,
      whyVisit: `Iconic panoramic corridor across ${rail.countryName}. Best window: ${rail.bestWindow}.`,
      category: 'Scenic Rail',
      isScenicRail: true,
      railRoute: rail.route,
    };
    const nextDays = trip.days.map((d) =>
      d.id === activeDay.id ? { ...d, activities: [item, ...d.activities] } : d,
    );
    updateTrip({ ...trip, days: nextDays });
    showToast(`Added ${rail.name} to Day ${activeDay.dayNumber}`);
  };

  const handleQuickAddSignatureActivity = (sig: CountrySignatureActivity) => {
    if (!activeDay) return;
    const item: ActivityItem = {
      id: `sig-${Date.now().toString(36)}`,
      timeSlot: 'afternoon',
      placeName: sig.title,
      location: `${activeDay.city}, ${sig.countryName}`,
      arrivalTime: '14:30',
      durationMinutes: 150,
      entryFeeEstimateUsd: sig.estimatedCostUsd2026,
      transportExpenseEstimateUsd: 10,
      transportMode: 'Local transfer',
      description: sig.highlight,
      whyVisit: `Signature ${sig.category.toLowerCase()} experience in ${sig.countryName} (${sig.duration}).`,
      category: sig.category,
    };
    const nextDays = trip.days.map((d) =>
      d.id === activeDay.id ? { ...d, activities: [...d.activities, item] } : d,
    );
    updateTrip({ ...trip, days: nextDays });
    showToast(`Added "${sig.title}" to Day ${activeDay.dayNumber}`);
  };

  const handleSaveActivityEdit = (dayId: string, actId: string) => {
    const nextDays = trip.days.map((d) => {
      if (d.id !== dayId) return d;
      return {
        ...d,
        activities: d.activities.map((a) =>
          a.id === actId
            ? {
                ...a,
                placeName: actDraft.placeName?.trim() || a.placeName,
                arrivalTime: actDraft.arrivalTime || a.arrivalTime,
                durationMinutes: Number(actDraft.durationMinutes ?? a.durationMinutes),
                entryFeeEstimateUsd: Number(actDraft.entryFeeEstimateUsd ?? a.entryFeeEstimateUsd),
                description: actDraft.description ?? a.description,
                timeSlot: (actDraft.timeSlot as ActivityItem['timeSlot']) || a.timeSlot,
              }
            : a,
        ),
      };
    });
    updateTrip({ ...trip, days: nextDays });
    setEditingActivityId(null);
    showToast('Activity changes saved');
  };

  const handleRemoveActivity = (dayId: string, actId: string) => {
    const nextDays = trip.days.map((d) =>
      d.id === dayId ? { ...d, activities: d.activities.filter((a) => a.id !== actId) } : d,
    );
    updateTrip({ ...trip, days: nextDays });
    showToast('Activity removed');
  };

  const handleReorderActivity = (dayId: string, index: number, direction: 'up' | 'down') => {
    const nextDays = trip.days.map((d) => {
      if (d.id !== dayId) return d;
      const target = direction === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= d.activities.length) return d;
      const copy = [...d.activities];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return { ...d, activities: copy };
    });
    updateTrip({ ...trip, days: nextDays });
  };

  const handleUpdateBudget = (nextCategories: BudgetCategoryItem[]) => {
    updateTrip({ ...trip, budgetCategories: nextCategories });
  };

  const handleResetBudget = () => {
    const fresh = generateLocalItinerary(trip.config);
    updateTrip({ ...trip, budgetCategories: fresh.budgetCategories });
    showToast('Budget estimates reset to defaults');
  };

  const handleTogglePacking = (packId: string) => {
    updateTrip({
      ...trip,
      packingList: trip.packingList.map((p) => (p.id === packId ? { ...p, packed: !p.packed } : p)),
    });
  };

  const handleAddPacking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPackItem.trim()) return;
    updateTrip({
      ...trip,
      packingList: [
        ...trip.packingList,
        {
          id: `pack-${Date.now().toString(36)}`,
          category: 'Clothing',
          label: newPackItem.trim(),
          packed: false,
        },
      ],
    });
    setNewPackItem('');
  };

  const handleAddVaultItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vaultDraft.title.trim()) return;
    const item: BookingVaultItem = {
      id: `vault-${Date.now().toString(36)}`,
      type: vaultDraft.type,
      title: vaultDraft.title.trim(),
      referenceCode: vaultDraft.referenceCode.trim() || 'PENDING',
      dateNote: vaultDraft.dateNote.trim() || trip.config.startDate,
      confirmed: false,
    };
    updateTrip({
      ...trip,
      bookingVault: [item, ...bookingVault],
    });
    setVaultDraft({ type: 'Flight', title: '', referenceCode: '', dateNote: '' });
    showToast('Added booking reference to local vault');
  };

  const handleToggleVaultConfirmed = (itemId: string) => {
    updateTrip({
      ...trip,
      bookingVault: bookingVault.map((v) =>
        v.id === itemId ? { ...v, confirmed: !v.confirmed } : v,
      ),
    });
  };

  const handleRemoveVaultItem = (itemId: string) => {
    updateTrip({
      ...trip,
      bookingVault: bookingVault.filter((v) => v.id !== itemId),
    });
    showToast('Removed booking vault entry');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#090F1D] pb-20 transition-colors">
      {/* Subtle Save Toast */}
      {toast && (
        <div className="fixed top-20 right-5 z-50 px-4 py-2.5 rounded-xl bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D] text-xs font-semibold shadow-xl no-print">
          {toast}
        </div>
      )}

      {/* Top Trip Workspace Header */}
      <div className="bg-white dark:bg-[#0D1526] border-b border-[#E6E0D7] dark:border-[#1E2C45]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5 min-w-0">
              <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                Interactive Trip Atelier · {trip.selectedCountries.join(' → ')} ·{' '}
                <span className="font-mono-num">{trip.totalDays} days</span> · {trip.travelerSummary}
              </p>

              {editingTitle ? (
                <div className="flex items-center gap-2 max-w-xl">
                  <input
                    type="text"
                    value={titleDraft}
                    onChange={(e) => setTitleDraft(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-lg font-editorial font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] border border-[#2563EB] rounded-lg focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleSaveTitle}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-lg cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" /> Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTitle(false)}
                    className="p-2 text-[#556077] hover:text-[#0E172A] dark:hover:text-white cursor-pointer"
                    aria-label="Cancel title edit"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] truncate">
                    {trip.title}
                  </h1>
                  <button
                    type="button"
                    onClick={() => {
                      setTitleDraft(trip.title);
                      setEditingTitle(true);
                    }}
                    className="p-1.5 text-slate-400 hover:text-[#0E172A] dark:hover:text-white rounded-lg no-print cursor-pointer"
                    aria-label="Edit trip title"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Quick Date Adjuster */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#556077] dark:text-[#94A3B8] no-print">
                <label className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                  <span>Start date:</span>
                  <input
                    type="date"
                    value={trip.config.startDate}
                    onChange={(e) => handleStartDateChange(e.target.value)}
                    className="px-2 py-1 bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-md text-xs font-medium text-[#0E172A] dark:text-[#F3EFE8]"
                  />
                </label>
                <span className="font-mono-num">
                  Est. total:{' '}
                  <strong className="text-[#0E172A] dark:text-[#F3EFE8]">
                    {formatCurrencyAmount(totalBudgetUsd, profile.preferredCurrency)}
                  </strong>
                </span>
              </div>
            </div>

            {/* Action Toolbar */}
            <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
              <Link
                to={`/results/${trip.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] hover:bg-[#EAE4DB] dark:hover:bg-[#24324E] rounded-xl transition-colors whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                Summary
              </Link>
              <button
                type="button"
                onClick={handleExportPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F5F0E6] dark:text-[#070C18] bg-[#0B1324] dark:bg-[#E5B45B] hover:bg-[#192847] dark:hover:bg-[#F3C978] rounded-xl transition-colors whitespace-nowrap cursor-pointer shadow-sm"
              >
                <FileDown className="w-3.5 h-3.5 text-[#E5B45B] dark:text-[#070C18]" />
                PDF Dossier
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-white dark:bg-[#111A2E] hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#C6923A] dark:text-[#E5B45B]" />
                JSON
              </button>
              <button
                type="button"
                onClick={() => setConfirmRegenAllOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-white dark:bg-[#111A2E] hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Regenerate
              </button>
              <button
                type="button"
                onClick={() => {
                  const copy = duplicateTrip(trip.id);
                  if (copy) {
                    showToast('Trip duplicated locally');
                    navigate(`/itinerary/${copy.id}`);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-white dark:bg-[#111A2E] hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                Duplicate
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1B2E5A] dark:hover:bg-[#FBBF24] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Dossier
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(true)}
                className="inline-flex items-center justify-center p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 border border-[#E6E0D7] dark:border-[#24324E] rounded-xl transition-colors cursor-pointer"
                aria-label="Delete trip"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Segmented Workspace Tabs */}
          <div className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-1 no-print">
            {(
              [
                { id: 'itinerary', label: 'Day-by-Day Itinerary' },
                { id: 'budget', label: 'Budget & Group Splitter' },
                { id: 'stays', label: 'Stays & Dining' },
                { id: 'vault', label: `Booking Vault (${bookingVault.length})` },
                { id: 'guide', label: 'Packing, Notes & Safety' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D]'
                    : 'bg-[#F5F1EA] dark:bg-[#18233B] text-[#556077] dark:text-[#94A3B8] hover:text-[#0E172A] dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Workspace Viewport */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* ==================== TAB 1: DAY-BY-DAY ITINERARY ==================== */}
        {tab === 'itinerary' && activeDay && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Day Navigation Rail */}
            <aside className="lg:col-span-3 space-y-2 no-print">
              <p className="text-xs font-semibold text-[#556077] dark:text-[#94A3B8] px-1 mb-2">
                Select Day ({trip.days.length})
              </p>
              <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                {trip.days.map((d) => {
                  const active = d.dayNumber === activeDay.dayNumber;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setSelectedDayNum(d.dayNumber);
                        setEditingActivityId(null);
                        setAddingActivity(false);
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all shrink-0 lg:shrink w-52 lg:w-full cursor-pointer ${
                        active
                          ? 'bg-[#0E172A] dark:bg-[#F59E0B] text-white dark:text-[#090F1D] border-[#0E172A] dark:border-[#F59E0B] shadow-sm'
                          : 'bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border-[#E6E0D7] dark:border-[#24324E] hover:border-[#2563EB] dark:hover:border-[#60A5FA]'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-mono-num font-semibold ${
                          active
                            ? 'text-[#F59E0B] dark:text-[#090F1D]'
                            : 'text-[#2563EB] dark:text-[#60A5FA]'
                        }`}
                      >
                        Day {d.dayNumber} · {d.flag} {d.city}
                      </p>
                      <p className="font-editorial text-sm font-semibold mt-1 line-clamp-1">
                        {d.theme}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          active
                            ? 'text-slate-300 dark:text-[#090F1D]/80'
                            : 'text-[#556077] dark:text-[#94A3B8]'
                        }`}
                      >
                        {d.activities.length} activities · ~
                        {formatCurrencyAmount(d.estimatedDailyExpenseUsd, profile.preferredCurrency)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Active Day Editor + Pacing Optimizer + Route Preview */}
            <div className="lg:col-span-9 space-y-6">
              {/* Day Cover & Controls */}
              <div className="atelier-card rounded-2xl overflow-hidden">
                <div className="relative h-48 sm:h-56 bg-[#0E172A]">
                  <ResilientImage
                    src={activeDay.heroImage}
                    alt={activeDay.city}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D]/92 via-[#090F1D]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                    <div>
                      <p className="text-xs font-mono-num text-[#F59E0B] font-semibold">
                        Day {activeDay.dayNumber} · {activeDay.date} · {activeDay.flag} {activeDay.city}, {activeDay.country}
                      </p>
                      <h2 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
                        {activeDay.theme}
                      </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 no-print">
                      <button
                        type="button"
                        onClick={() => {
                          regenerateSingleDay(trip.id, activeDay.dayNumber);
                          showToast(`Regenerated Day ${activeDay.dayNumber} suggestions`);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 rounded-xl cursor-pointer whitespace-nowrap"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Regenerate Day
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddingActivity(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0E172A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-xl cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add Activity
                      </button>
                    </div>
                  </div>
                </div>

                {/* Daily Pacing Load Meter & 1-Click Auto-Balance Bar */}
                <div className="px-6 py-4 bg-[#F5F1EA] dark:bg-[#18233B] border-b border-[#EAE4DB] dark:border-[#24324E] flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                        <Gauge className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                        Daily Pacing Meter
                      </span>
                      <span className={`font-semibold font-mono-num ${pacingStatus.tone}`}>
                        {pacingStatus.label} · {activeDayHours}h scheduled
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E6E0D7] dark:bg-[#0D1526] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${pacingStatus.bar}`}
                        style={{ width: `${Math.max(8, pacingStatus.pct)}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      balanceDayTimings(trip.id, activeDay.dayNumber);
                      showToast(`Balanced Day ${activeDay.dayNumber} start times with lunch & transit buffers`);
                    }}
                    disabled={activeDay.activities.length === 0}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#60A5FA] dark:text-[#090F1D] hover:bg-[#1D305E] dark:hover:bg-[#93C5FD] disabled:opacity-40 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] dark:text-[#090F1D]" />
                    Balance Day Timings
                  </button>
                </div>

                {/* Add Activity Form */}
                {addingActivity && (
                  <form
                    onSubmit={handleAddActivity}
                    className="p-6 bg-[#FAF8F5] dark:bg-[#0D1526] border-b border-[#E6E0D7] dark:border-[#24324E] space-y-4 no-print"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                        Add New Activity to Day {activeDay.dayNumber}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setAddingActivity(false)}
                        className="text-slate-400 hover:text-[#0E172A] dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        value={newAct.placeName}
                        onChange={(e) => setNewAct((p) => ({ ...p, placeName: e.target.value }))}
                        placeholder="Place or activity name *"
                        className="sm:col-span-2 px-3.5 py-2 text-sm bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      />
                      <select
                        value={newAct.timeSlot}
                        onChange={(e) =>
                          setNewAct((p) => ({
                            ...p,
                            timeSlot: e.target.value as 'morning' | 'afternoon' | 'evening',
                          }))
                        }
                        className="px-3.5 py-2 text-sm bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl"
                      >
                        <option value="morning">Morning</option>
                        <option value="afternoon">Afternoon</option>
                        <option value="evening">Evening</option>
                      </select>
                      <input
                        type="text"
                        value={newAct.location}
                        onChange={(e) => setNewAct((p) => ({ ...p, location: e.target.value }))}
                        placeholder={`Location (default: ${activeDay.city})`}
                        className="px-3.5 py-2 text-sm bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl"
                      />
                      <input
                        type="time"
                        value={newAct.arrivalTime}
                        onChange={(e) => setNewAct((p) => ({ ...p, arrivalTime: e.target.value }))}
                        className="px-3.5 py-2 text-sm bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl"
                      />
                      <input
                        type="number"
                        min={0}
                        value={newAct.entryFeeEstimateUsd}
                        onChange={(e) =>
                          setNewAct((p) => ({ ...p, entryFeeEstimateUsd: Number(e.target.value) }))
                        }
                        placeholder="Est. entry USD"
                        className="px-3.5 py-2 text-sm bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={newAct.description}
                      onChange={(e) => setNewAct((p) => ({ ...p, description: e.target.value }))}
                      placeholder="Short description or notes..."
                      className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setAddingActivity(false)}
                        className="px-4 py-2 text-xs font-semibold text-[#556077] dark:text-[#94A3B8] bg-white dark:bg-[#111A2E] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-lg cursor-pointer"
                      >
                        Save Activity
                      </button>
                    </div>
                  </form>
                )}

                {/* Interactive Timeline of Activities */}
                <div className="p-6 divide-y divide-[#EAE4DB] dark:divide-[#1E2C45]">
                  {activeDay.activities.length === 0 ? (
                    <div className="py-10 text-center">
                      <p className="text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                        No activities scheduled on Day {activeDay.dayNumber}
                      </p>
                      <button
                        type="button"
                        onClick={() => setAddingActivity(true)}
                        className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl cursor-pointer"
                      >
                        Add Your First Activity
                      </button>
                    </div>
                  ) : (
                    activeDay.activities.map((act, idx) => {
                      const isEditing = editingActivityId === act.id;
                      return (
                        <div key={act.id} className="py-5 first:pt-0 last:pb-0">
                          {isEditing ? (
                            <div className="p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#2563EB]/40 space-y-3">
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <input
                                  type="text"
                                  value={actDraft.placeName ?? act.placeName}
                                  onChange={(e) =>
                                    setActDraft((p) => ({ ...p, placeName: e.target.value }))
                                  }
                                  className="sm:col-span-2 px-3 py-2 text-sm bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg font-semibold"
                                />
                                <input
                                  type="time"
                                  value={actDraft.arrivalTime ?? act.arrivalTime}
                                  onChange={(e) =>
                                    setActDraft((p) => ({ ...p, arrivalTime: e.target.value }))
                                  }
                                  className="px-3 py-2 text-sm bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg"
                                />
                              </div>
                              <textarea
                                rows={2}
                                value={actDraft.description ?? act.description}
                                onChange={(e) =>
                                  setActDraft((p) => ({ ...p, description: e.target.value }))
                                }
                                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg"
                              />
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3 text-xs text-[#556077] dark:text-[#94A3B8]">
                                  <label className="flex items-center gap-1.5">
                                    <span>Duration (min):</span>
                                    <input
                                      type="number"
                                      min={15}
                                      value={actDraft.durationMinutes ?? act.durationMinutes}
                                      onChange={(e) =>
                                        setActDraft((p) => ({
                                          ...p,
                                          durationMinutes: Number(e.target.value),
                                        }))
                                      }
                                      className="w-20 px-2 py-1 bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-md font-mono-num"
                                    />
                                  </label>
                                  <label className="flex items-center gap-1.5">
                                    <span>Est. entry ($):</span>
                                    <input
                                      type="number"
                                      min={0}
                                      value={actDraft.entryFeeEstimateUsd ?? act.entryFeeEstimateUsd}
                                      onChange={(e) =>
                                        setActDraft((p) => ({
                                          ...p,
                                          entryFeeEstimateUsd: Number(e.target.value),
                                        }))
                                      }
                                      className="w-20 px-2 py-1 bg-white dark:bg-[#111A2E] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-md font-mono-num"
                                    />
                                  </label>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setEditingActivityId(null)}
                                    className="px-3 py-1.5 text-xs font-medium text-[#556077] dark:text-[#94A3B8] bg-white dark:bg-[#111A2E] border border-[#E6E0D7] dark:border-[#24324E] rounded-lg cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleSaveActivityEdit(activeDay.id, act.id)}
                                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-lg cursor-pointer"
                                  >
                                    Save
                                  </button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col sm:flex-row gap-4 justify-between">
                              <div className="flex gap-4">
                                <div className="w-20 shrink-0">
                                  <p className="font-mono-num text-sm font-bold text-[#0E172A] dark:text-[#F3EFE8]">
                                    {act.arrivalTime}
                                  </p>
                                  <p className="text-xs text-[#2563EB] dark:text-[#60A5FA] capitalize font-medium">
                                    {act.timeSlot}
                                  </p>
                                  <p className="text-[11px] text-slate-400 font-mono-num mt-1 inline-flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {act.durationMinutes}m
                                  </p>
                                </div>

                                <div className="space-y-1.5">
                                  {act.isScenicRail && (
                                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8832E] dark:text-[#E5B45B]">
                                      <Train className="w-3.5 h-3.5" />
                                      Scenic Train Journey{act.railRoute ? ` · ${act.railRoute}` : ''}
                                    </p>
                                  )}
                                  <h3 className="font-editorial text-lg font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                                    {act.placeName}
                                  </h3>
                                  <p className="text-xs text-[#556077] dark:text-[#94A3B8] flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                    <span>{act.location}</span>
                                    <span aria-hidden="true">·</span>
                                    <span>{act.transportMode}</span>
                                  </p>
                                  <p className="text-sm text-[#556077] dark:text-slate-300 leading-relaxed">
                                    {act.description}
                                  </p>
                                  <p className="text-xs text-[#0E172A] dark:text-slate-200">
                                    <span className="font-semibold text-[#D97706] dark:text-[#F59E0B]">
                                      {act.isScenicRail ? 'Scenic highlight:' : 'Why visit:'}
                                    </span>{' '}
                                    {act.whyVisit}
                                  </p>
                                  <p className="text-xs text-[#556077] dark:text-slate-400 font-mono-num pt-1">
                                    {act.isScenicRail ? 'Est. rail fare:' : 'Est. entry:'}{' '}
                                    {act.entryFeeEstimateUsd === 0
                                      ? act.isScenicRail
                                        ? 'Included'
                                        : 'Free'
                                      : formatCurrencyAmount(
                                          act.entryFeeEstimateUsd,
                                          profile.preferredCurrency,
                                        )}{' '}
                                    · Est. local transit:{' '}
                                    {formatCurrencyAmount(
                                      act.transportExpenseEstimateUsd,
                                      profile.preferredCurrency,
                                    )}
                                  </p>
                                </div>
                              </div>

                              {/* Reorder / Edit / Remove Controls */}
                              <div className="flex sm:flex-col items-center gap-1 shrink-0 self-end sm:self-start no-print">
                                <button
                                  type="button"
                                  onClick={() => handleReorderActivity(activeDay.id, idx, 'up')}
                                  disabled={idx === 0}
                                  className="p-1.5 text-slate-400 hover:text-[#0E172A] dark:hover:text-white hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] disabled:opacity-25 rounded-lg cursor-pointer"
                                  aria-label="Move activity up"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleReorderActivity(activeDay.id, idx, 'down')}
                                  disabled={idx === activeDay.activities.length - 1}
                                  className="p-1.5 text-slate-400 hover:text-[#0E172A] dark:hover:text-white hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] disabled:opacity-25 rounded-lg cursor-pointer"
                                  aria-label="Move activity down"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingActivityId(act.id);
                                    setActDraft(act);
                                  }}
                                  className="p-1.5 text-slate-400 hover:text-[#2563EB] dark:hover:text-[#60A5FA] hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] rounded-lg cursor-pointer"
                                  aria-label="Edit activity"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveActivity(activeDay.id, act.id)}
                                  className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg cursor-pointer"
                                  aria-label="Remove activity"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Day Dining, Stay & Practical Tips Footer */}
                <div className="p-6 bg-[#F5F1EA] dark:bg-[#0D1526] border-t border-[#EAE4DB] dark:border-[#1E2C45] grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                  <div>
                    <h4 className="font-editorial text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5 mb-2">
                      <Utensils className="w-3.5 h-3.5 text-[#D97706] dark:text-[#F59E0B]" />
                      Food Recommendations
                    </h4>
                    <div className="space-y-2">
                      {activeDay.foodRecommendations.map((f) => (
                        <div key={f.mealType}>
                          <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                            {f.mealType}: {f.name}
                          </p>
                          <p className="text-[#556077] dark:text-[#94A3B8]">
                            {f.signatureDish} · ~
                            {formatCurrencyAmount(
                              f.estimatedCostPerPersonUsd,
                              profile.preferredCurrency,
                            )}
                            /person est.
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-editorial text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-1.5 mb-2">
                      <Bed className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                      Accommodation Suggestion
                    </h4>
                    <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                      {activeDay.accommodationSuggestion.name}
                    </p>
                    <p className="text-[#556077] dark:text-[#94A3B8] mt-0.5">
                      {activeDay.accommodationSuggestion.style} ·{' '}
                      {activeDay.accommodationSuggestion.neighborhood}
                    </p>
                    <p className="text-[#556077] dark:text-slate-300 mt-1">
                      {activeDay.accommodationSuggestion.highlight}
                    </p>
                    <p className="font-mono-num font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-1.5">
                      Est.{' '}
                      {formatCurrencyAmount(
                        activeDay.accommodationSuggestion.nightlyEstimateUsd,
                        profile.preferredCurrency,
                      )}{' '}
                      / night
                    </p>
                  </div>

                  <div>
                    <h4 className="font-editorial text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-2">
                      Transportation & Local Tips
                    </h4>
                    <p className="text-[#556077] dark:text-slate-300 leading-relaxed">
                      {activeDay.transportationSuggestion}
                    </p>
                    <ul className="mt-2 space-y-1 text-[#556077] dark:text-[#94A3B8] list-disc pl-4">
                      {activeDay.travelTips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Quick-Add Scenic Train Journeys & Signature Activities for This Country */}
              {(activeDayScenicTrains.length > 0 || activeDaySignatureActivities.length > 0) && (
                <div className="atelier-card rounded-2xl p-6 space-y-5 no-print">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE4DB] dark:border-[#1E2C45] pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6923A] dark:text-[#E5B45B] flex items-center gap-1.5">
                        <Train className="w-3.5 h-3.5" />
                        Scenic Rail &amp; Extra Experiences
                      </p>
                      <h3 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                        Add Scenic Trains or Signature Activities in {activeDay.country}
                      </h3>
                    </div>
                    <span className="text-xs text-[#556077] dark:text-[#94A3B8]">
                      1-click add to Day {activeDay.dayNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeDayScenicTrains.map((rail) => {
                      const alreadyOnDay = activeDay.activities.some((a) =>
                        a.placeName.includes(rail.name),
                      );
                      return (
                        <div
                          key={rail.name}
                          className="p-4 rounded-xl bg-[#F5EFE6]/85 dark:bg-[#141F35] border border-[#E5DAC8] dark:border-[#233250] flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B8832E] dark:text-[#E5B45B]">
                              {rail.journeyType} · {rail.duration}
                            </p>
                            <h4 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                              {rail.name}
                            </h4>
                            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                              {rail.route}
                            </p>
                            <p className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
                              {rail.scenicHighlight}
                            </p>
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5DAC8] dark:border-[#233250]">
                            <span className="font-mono-num text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                              {rail.estimatedTicketUsd2026 === 0
                                ? 'Included'
                                : `~${formatCurrencyAmount(rail.estimatedTicketUsd2026, profile.preferredCurrency)}`}
                            </span>
                            <button
                              type="button"
                              disabled={alreadyOnDay}
                              onClick={() => handleQuickAddScenicRail(rail)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0E172A] dark:bg-[#E5B45B] text-white dark:text-[#090F1D] hover:bg-[#1E315E] dark:hover:bg-[#F3C978] disabled:opacity-45 cursor-pointer disabled:cursor-default"
                            >
                              {alreadyOnDay ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" /> On Day {activeDay.dayNumber}
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" /> Add to Day {activeDay.dayNumber}
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {activeDaySignatureActivities.map((sig) => {
                      const alreadyOnDay = activeDay.activities.some(
                        (a) => a.placeName === sig.title,
                      );
                      return (
                        <div
                          key={sig.title}
                          className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#111B30] border border-[#EAE4DB] dark:border-[#233250] flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2563EB] dark:text-[#60A5FA]">
                              {sig.category} · {sig.duration}
                            </p>
                            <h4 className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                              {sig.title}
                            </h4>
                            <p className="text-xs text-[#556077] dark:text-[#9BA7BE] leading-relaxed">
                              {sig.highlight}
                            </p>
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EAE4DB] dark:border-[#1E2C45]">
                            <span className="font-mono-num text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                              {sig.estimatedCostUsd2026 === 0
                                ? 'Included / Free'
                                : `~${formatCurrencyAmount(sig.estimatedCostUsd2026, profile.preferredCurrency)}`}
                            </span>
                            <button
                              type="button"
                              disabled={alreadyOnDay}
                              onClick={() => handleQuickAddSignatureActivity(sig)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] hover:bg-[#0E172A] hover:text-white dark:hover:bg-[#E5B45B] dark:hover:text-[#090F1D] border border-[#E6E0D7] dark:border-[#24324E] disabled:opacity-45 transition-colors cursor-pointer disabled:cursor-default"
                            >
                              {alreadyOnDay ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" /> On Day {activeDay.dayNumber}
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" /> Add Activity
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: SMART BUDGET & GROUP SPLITTER ==================== */}
        {tab === 'budget' && (
          <BudgetCalculatorPanel
            trip={trip}
            defaultCurrency={profile.preferredCurrency}
            onUpdateBudgetCategories={handleUpdateBudget}
            onResetBudget={handleResetBudget}
          />
        )}

        {/* ==================== TAB 4: STAYS & DINING ==================== */}
        {tab === 'stays' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="atelier-card rounded-2xl p-6">
              <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2 mb-4">
                <Bed className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA]" />
                Suggested Accommodations
              </h2>
              <div className="divide-y divide-[#EAE4DB] dark:divide-[#1E2C45]">
                {trip.days.map((d) => (
                  <div key={`stay-${d.id}`} className="py-3.5 first:pt-0 last:pb-0 flex justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-mono-num font-semibold">
                        Night {d.dayNumber} · {d.flag} {d.city}
                      </p>
                      <p className="font-editorial text-base font-semibold text-[#0E172A] dark:text-[#F3EFE8] mt-0.5">
                        {d.accommodationSuggestion.name}
                      </p>
                      <p className="text-xs text-[#556077] dark:text-[#94A3B8]">
                        {d.accommodationSuggestion.style} · {d.accommodationSuggestion.neighborhood}
                      </p>
                      <p className="text-xs text-[#556077] dark:text-slate-300 mt-0.5">
                        {d.accommodationSuggestion.highlight}
                      </p>
                    </div>
                    <span className="font-mono-num text-xs font-bold text-[#0E172A] dark:text-[#F3EFE8] shrink-0">
                      ~{formatCurrencyAmount(d.accommodationSuggestion.nightlyEstimateUsd, profile.preferredCurrency)}/nt
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="atelier-card rounded-2xl p-6">
              <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2 mb-4">
                <Utensils className="w-5 h-5 text-[#D97706] dark:text-[#F59E0B]" />
                Curated Daily Food Recommendations
              </h2>
              <div className="space-y-5">
                {trip.days.map((d) => (
                  <div
                    key={`food-${d.id}`}
                    className="pb-4 border-b border-[#EAE4DB] dark:border-[#1E2C45] last:border-b-0 last:pb-0"
                  >
                    <p className="text-xs font-mono-num font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-2">
                      Day {d.dayNumber} · {d.flag} {d.city}
                    </p>
                    <div className="space-y-1.5 text-xs">
                      {d.foodRecommendations.map((f) => (
                        <div key={`${d.id}-${f.mealType}`} className="flex justify-between gap-3">
                          <span className="text-[#556077] dark:text-[#94A3B8]">
                            <strong className="text-[#0E172A] dark:text-[#F3EFE8]">
                              {f.mealType}:
                            </strong>{' '}
                            {f.name} — {f.signatureDish}
                          </span>
                          <span className="font-mono-num text-[#556077] dark:text-slate-400 shrink-0">
                            ~{formatCurrencyAmount(f.estimatedCostPerPersonUsd, profile.preferredCurrency)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 5: LOCAL BOOKING & DOCUMENT VAULT ==================== */}
        {tab === 'vault' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 atelier-card rounded-2xl p-6 space-y-4">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#D97706] dark:text-[#F59E0B]" />
                  Add Confirmation or Document
                </h2>
                <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1">
                  Keep flight PNRs, hotel confirmations, rail passes, and travel insurance notes organized privately in your browser.
                </p>
              </div>

              <form onSubmit={handleAddVaultItem} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] mb-1 block">
                      Category
                    </span>
                    <select
                      value={vaultDraft.type}
                      onChange={(e) =>
                        setVaultDraft((p) => ({
                          ...p,
                          type: e.target.value as BookingVaultItem['type'],
                        }))
                      }
                      className="w-full px-3 py-2 text-xs font-semibold text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl"
                    >
                      {VAULT_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-white dark:bg-[#111A2E]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] mb-1 block">
                      Date / Note
                    </span>
                    <input
                      type="text"
                      value={vaultDraft.dateNote}
                      onChange={(e) => setVaultDraft((p) => ({ ...p, dateNote: e.target.value }))}
                      placeholder="e.g. Day 1 · 14:30"
                      className="w-full px-3 py-2 text-xs text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] mb-1 block">
                    Title / Provider *
                  </span>
                  <input
                    type="text"
                    required
                    value={vaultDraft.title}
                    onChange={(e) => setVaultDraft((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. Boutique Hotel Check-In or Shinkansen Seat"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-[#556077] dark:text-[#94A3B8] mb-1 block">
                    Confirmation / Reference Code
                  </span>
                  <input
                    type="text"
                    value={vaultDraft.referenceCode}
                    onChange={(e) => setVaultDraft((p) => ({ ...p, referenceCode: e.target.value }))}
                    placeholder="e.g. RES-84920A (stored locally only)"
                    className="w-full px-3.5 py-2.5 text-sm font-mono-num text-[#0E172A] dark:text-[#F3EFE8] bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] hover:bg-[#1D305E] dark:hover:bg-[#FBBF24] rounded-xl transition-colors cursor-pointer"
                >
                  Save to Booking Vault
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 atelier-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                    Stored Reservations & Travel Documents
                  </h2>
                  <p className="text-xs text-[#556077] dark:text-[#94A3B8] font-mono-num mt-0.5">
                    {bookingVault.filter((v) => v.confirmed).length} of {bookingVault.length} confirmed
                  </p>
                </div>
              </div>

              {bookingVault.length === 0 ? (
                <div className="p-8 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-dashed border-[#D8D0C3] dark:border-[#2B3B5E] text-center">
                  <p className="text-sm font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                    Your booking vault is empty
                  </p>
                  <p className="text-xs text-[#556077] dark:text-[#94A3B8] mt-1">
                    Add flight numbers, hotel confirmation codes, or rail passes on the left. Everything stays stored privately in this browser.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#EAE4DB] dark:divide-[#1E2C45]">
                  {bookingVault.map((entry) => (
                    <div
                      key={entry.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => handleToggleVaultConfirmed(entry.id)}
                          aria-label={entry.confirmed ? 'Mark pending' : 'Mark confirmed'}
                          className="mt-0.5 cursor-pointer"
                        >
                          {entry.confirmed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Square className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                          )}
                        </button>
                        <div className="min-w-0">
                          <p className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-semibold">
                            {entry.type} · {entry.dateNote}
                          </p>
                          <p
                            className={`text-sm font-semibold mt-0.5 ${
                              entry.confirmed
                                ? 'text-[#0E172A] dark:text-[#F3EFE8]'
                                : 'text-[#0E172A] dark:text-[#F3EFE8]'
                            }`}
                          >
                            {entry.title}
                          </p>
                          <p className="text-xs font-mono-num text-[#556077] dark:text-[#94A3B8] mt-0.5">
                            Ref: {entry.referenceCode} ·{' '}
                            <span
                              className={
                                entry.confirmed
                                  ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                                  : 'text-[#D97706] dark:text-[#F59E0B]'
                              }
                            >
                              {entry.confirmed ? 'Confirmed' : 'Pending booking'}
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveVaultItem(entry.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg cursor-pointer shrink-0"
                        aria-label={`Remove ${entry.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 6: PACKING, NOTES & SAFETY ==================== */}
        {tab === 'guide' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Packing Checklist */}
            <div className="lg:col-span-6 atelier-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8]">
                    Travel Packing Checklist
                  </h2>
                  <p className="text-xs text-[#556077] dark:text-[#94A3B8] font-mono-num mt-0.5">
                    {trip.packingList.filter((p) => p.packed).length} of {trip.packingList.length} packed
                  </p>
                </div>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {trip.packingList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTogglePacking(item.id)}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F5F1EA] dark:hover:bg-[#18233B] text-left transition-colors cursor-pointer"
                  >
                    {item.packed ? (
                      <CheckSquare className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" />
                    )}
                    <span
                      className={`text-sm ${
                        item.packed
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-[#0E172A] dark:text-[#F3EFE8]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleAddPacking}
                className="flex items-center gap-2 pt-3 border-t border-[#EAE4DB] dark:border-[#1E2C45]"
              >
                <input
                  type="text"
                  value={newPackItem}
                  onChange={(e) => setNewPackItem(e.target.value)}
                  placeholder="Add custom packing item..."
                  className="flex-1 px-3.5 py-2 text-xs bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0E172A] dark:bg-[#F59E0B] dark:text-[#090F1D] rounded-xl cursor-pointer"
                >
                  Add
                </button>
              </form>
            </div>

            {/* Personal Travel Notes + Safety & Visa Guidance */}
            <div className="lg:col-span-6 space-y-6">
              <div className="atelier-card rounded-2xl p-6">
                <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-2">
                  Personal Travel Notes
                </h2>
                <p className="text-xs text-[#556077] dark:text-[#94A3B8] mb-3">
                  Store reservation reminders, neighborhood notes, or restaurant picks locally.
                </p>
                <textarea
                  rows={4}
                  value={trip.travelNotes}
                  onChange={(e) => updateTrip({ ...trip, travelNotes: e.target.value })}
                  className="w-full p-3.5 text-sm bg-[#F5F1EA] dark:bg-[#18233B] text-[#0E172A] dark:text-[#F3EFE8] border border-[#E6E0D7] dark:border-[#24324E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div className="atelier-card rounded-2xl p-6 space-y-4">
                <h2 className="font-editorial text-xl font-semibold text-[#0E172A] dark:text-[#F3EFE8] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA]" />
                  Safety, Best Seasons & General Visa Guidance
                </h2>

                <div className="space-y-3 text-xs text-[#556077] dark:text-[#94A3B8]">
                  <div>
                    <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1">
                      General Visa Information
                    </p>
                    {trip.visaGuidance.map((v) => (
                      <p key={v.country} className="leading-relaxed mb-1">
                        <strong className="text-[#0E172A] dark:text-[#F3EFE8]">{v.country}:</strong>{' '}
                        {v.guidance}
                      </p>
                    ))}
                  </div>

                  <div>
                    <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1">
                      Best Time Windows
                    </p>
                    {trip.bestTimeNotes.map((b) => (
                      <p key={b.country}>
                        <strong className="text-[#0E172A] dark:text-[#F3EFE8]">{b.country}:</strong>{' '}
                        {b.window}
                      </p>
                    ))}
                  </div>

                  <div>
                    <p className="font-semibold text-[#0E172A] dark:text-[#F3EFE8] mb-1">
                      Safety Tips
                    </p>
                    <ul className="list-disc pl-4 space-y-1">
                      {trip.safetyTips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F5F1EA] dark:bg-[#18233B] border border-[#E6E0D7] dark:border-[#24324E] flex items-start gap-2 text-xs text-[#556077] dark:text-[#94A3B8]">
                  <Info className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                  <p>
                    Visa policies, health/safety advisories, currency rates, and weather conditions are time-sensitive and must always be independently verified with official sources prior to travel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Dialogs for Destructive Actions */}
      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete this saved itinerary?"
        message={`"${trip.title}" will be permanently removed from your local saved trips.`}
        confirmLabel="Delete Trip"
        destructive
        onCancel={() => setConfirmDeleteOpen(false)}
        onConfirm={() => {
          deleteTrip(trip.id);
          setConfirmDeleteOpen(false);
          navigate('/saved');
        }}
      />

      <ConfirmDialog
        open={confirmRegenAllOpen}
        title="Regenerate complete itinerary?"
        message="This will refresh every day with alternative local attractions and dining suggestions while preserving your route, booking vault, and travel notes."
        confirmLabel="Regenerate All Days"
        onCancel={() => setConfirmRegenAllOpen(false)}
        onConfirm={() => {
          regenerateWholeTrip(trip.id);
          setConfirmRegenAllOpen(false);
          showToast('Complete itinerary refreshed');
        }}
      />
    </div>
  );
};
