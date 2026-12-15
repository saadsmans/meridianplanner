import { jsPDF } from 'jspdf';
import { formatCurrencyAmount } from '../data/destinations.ts';
import type { SavedTrip } from '../types/travel.ts';

/**
 * Strips non-ASCII symbols (like flag emoji) cleanly so jsPDF's built-in
 * Helvetica/Times typography renders crisp, spotless editorial text.
 */
function sanitizePdfText(value: string): string {
  return value
    .replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '')
    .replace(/[\u{1F300}-\u{1FAFF}]/gu, '')
    .replace(/→/g, ' -> ')
    .replace(/·/g, ' | ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/—/g, ' - ')
    .replace(/–/g, '-')
    .replace(/≈/g, '~')
    .replace(/\s+/g, ' ')
    .trim();
}

export function exportTripToPdf(trip: SavedTrip, currency = 'USD'): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = 0;

  const totalBudgetUsd = trip.budgetCategories.reduce((sum, c) => sum + c.estimatedUsd, 0);

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 54) {
      doc.addPage();
      y = 52;
    }
  };

  // ── Cover Banner ──
  doc.setFillColor(11, 19, 36); // #0B1324 Deep Midnight Navy
  doc.rect(0, 0, pageWidth, 168, 'F');

  // Champagne gold accent rule
  doc.setFillColor(198, 146, 58); // #C6923A
  doc.rect(margin, 32, 46, 2.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(229, 180, 91);
  doc.text('MERIDIAN ATELIER  |  BESPOKE TRAVEL DOSSIER', margin, 50);

  doc.setFont('times', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(245, 240, 230);
  const titleLines = doc.splitTextToSize(sanitizePdfText(trip.title), contentWidth);
  doc.text(titleLines, margin, 80);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  const subLines = doc.splitTextToSize(sanitizePdfText(trip.subtitle), contentWidth);
  doc.text(subLines, margin, 80 + titleLines.length * 24 + 4);

  // Meta bar inside cover
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(229, 180, 91);
  const routeText = sanitizePdfText(trip.selectedCountries.join(' -> '));
  doc.text(
    `${routeText}   |   ${trip.totalDays} Days   |   ${sanitizePdfText(trip.travelerSummary)}   |   Est. ${sanitizePdfText(formatCurrencyAmount(totalBudgetUsd, currency))}`,
    margin,
    148,
  );

  y = 198;

  // ── Journey Overview Grid ──
  doc.setDrawColor(229, 221, 208);
  doc.setFillColor(250, 247, 242);
  doc.roundedRect(margin, y, contentWidth, 64, 6, 6, 'FD');

  const colW = contentWidth / 3;
  const overviewCols = [
    {
      label: 'SCHEDULE',
      value: trip.config.flexibleDates
        ? `Flexible (${trip.totalDays} Days)`
        : `${trip.config.startDate} to ${trip.config.endDate}`,
    },
    {
      label: 'STYLE & PACE',
      value: sanitizePdfText(trip.travelStyle),
    },
    {
      label: 'PER-PERSON ESTIMATE',
      value: sanitizePdfText(
        formatCurrencyAmount(Math.round(totalBudgetUsd / Math.max(1, trip.totalTravelers)), currency),
      ),
    },
  ];

  overviewCols.forEach((col, idx) => {
    const x = margin + 14 + idx * colW;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(150, 110, 42);
    doc.text(col.label, x, y + 22);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(11, 19, 36);
    const wrapped = doc.splitTextToSize(col.value, colW - 20);
    doc.text(wrapped[0] || '', x, y + 40);
  });

  y += 88;

  // ── Estimated Budget Breakdown Table ──
  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(11, 19, 36);
  doc.text('Estimated Budget Breakdown', margin, y);
  y += 14;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(90, 98, 117);
  doc.text(`Illustrative local planning estimates displayed in ${currency}.`, margin, y);
  y += 14;

  trip.budgetCategories.forEach((cat, idx) => {
    ensureSpace(22);
    if (idx % 2 === 0) {
      doc.setFillColor(247, 244, 238);
      doc.rect(margin, y - 11, contentWidth, 18, 'F');
    }
    const pct = totalBudgetUsd > 0 ? Math.round((cat.estimatedUsd / totalBudgetUsd) * 100) : 0;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(11, 19, 36);
    doc.text(sanitizePdfText(cat.category), margin + 8, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(90, 98, 117);
    doc.text(`${pct}%`, pageWidth - margin - 92, y, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(11, 19, 36);
    doc.text(
      sanitizePdfText(formatCurrencyAmount(cat.estimatedUsd, currency)),
      pageWidth - margin - 8,
      y,
      { align: 'right' },
    );
    y += 18;
  });

  // Budget Total Row
  doc.setDrawColor(198, 146, 58);
  doc.line(margin, y - 6, pageWidth - margin, y - 6);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(11, 19, 36);
  doc.text('Estimated Total', margin + 8, y + 8);
  doc.setTextColor(158, 112, 34);
  doc.text(
    sanitizePdfText(formatCurrencyAmount(totalBudgetUsd, currency)),
    pageWidth - margin - 8,
    y + 8,
    { align: 'right' },
  );
  y += 32;

  // ── Day-by-Day Editorial Itinerary ──
  ensureSpace(44);
  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(11, 19, 36);
  doc.text(`Day-by-Day Itinerary (${trip.days.length} Days)`, margin, y);
  y += 22;

  for (const day of trip.days) {
    ensureSpace(95);

    // Day Header Band
    doc.setFillColor(11, 19, 36);
    doc.roundedRect(margin, y, contentWidth, 34, 4, 4, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(229, 180, 91);
    doc.text(
      sanitizePdfText(`DAY ${day.dayNumber}  |  ${day.date}  |  ${day.city}, ${day.country}`),
      margin + 12,
      y + 13,
    );

    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(245, 240, 230);
    doc.text(sanitizePdfText(day.theme), margin + 12, y + 27);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(229, 180, 91);
    doc.text(
      `~${sanitizePdfText(formatCurrencyAmount(day.estimatedDailyExpenseUsd, currency))}`,
      pageWidth - margin - 12,
      y + 21,
      { align: 'right' },
    );

    y += 46;

    // Activities
    for (const act of day.activities) {
      const descLines = doc.splitTextToSize(sanitizePdfText(act.description), contentWidth - 78);
      const blockHeight = 20 + descLines.length * 11 + 10;
      ensureSpace(blockHeight);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(158, 112, 34);
      doc.text(sanitizePdfText(act.arrivalTime), margin + 4, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`${act.durationMinutes} min`, margin + 4, y + 11);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(11, 19, 36);
      doc.text(sanitizePdfText(act.placeName), margin + 66, y);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(descLines, margin + 66, y + 12);

      y += 14 + descLines.length * 11 + 6;
    }

    // Stay & Dining Box
    ensureSpace(44);
    doc.setFillColor(249, 246, 240);
    doc.setDrawColor(229, 221, 208);
    doc.roundedRect(margin, y, contentWidth, 34, 4, 4, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(11, 19, 36);
    const stayText = sanitizePdfText(
      `Stay: ${day.accommodationSuggestion.name} (${day.accommodationSuggestion.style}, ~${formatCurrencyAmount(day.accommodationSuggestion.nightlyEstimateUsd, currency)}/nt)`,
    );
    doc.text(doc.splitTextToSize(stayText, contentWidth - 20)[0] || '', margin + 10, y + 13);

    const diningNames = day.foodRecommendations.map((f) => `${f.mealType}: ${f.name}`).join('  |  ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(71, 85, 105);
    doc.text(
      doc.splitTextToSize(sanitizePdfText(`Dining: ${diningNames}`), contentWidth - 20)[0] || '',
      margin + 10,
      y + 26,
    );

    y += 48;
  }

  // ── Page Numbers & Editorial Footer ──
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(229, 221, 208);
    doc.line(margin, pageHeight - 36, pageWidth - margin, pageHeight - 36);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(120, 130, 145);
    doc.text(
      'Meridian Travel Atelier  |  Illustrative local travel plan - verify live schedules & reservations before booking.',
      margin,
      pageHeight - 22,
    );
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 22, { align: 'right' });
  }

  const slug = trip.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  doc.save(`${slug || 'meridian-travel'}-dossier.pdf`);
}
