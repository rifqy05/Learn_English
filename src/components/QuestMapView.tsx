import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Crown,
  Flame,
  Gamepad2,
  Gift,
  Lock,
  Play,
  Shield,
  Sparkles,
  Star,
  Swords,
  Unlock,
} from 'lucide-react';
import { ALL_UNITS, LEVELS_META } from '../data';
import type { ResumeCheckpoint, UserProgress } from '../types/curriculum';
import {
  buildCampaignNodes,
  computeAchievements,
  computeDailyQuests,
  computePlayerRank,
  type CampaignNode,
} from '../utils/gameEngine';

interface QuestMapViewProps {
  progress: UserProgress;
  onPlayUnit: (unitId: string, tab?: ResumeCheckpoint['unitTab']) => void;
  onPlayBossExam: (examId: string) => void;
  onStartPlacement: () => void;
  onClaimDailyQuest: (questId: string, rewardXp: number) => void;
  onToggleSandboxMode: () => void;
  onOpenZeroStart: () => void;
  onOpenBeginnerVocab?: () => void;
  onOpenBeginnerArcade?: () => void;
}

const TAB_LABELS: Record<NonNullable<ResumeCheckpoint['unitTab']>, string> = {
  grammar: 'Can-Do & Grammar',
  vocab: 'Kosakata & Audio',
  reading: 'Bacaan & Audio',
  speaking: 'Bicara & Dikte',
  writing: 'Lab Menulis',
  quiz: 'Kuis Unit',
};

const REALM_NAMES: Record<string, string> = {
  'Pre-A1': 'Dunia 1 · Gerbang Fondasi Nol',
  A1: 'Dunia 2 · Kota Kehidupan Harian',
  A2: 'Dunia 3 · Lorong Penjelajah Waktu',
  B1: 'Dunia 4 · Menara Dunia Kerja',
  B2: 'Dunia 5 · Arena Debat & Analisis',
  C1: 'Dunia 6 · Istana Retorika Mahir',
  C2: 'Dunia 7 · Puncak Penguasaan Penuh',
};

export const QuestMapView: React.FC<QuestMapViewProps> = ({
  progress,
  onPlayUnit,
  onPlayBossExam,
  onStartPlacement,
  onClaimDailyQuest,
  onToggleSandboxMode,
  onOpenZeroStart,
  onOpenBeginnerVocab,
  onOpenBeginnerArcade,
}) => {
  const nodes = React.useMemo(() => buildCampaignNodes(progress), [progress]);
  const rank = React.useMemo(() => computePlayerRank(progress.xp), [progress.xp]);
  const dailyQuests = React.useMemo(() => computeDailyQuests(progress), [progress]);
  const achievements = React.useMemo(
    () => computeAchievements(progress, nodes),
    [progress, nodes]
  );

  const totalStars = nodes.reduce((acc, n) => acc + n.stars, 0);
  const maxStars = nodes.length * 3;
  const unitNodesCount = nodes.filter((n) => n.kind === 'unit').length;
  const bossNodesCount = nodes.filter((n) => n.kind === 'boss').length;
  const completedCount = nodes.filter((n) => n.status === 'completed').length;
  const nextActiveNode =
    nodes.find((n) => n.status === 'active') || nodes[nodes.length - 1];

  const resume = progress.lastResumeCheckpoint;
  const resumeUnit = resume?.unitId
    ? ALL_UNITS.find((u) => u.id === resume.unitId)
    : undefined;

  const handleOpenNode = (node: CampaignNode) => {
    if (node.status === 'locked') return;
    if (node.kind === 'unit' && node.unitId) {
      onPlayUnit(node.unitId);
    } else if (node.kind === 'boss' && node.examId) {
      onPlayBossExam(node.examId);
    }
  };

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-7">
      {/* Top Game Campaign Hero & Resume Checkpoint */}
      <section className="rounded-xl border border-[#0F3D2E] bg-[#0F3D2E] p-6 text-[#FAF8F2] md:p-7">
        <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#C8641E] px-2.5 py-1 font-mono text-xs font-bold text-white">
                <Crown className="h-3.5 w-3.5" />
                Lv. {rank.level} · {rank.titleId}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#17523F] px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#F4B47B]">
                <Star className="h-3.5 w-3.5 fill-current" />
                {totalStars}/{maxStars} Bintang
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#17523F] px-2.5 py-1 font-mono text-xs tabular-nums text-[#C8DDD4]">
                <Flame className="h-3.5 w-3.5 text-[#E5924E]" />
                {progress.streakDays} hari streak
              </span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-[-0.02em] md:text-4xl">
              Peta Petualangan Bahasa Inggris
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#C8DDD4]">
              Selesaikan setiap tahap untuk mengumpulkan hingga <strong>3 Bintang</strong>, membuka tahap berikutnya secara bertahap, dan kalahkan <strong>7 Ujian Boss CEFR</strong> dari Pre-A1 hingga C2!
            </p>

            {/* XP Progress Bar to Next Level */}
            <div className="mt-4 max-w-md">
              <div className="flex justify-between font-mono text-[11px] tabular-nums text-[#A9C5B9]">
                <span>XP menuju Lv. {rank.level + 1}</span>
                <span>
                  {rank.currentLevelXp} / {rank.nextLevelXp} XP ({rank.progressPercent}%)
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#0A2B20]">
                <div
                  className="h-full rounded-full bg-[#E5924E] transition-all duration-300"
                  style={{ width: `${Math.max(4, rank.progressPercent)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Resume Last Session Checkpoint Card */}
          <div className="rounded-xl bg-[#0A2B20] p-5">
            {resume && resumeUnit ? (
              <>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#A9C5B9]">
                  <span className="font-mono font-semibold text-[#F4B47B]">
                    CHECKPOINT TERAKHIR · {resume.updatedAt}
                  </span>
                  <span className="font-mono">{resumeUnit.code}</span>
                </div>
                <h2 className="mt-2 font-serif text-xl font-semibold text-white">
                  Lanjutkan: {resumeUnit.titleEn}
                </h2>
                <p className="mt-1 text-xs text-[#C8DDD4]">
                  Terakhir berhenti di stasiun{' '}
                  <strong className="text-white">
                    {resume.unitTab ? TAB_LABELS[resume.unitTab] : 'Can-Do & Grammar'}
                  </strong>
                  . Lanjutkan langsung dari titik terakhir Anda!
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onPlayUnit(resumeUnit.id, resume.unitTab)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#C8641E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Lanjutkan Kemarin →
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenNode(nextActiveNode)}
                    className="rounded-lg bg-[#17523F] px-3 py-2.5 text-xs font-semibold text-[#FAF8F2] hover:bg-[#1E674F]"
                  >
                    Tahap Aktif
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="font-mono text-[11px] font-semibold text-[#F4B47B]">
                  MISI AKTIF SEKARANG · {nextActiveNode.code}
                </div>
                <h2 className="mt-2 font-serif text-xl font-semibold text-white">
                  {nextActiveNode.titleEn}
                </h2>
                <p className="mt-1 text-xs text-[#C8DDD4]">
                  {nextActiveNode.titleId} — raih minimal 1 bintang (selesaikan bacaan atau lulus kuis ≥50%) untuk membuka tahap berikutnya!
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenNode(nextActiveNode)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#C8641E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Mulai {nextActiveNode.code}
                  </button>
                  <button
                    type="button"
                    onClick={onOpenZeroStart}
                    className="rounded-lg bg-[#17523F] px-3 py-2.5 text-xs font-semibold text-[#FAF8F2] hover:bg-[#1E674F]"
                  >
                    A–Z Nol
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Daily Quests Strip (3 Claimable RPG Missions) */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#17211D]">
              <Gift className="h-5 w-5 text-[#C8641E]" />
              Misi Harian (Klaim Bonus XP)
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5A53]">
              Selesaikan misi harian untuk mempercepat kenaikan Level karakter Anda.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenBeginnerVocab && (
              <button
                type="button"
                onClick={onOpenBeginnerVocab}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3 py-2 text-xs font-semibold text-[#0F3D2E] hover:border-[#0F3D2E]"
              >
                <BookOpenCheck className="h-3.5 w-3.5 text-[#C8641E]" />
                500+ Kosakata Dasar
              </button>
            )}

            {onOpenBeginnerArcade && (
              <button
                type="button"
                onClick={onOpenBeginnerArcade}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8641E] bg-[#FAEDE2] px-3 py-2 text-xs font-semibold text-[#8F3F0C] hover:bg-[#F5DFCD]"
              >
                <Gamepad2 className="h-3.5 w-3.5" />
                Arena Game 3 Menit
              </button>
            )}

            <button
              type="button"
              onClick={onStartPlacement}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F3D2E] bg-[#FAF9F5] px-3 py-2 text-xs font-semibold text-[#0F3D2E] hover:bg-[#EFECE3]"
            >
              <Compass className="h-3.5 w-3.5" />
              Loncat Level via Tes Penempatan
            </button>

            <button
              type="button"
              onClick={onToggleSandboxMode}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                progress.sandboxUnlockAll
                  ? 'border-[#C8641E] bg-[#FAEDE2] text-[#8F3F0C]'
                  : 'border-[#DFD9CB] bg-white text-[#4B5A53] hover:border-[#0F3D2E]'
              }`}
              title="Aktifkan Mode Bebas jika ingin membuka semua tahap tanpa harus mengalahkan tahap sebelumnya"
            >
              {progress.sandboxUnlockAll ? (
                <>
                  <Unlock className="h-3.5 w-3.5" /> Mode Bebas: Semua Terbuka
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" /> Mode Petualangan (Bertahap)
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {dailyQuests.map((q) => {
            const pct = Math.round((q.current / q.target) * 100);
            return (
              <div
                key={q.id}
                className={`flex flex-col justify-between rounded-xl border p-4 ${
                  q.claimed
                    ? 'border-[#B9DBC9] bg-[#F2FAF6]'
                    : q.completed
                    ? 'border-[#C8641E] bg-[#FFFBF7]'
                    : 'border-[#DFD9CB] bg-[#FAF9F5]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#17211D]">{q.title}</span>
                    <span className="rounded bg-[#0F3D2E] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F4B47B]">
                      +{q.rewardXp} XP
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4B5A53]">{q.desc}</p>
                  <div className="mt-3">
                    <div className="flex justify-between font-mono text-[11px] tabular-nums text-[#697871]">
                      <span>Progres</span>
                      <span>
                        {q.current}/{q.target}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E5DFD2]">
                      <div
                        className="h-full rounded-full bg-[#C8641E]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3.5">
                  {q.claimed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C6B4E]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Hadiah sudah diklaim!
                    </span>
                  ) : q.completed ? (
                    <button
                      type="button"
                      onClick={() => onClaimDailyQuest(q.id, q.rewardXp)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#C8641E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#AE5415]"
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Klaim +{q.rewardXp} XP
                    </button>
                  ) : (
                    <span className="text-[11px] text-[#697871]">
                      Berlangsung — lanjutkan belajar untuk membuka hadiah
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* THE 7-REALM CAMPAIGN PATH */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
              Peta 7 Dunia ({unitNodesCount} Tahap + {bossNodesCount} Ujian Boss)
            </h2>
            <p className="mt-0.5 text-sm text-[#4B5A53]">
              Tuntas: <strong className="font-mono text-[#0F3D2E]">{completedCount}/{nodes.length}</strong> tahap · Selesaikan bacaan atau lulus kuis tiap tahap untuk membuka tahap selanjutnya.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {LEVELS_META.map((meta) => {
            const realmNodes = nodes.filter((n) => n.levelId === meta.id);
            const realmStars = realmNodes.reduce((s, n) => s + n.stars, 0);
            const realmBossCleared = realmNodes.some(
              (n) => n.kind === 'boss' && n.status === 'completed'
            );
            const realmLocked = realmNodes.every((n) => n.status === 'locked');

            return (
              <div
                key={meta.id}
                className={`rounded-xl border p-5 transition-colors md:p-6 ${
                  realmLocked
                    ? 'border-[#E2DDD1] bg-[#F2EFE8]/70'
                    : 'border-[#DFD9CB] bg-white'
                }`}
              >
                {/* Realm Banner Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE7DC] pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="rounded-md px-2.5 py-1 font-mono text-xs font-bold text-white"
                      style={{ backgroundColor: realmLocked ? '#8A948F' : meta.color }}
                    >
                      {meta.id}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#17211D]">
                        {REALM_NAMES[meta.id] || meta.indonesianTitle}
                      </h3>
                      <p className="text-xs text-[#697871]">{meta.canDoHeadline}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#FAF9F5] px-2.5 py-1 font-semibold text-[#8F3F0C]">
                      <Star className="h-3.5 w-3.5 fill-[#C8641E] text-[#C8641E]" />
                      {realmStars}/{realmNodes.length * 3}
                    </span>
                    {realmBossCleared && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#E4F2EC] px-2.5 py-1 font-semibold text-[#1C6B4E]">
                        <Shield className="h-3.5 w-3.5" /> Dunia Ditaklukkan
                      </span>
                    )}
                  </div>
                </div>

                {/* Connected Nodes Path (3x2 for 6-node realms, 4x1 for 4-node realms) */}
                <div
                  className={`relative mt-5 grid gap-4 ${
                    realmNodes.length > 4 ? 'md:grid-cols-3' : 'md:grid-cols-4'
                  }`}
                >
                  {realmNodes.map((node, i) => {
                    const isBoss = node.kind === 'boss';
                    const isLocked = node.status === 'locked';
                    const isActive = node.status === 'active';
                    const isDone = node.status === 'completed';

                    return (
                      <button
                        key={node.id}
                        type="button"
                        disabled={isLocked}
                        onClick={() => handleOpenNode(node)}
                        className={`relative flex flex-col justify-between rounded-xl border-2 p-4 text-left transition-all ${
                          isLocked
                            ? 'cursor-not-allowed border-dashed border-[#D3CCBE] bg-[#F7F5EF] opacity-75'
                            : isActive
                            ? isBoss
                              ? 'border-[#C8641E] bg-[#FFF9F3] hover:bg-[#FAEDE2]'
                              : 'border-[#0F3D2E] bg-[#F6FBF8] hover:bg-[#EBF6F0]'
                            : isBoss
                            ? 'border-[#1C6B4E] bg-[#E4F2EC]'
                            : 'border-[#B9DBC9] bg-white hover:border-[#0F3D2E]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                                isLocked
                                  ? 'bg-[#DED8CA] text-[#5B6661]'
                                  : isBoss
                                  ? 'bg-[#C8641E] text-white'
                                  : 'bg-[#0F3D2E] text-white'
                              }`}
                            >
                              {isBoss ? (
                                <>
                                  <Swords className="h-3 w-3" /> {node.code}
                                </>
                              ) : (
                                `TAHAP ${i + 1} · ${node.levelId}`
                              )}
                            </span>

                            {isLocked ? (
                              <Lock className="h-4 w-4 text-[#8A948F]" />
                            ) : isActive ? (
                              <span className="rounded-full bg-[#C8641E] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                                Aktif
                              </span>
                            ) : (
                              <CheckCircle2 className="h-4 w-4 text-[#1C6B4E]" />
                            )}
                          </div>

                          <div className="mt-2.5 font-serif text-base font-semibold leading-snug text-[#17211D]">
                            {node.titleEn}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-snug text-[#4B5A53]">
                            {node.titleId}
                          </div>
                        </div>

                        <div className="mt-4 space-y-2">
                          {/* 3-Star Rating Display */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3].map((st) => (
                                <Star
                                  key={st}
                                  className={`h-4 w-4 ${
                                    node.stars >= st
                                      ? 'fill-[#D9821E] text-[#D9821E]'
                                      : 'text-[#D3CCBE]'
                                  }`}
                                />
                              ))}
                            </div>
                            {!isLocked && (
                              <span className="font-mono text-[11px] font-semibold tabular-nums text-[#4B5A53]">
                                {node.completionPercent}%
                              </span>
                            )}
                          </div>

                          {isLocked ? (
                            <div className="text-[10px] leading-tight text-[#697871]">
                              {node.unlockRequirementId}
                            </div>
                          ) : (
                            <div
                              className={`inline-flex w-full items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold ${
                                isActive
                                  ? isBoss
                                    ? 'bg-[#C8641E] text-white'
                                    : 'bg-[#0F3D2E] text-white'
                                  : 'bg-[#EFECE3] text-[#0F3D2E]'
                              }`}
                            >
                              <span>
                                {isDone
                                  ? node.stars < 3
                                    ? 'Kejar 3 Bintang'
                                    : 'Ulangi Tahap'
                                  : isBoss
                                  ? 'Lawan Boss!'
                                  : 'Mainkan Tahap'}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievement Badges Trophy Shelf */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#17211D]">
              <Award className="h-5 w-5 text-[#C8641E]" />
              Lencana Prestasi ({achievements.filter((a) => a.unlocked).length}/{achievements.length})
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5A53]">
              Kumpulkan seluruh lencana sambil menaklukkan 7 dunia bahasa Inggris.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`rounded-xl border p-4 ${
                ach.unlocked
                  ? 'border-[#C8641E] bg-[#FFFBF6]'
                  : 'border-[#E6E0D3] bg-[#FAF9F5] opacity-65'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    ach.unlocked
                      ? ach.tier === 'gold'
                        ? 'bg-[#C8641E] text-white'
                        : ach.tier === 'silver'
                        ? 'bg-[#0F3D2E] text-white'
                        : 'bg-[#7A5434] text-white'
                      : 'bg-[#E2DDD1] text-[#697871]'
                  }`}
                >
                  {ach.unlocked ? `${ach.tier} · Terbuka` : 'Terkunci'}
                </span>
                {ach.unlocked ? (
                  <Award className="h-4 w-4 text-[#C8641E]" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-[#9B9485]" />
                )}
              </div>
              <div className="mt-2 text-sm font-semibold text-[#17211D]">{ach.title}</div>
              <p className="mt-0.5 text-xs leading-snug text-[#4B5A53]">{ach.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
