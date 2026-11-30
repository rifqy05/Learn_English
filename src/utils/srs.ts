import type { SrsCardState } from '../types/curriculum';

export type SrsQuality = 1 | 2 | 3 | 4; // 1=Again, 2=Hard, 3=Good, 4=Easy

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function createInitialSrsCard(vocabId: string): SrsCardState {
  return {
    vocabId,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueDate: getTodayIso(),
  };
}

/**
 * Authentic SM-2 Spaced Repetition scheduling
 */
export function reviewSrsCard(card: SrsCardState, quality: SrsQuality): SrsCardState {
  const today = getTodayIso();
  const qMap: Record<SrsQuality, number> = { 1: 1, 2: 3, 3: 4, 4: 5 };
  const q = qMap[quality];

  let easeFactor = card.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  let repetitions = card.repetitions;
  let intervalDays = card.intervalDays;

  if (quality === 1) {
    repetitions = 0;
    intervalDays = 0;
  } else {
    repetitions += 1;
    if (repetitions === 1) {
      intervalDays = quality === 4 ? 3 : 1;
    } else if (repetitions === 2) {
      intervalDays = quality === 2 ? 3 : quality === 4 ? 7 : 6;
    } else {
      const multiplier = quality === 2 ? 0.8 : quality === 4 ? 1.3 : 1;
      intervalDays = Math.max(1, Math.round(intervalDays * easeFactor * multiplier));
    }
  }

  return {
    ...card,
    easeFactor: Number(easeFactor.toFixed(2)),
    intervalDays,
    repetitions,
    dueDate: addDaysIso(today, intervalDays),
    lastReviewed: today,
  };
}

export function isCardDue(card: SrsCardState): boolean {
  return card.dueDate <= getTodayIso();
}

export function getNextIntervalLabel(card: SrsCardState, quality: SrsQuality): string {
  const preview = reviewSrsCard(card, quality);
  if (preview.intervalDays === 0) return 'Hari ini';
  if (preview.intervalDays === 1) return '1 hari';
  return `${preview.intervalDays} hari`;
}
