import { ALL_UNITS, LEVELS_META } from '../data';
import type { CefrLevelId, LearningUnit, UserProgress } from '../types/curriculum';
import { getTodayIso } from './srs';

export interface PlayerRankInfo {
  level: number;
  titleId: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

export interface CampaignNode {
  id: string;
  index: number;
  kind: 'unit' | 'boss';
  levelId: CefrLevelId;
  code: string;
  titleEn: string;
  titleId: string;
  unitId?: string;
  examId?: string;
  status: 'locked' | 'active' | 'completed';
  stars: 0 | 1 | 2 | 3;
  completionPercent: number;
  unlockRequirementId: string;
}

export interface DailyQuestItem {
  id: string;
  title: string;
  desc: string;
  current: number;
  target: number;
  rewardXp: number;
  completed: boolean;
  claimed: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  desc: string;
  unlocked: boolean;
  tier: 'bronze' | 'silver' | 'gold';
}

const RANK_TITLES: { minLevel: number; title: string }[] = [
  { minLevel: 1, title: 'Pemula Nol' },
  { minLevel: 3, title: 'Penjelajah Bunyi' },
  { minLevel: 5, title: 'Perangkai Kalimat' },
  { minLevel: 8, title: 'Penutur Mandiri' },
  { minLevel: 12, title: 'Kesatria Grammar' },
  { minLevel: 16, title: 'Diplomat Fasih' },
  { minLevel: 20, title: 'Arsitek Retorika' },
  { minLevel: 25, title: 'Grandmaster C2' },
];

export function computePlayerRank(xp: number): PlayerRankInfo {
  // Smooth RPG XP curve: level L needs 120 * L XP to advance
  let level = 1;
  let remaining = Math.max(0, xp);
  let needed = 120;

  while (remaining >= needed && level < 50) {
    remaining -= needed;
    level += 1;
    needed = 120 + (level - 1) * 45;
  }

  let titleId = RANK_TITLES[0].title;
  for (const r of RANK_TITLES) {
    if (level >= r.minLevel) titleId = r.title;
  }

  return {
    level,
    titleId,
    currentLevelXp: remaining,
    nextLevelXp: needed,
    progressPercent: Math.min(100, Math.round((remaining / needed) * 100)),
  };
}

export function computeUnitCompletionRaw(unit: LearningUnit, progress: UserProgress): number {
  let points = 0;
  const totalCanDo = unit.canDoGoals.length;
  const doneCanDo = unit.canDoGoals.filter((c) => progress.checkedCanDoIds.includes(c.id)).length;
  if (totalCanDo > 0) points += (doneCanDo / totalCanDo) * 25;
  if (progress.completedReadingIds.includes(unit.reading.id)) points += 25;
  const doneSpeaking = unit.speaking.filter((s) =>
    progress.completedSpeakingIds.includes(s.id)
  ).length;
  if (unit.speaking.length > 0) points += (doneSpeaking / unit.speaking.length) * 15;
  if (progress.completedWritingUnitIds.includes(unit.id)) points += 15;
  const quizScore = progress.unitQuizScores[unit.id] ?? 0;
  points += (Math.min(100, quizScore) / 100) * 20;
  return Math.round(points);
}

export function computeUnitStars(unit: LearningUnit, progress: UserProgress): 0 | 1 | 2 | 3 {
  const quiz = progress.unitQuizScores[unit.id] ?? 0;
  const pct = computeUnitCompletionRaw(unit, progress);
  const readDone = progress.completedReadingIds.includes(unit.reading.id);

  if (quiz >= 85 && pct >= 80) return 3;
  if (quiz >= 70 || (readDone && pct >= 55)) return 2;
  if (quiz >= 50 || readDone || pct >= 40) return 1;
  return 0;
}

const LEVEL_ORDER: Record<CefrLevelId, number> = {
  'Pre-A1': 0,
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
};

/**
 * Builds the full 28-node Campaign Map (7 Realms x [3 Units + 1 Boss Exam]).
 * Completing a stage (stars >= 1) automatically unlocks the next stage!
 * Passing Placement Test at a higher level automatically unlocks earlier realms.
 */
export function buildCampaignNodes(progress: UserProgress): CampaignNode[] {
  const nodes: CampaignNode[] = [];
  const placementOrder = progress.placementLevel
    ? LEVEL_ORDER[progress.placementLevel]
    : -1;
  const sandboxUnlocked = Boolean(progress.sandboxUnlockAll);

  let idx = 0;
  let previousCleared = true; // Stage 1 (PRE-A1 · 01) always unlocked

  for (const meta of LEVELS_META) {
    const levelOrder = LEVEL_ORDER[meta.id];
    const units = ALL_UNITS.filter((u) => u.level === meta.id);

    for (let unitIdx = 0; unitIdx < units.length; unitIdx++) {
      const unit = units[unitIdx];
      const pct = computeUnitCompletionRaw(unit, progress);
      const stars = computeUnitStars(unit, progress);
      const cleared = stars >= 1;
      const unlockedByPlacement =
        levelOrder < placementOrder || (levelOrder === placementOrder && unitIdx === 0);

      const isUnlocked = sandboxUnlocked || previousCleared || unlockedByPlacement || cleared;
      const status: CampaignNode['status'] = cleared
        ? 'completed'
        : isUnlocked
        ? 'active'
        : 'locked';

      nodes.push({
        id: unit.id,
        index: idx++,
        kind: 'unit',
        levelId: meta.id,
        code: unit.code,
        titleEn: unit.titleEn,
        titleId: unit.titleId,
        unitId: unit.id,
        status,
        stars,
        completionPercent: pct,
        unlockRequirementId:
          idx === 1
            ? 'Tahap pembuka — siap dimainkan!'
            : 'Selesaikan bacaan atau lulus kuis (≥50%) tahap sebelumnya untuk membuka.',
      });

      previousCleared = cleared || levelOrder < placementOrder;
    }

    // Boss Battle Node: CEFR Certification Exam for this level
    const examId = `exam-${meta.id.toLowerCase()}`;
    const attempts = progress.examAttempts.filter((a) => a.examId === examId);
    const best = attempts.sort((a, b) => b.scorePercent - a.scorePercent)[0];
    const bossPassed = Boolean(best?.passed);
    const bossStars: 0 | 1 | 2 | 3 = !best
      ? 0
      : best.scorePercent >= 90
      ? 3
      : best.passed
      ? 2
      : best.scorePercent >= 50
      ? 1
      : 0;

    const unlockedByPlacement = levelOrder < placementOrder;
    const isBossUnlocked = sandboxUnlocked || previousCleared || unlockedByPlacement || bossPassed;
    const bossStatus: CampaignNode['status'] = bossPassed
      ? 'completed'
      : isBossUnlocked
      ? 'active'
      : 'locked';

    nodes.push({
      id: examId,
      index: idx++,
      kind: 'boss',
      levelId: meta.id,
      code: `BOSS · ${meta.id}`,
      titleEn: `${meta.id} Certification Boss`,
      titleId: `Ujian Boss Naik Level ${meta.id}`,
      examId,
      status: bossStatus,
      stars: bossStars,
      completionPercent: best?.scorePercent ?? 0,
      unlockRequirementId: `Tuntaskan seluruh ${units.length} unit ${meta.id} untuk menantang Boss ${meta.id}!`,
    });

    previousCleared = bossPassed || levelOrder < placementOrder;
  }

  return nodes;
}

export function computeDailyQuests(progress: UserProgress): DailyQuestItem[] {
  const today = getTodayIso();
  const claimedToday = progress.claimedDailyQuestIds?.[today] || [];
  const srsToday = Object.values(progress.srsCards).filter(
    (c) => c.lastReviewed === today
  ).length;
  const minsToday = progress.dailyMinutesToday || 0;
  const actionsToday =
    srsToday +
    (progress.completedReadingIds.length > 0 ? 1 : 0) +
    Object.keys(progress.unitQuizScores).length;

  return [
    {
      id: 'dq-srs',
      title: 'Penjaga Memori',
      desc: 'Ulas minimal 5 kartu di Kartu Memori SRS hari ini',
      current: Math.min(5, srsToday),
      target: 5,
      rewardXp: 40,
      completed: srsToday >= 5,
      claimed: claimedToday.includes('dq-srs'),
    },
    {
      id: 'dq-time',
      title: 'Fokus 15 Menit',
      desc: 'Kumpulkan minimal 15 menit belajar aktif hari ini',
      current: Math.min(15, minsToday),
      target: 15,
      rewardXp: 50,
      completed: minsToday >= 15,
      claimed: claimedToday.includes('dq-time'),
    },
    {
      id: 'dq-progress',
      title: 'Langkah Maju',
      desc: 'Selesaikan minimal 1 bacaan, kuis, atau 3 kartu ulasan',
      current: Math.min(3, actionsToday),
      target: 3,
      rewardXp: 35,
      completed: actionsToday >= 3,
      claimed: claimedToday.includes('dq-progress'),
    },
  ];
}

export function computeAchievements(
  progress: UserProgress,
  nodes: CampaignNode[]
): AchievementBadge[] {
  const totalStars = nodes.reduce((sum, n) => sum + n.stars, 0);
  const bossClears = nodes.filter((n) => n.kind === 'boss' && n.status === 'completed').length;
  const unitsCleared = nodes.filter((n) => n.kind === 'unit' && n.status === 'completed').length;

  return [
    {
      id: 'ach-first-step',
      title: 'Langkah Pertama',
      desc: 'Selesaikan tahap pertama di Peta Petualangan',
      unlocked: unitsCleared >= 1,
      tier: 'bronze',
    },
    {
      id: 'ach-star-collector',
      title: 'Kolektor 15 Bintang',
      desc: 'Kumpulkan minimal 15 bintang di seluruh stage',
      unlocked: totalStars >= 15,
      tier: 'silver',
    },
    {
      id: 'ach-boss-slayer',
      title: 'Penakluk Boss Pertama',
      desc: 'Lulus minimal 1 Ujian Boss Sertifikasi CEFR',
      unlocked: bossClears >= 1,
      tier: 'silver',
    },
    {
      id: 'ach-streak-7',
      title: 'Api Konsistensi 7 Hari',
      desc: 'Pertahankan streak belajar selama 7 hari berturut-turut',
      unlocked: progress.streakDays >= 7,
      tier: 'gold',
    },
    {
      id: 'ach-roleplay',
      title: 'Berani Ngobrol!',
      desc: 'Selesaikan minimal 2 simulasi Roleplay 2 arah',
      unlocked: (progress.completedRoleplayIds?.length || 0) >= 2,
      tier: 'bronze',
    },
    {
      id: 'ach-vocab-50',
      title: 'Pustakawan 50 Kata',
      desc: 'Kumpulkan minimal 50 kata di SRS atau Brankas NGSL',
      unlocked:
        Object.keys(progress.srsCards).length + (progress.knownNgslWords?.length || 0) >= 50,
      tier: 'silver',
    },
    {
      id: 'ach-b1-hero',
      title: 'Penutur Mandiri (B1)',
      desc: 'Kalahkan Ujian Boss Sertifikasi Level B1',
      unlocked: nodes.some((n) => n.id === 'exam-b1' && n.status === 'completed'),
      tier: 'gold',
    },
    {
      id: 'ach-c2-legend',
      title: 'Legenda Penguasaan C2',
      desc: 'Taklukkan seluruh 7 Boss hingga Ujian Sertifikasi C2',
      unlocked: bossClears >= 7,
      tier: 'gold',
    },
  ];
}
