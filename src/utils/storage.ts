import type { UserProgress } from '../types/curriculum';
import { getTodayIso, addDaysIso } from './srs';

const STORAGE_KEY = 'verbapath_progress_v1';

export function createDefaultProgress(): UserProgress {
  const today = getTodayIso();
  return {
    checkedCanDoIds: [],
    completedReadingIds: [],
    completedSpeakingIds: [],
    completedWritingUnitIds: [],
    unitQuizScores: {},
    examAttempts: [],
    srsCards: {},
    savedCustomWords: [],
    knownNgslWords: [],
    minedSentences: [],
    mistakeBank: [],
    completedPlanDays: [],
    completedRoleplayIds: [],
    masteredBeginnerWords: [],
    arcadeRoundsCompleted: 0,
    arcadeBestCombo: 0,
    claimedDailyQuestIds: {},
    sandboxUnlockAll: false,
    sfxEnabled: true,
    beginnerMode: false,
    dailyActivityLog: { [today]: 0 },
    dailyGoalMinutes: 30,
    xp: 0,
    streakDays: 1,
    lastStudyDate: today,
    dailyMinutesToday: 0,
    audio: {
      accent: 'en-US',
      rate: 0.95,
    },
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const defaults = createDefaultProgress();
    const merged: UserProgress = {
      ...defaults,
      ...parsed,
      audio: {
        ...defaults.audio,
        ...(parsed.audio || {}),
      },
    };
    return updateStreakOnOpen(merged);
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // storage quota ignored
  }
}

function updateStreakOnOpen(progress: UserProgress): UserProgress {
  const today = getTodayIso();
  if (progress.lastStudyDate === today) return progress;
  const yesterday = addDaysIso(today, -1);
  if (progress.lastStudyDate === yesterday) {
    return {
      ...progress,
      streakDays: progress.streakDays + 1,
      lastStudyDate: today,
      dailyMinutesToday: 0,
    };
  }
  return {
    ...progress,
    streakDays: 1,
    lastStudyDate: today,
    dailyMinutesToday: 0,
  };
}

export function exportProgressJson(progress: UserProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function parseImportedProgress(jsonText: string): UserProgress | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<UserProgress>;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.checkedCanDoIds)) {
      return null;
    }
    const defaults = createDefaultProgress();
    return {
      ...defaults,
      ...parsed,
      audio: {
        ...defaults.audio,
        ...(parsed.audio || {}),
      },
    };
  } catch {
    return null;
  }
}
