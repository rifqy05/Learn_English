import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  Headphones,
  Lock,
  PenTool,
  Star,
} from 'lucide-react';
import { getLevelMeta, getUnitsByLevel, LEVELS_META } from '../data';
import type { CefrLevelId, UserProgress } from '../types/curriculum';
import { buildCampaignNodes } from '../utils/gameEngine';
import { computeUnitCompletion } from './DashboardView';

interface CurriculumViewProps {
  selectedLevel: CefrLevelId;
  onSelectLevel: (level: CefrLevelId) => void;
  onOpenUnit: (unitId: string) => void;
  onOpenExamForLevel: (level: CefrLevelId) => void;
  progress: UserProgress;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  selectedLevel,
  onSelectLevel,
  onOpenUnit,
  onOpenExamForLevel,
  progress,
}) => {
  const levelMeta = getLevelMeta(selectedLevel);
  const units = getUnitsByLevel(selectedLevel);
  const campaignNodes = React.useMemo(() => buildCampaignNodes(progress), [progress]);
  const levelExamAttempt = progress.examAttempts
    .filter((a) => a.examId === `exam-${selectedLevel.toLowerCase()}`)
    .sort((a, b) => b.scorePercent - a.scorePercent)[0];

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
            Kurikulum Terstruktur CEFR Pre-A1 → C2
          </h1>
          <p className="mt-1 text-sm text-[#4B5A53]">
            21 unit berjenjang dari fonik nol mutlak hingga retorika C2 — setiap unit memadukan target Can-Do, tata bahasa, kosakata NGSL, bacaan audio, bicara, menulis, dan kuis.
          </p>
        </div>
      </div>

      {/* Horizontal CEFR Tier Selector */}
      <div
        role="tablist"
        aria-label="Pilih Level CEFR"
        className="flex flex-wrap gap-2 rounded-xl border border-[#DFD9CB] bg-white p-2.5"
      >
        {LEVELS_META.map((lvl) => {
          const isSelected = lvl.id === selectedLevel;
          return (
            <button
              key={lvl.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectLevel(lvl.id)}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isSelected
                  ? 'text-white'
                  : 'bg-[#F7F5EF] text-[#17211D] hover:bg-[#EAE5D9]'
              }`}
              style={isSelected ? { backgroundColor: lvl.color } : undefined}
            >
              <span className="font-mono text-xs">{lvl.id}</span>
              <span className="hidden text-xs font-medium sm:inline">
                {lvl.indonesianTitle.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Level Dossier Header */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="rounded-md px-2.5 py-1 font-mono text-xs font-bold text-white"
                style={{ backgroundColor: levelMeta.color }}
              >
                CEFR {levelMeta.id}
              </span>
              <span className="rounded-md bg-[#F7F5EF] px-2.5 py-1 font-mono text-xs text-[#4B5A53]">
                Target: {levelMeta.vocabTarget}
              </span>
              <span className="rounded-md bg-[#F7F5EF] px-2.5 py-1 font-mono text-xs text-[#4B5A53]">
                Estimasi: {levelMeta.studyHoursEstimate}
              </span>
            </div>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#17211D]">
              {levelMeta.title} — {levelMeta.indonesianTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5A53]">
              {levelMeta.summary}
            </p>

            <div className="mt-4 rounded-lg bg-[#F7F5EF] p-3.5 text-xs text-[#17211D]">
              <span className="font-semibold text-[#0F3D2E]">
                Kesetaraan Irodori / Standar Global:{' '}
              </span>
              {levelMeta.irodoriParallel}
            </div>
          </div>

          {/* Certification & Supplemental Resources for this Level */}
          <div className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-[#4B5A53]">
                Target Kompetensi Utama (Can-Do)
              </div>
              <p className="mt-1.5 text-sm font-medium leading-snug text-[#17211D]">
                “{levelMeta.canDoHeadline}”
              </p>

              <div className="mt-4 space-y-2 border-t border-[#E4DFD3] pt-3">
                <div className="text-xs font-semibold text-[#4B5A53]">
                  Sumber Pengayaan Gratis Level {levelMeta.id}:
                </div>
                {levelMeta.recommendedResources.map((res) => (
                  <a
                    key={res.name}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start justify-between gap-2 rounded-md border border-[#E4DFD3] bg-white px-3 py-2 text-xs transition-colors hover:border-[#0F3D2E]"
                  >
                    <div>
                      <div className="font-semibold text-[#0F3D2E]">{res.name}</div>
                      <div className="text-[11px] text-[#697871]">{res.role}</div>
                    </div>
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#697871]" />
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenExamForLevel(levelMeta.id)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#17523F]"
            >
              <GraduationCap className="h-4 w-4" />
              <span>
                {levelExamAttempt
                  ? `Ujian Sertifikasi ${levelMeta.id} (Terbaik: ${levelExamAttempt.scorePercent}%)`
                  : `Ikuti Ujian Sertifikasi Level ${levelMeta.id}`}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Units List */}
      <section className="space-y-4">
        {units.map((unit) => {
          const pct = computeUnitCompletion(unit, progress);
          const node = campaignNodes.find((n) => n.id === unit.id);
          const isLocked = node?.status === 'locked';
          const stars = node?.stars ?? 0;
          const quizScore = progress.unitQuizScores[unit.id];
          const readDone = progress.completedReadingIds.includes(unit.reading.id);
          const writeDone = progress.completedWritingUnitIds.includes(unit.id);

          return (
            <article
              key={unit.id}
              className={`rounded-xl border p-5 transition-colors md:p-6 ${
                isLocked
                  ? 'border-dashed border-[#D3CCBE] bg-[#F4F1E8]/70 opacity-80'
                  : 'border-[#DFD9CB] bg-white hover:border-[#0F3D2E]'
              }`}
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded px-2 py-0.5 font-mono text-xs font-bold text-white"
                      style={{ backgroundColor: isLocked ? '#8A948F' : levelMeta.color }}
                    >
                      {unit.code}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((st) => (
                        <Star
                          key={st}
                          className={`h-3.5 w-3.5 ${
                            stars >= st
                              ? 'fill-[#D9821E] text-[#D9821E]'
                              : 'text-[#D3CCBE]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#697871]">
                      <Clock className="h-3.5 w-3.5" />
                      ±{unit.estimatedMinutes} mnt
                    </span>
                    <span className="font-mono text-xs text-[#697871]">
                      · {unit.vocab.length} kosakata · {unit.quiz.length} soal kuis
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#17211D]">
                    {unit.titleEn}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#4B5A53]">{unit.titleId}</p>

                  {/* Can-Do Pills */}
                  <div className="mt-3.5 grid gap-1.5 sm:grid-cols-2">
                    {unit.canDoGoals.map((g) => {
                      const done = progress.checkedCanDoIds.includes(g.id);
                      return (
                        <div
                          key={g.id}
                          className="flex items-start gap-2 text-xs text-[#4B5A53]"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              done ? 'text-[#1C6B4E]' : 'text-[#C2B9A5]'
                            }`}
                          />
                          <span>{g.idText}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Mini Module Statuses */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-medium">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 ${
                        readDone
                          ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                          : 'bg-[#F7F5EF] text-[#697871]'
                      }`}
                    >
                      <BookOpen className="h-3 w-3" />
                      Bacaan: {readDone ? 'Tuntas' : 'Belum'}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#F7F5EF] px-2 py-1 text-[#697871]">
                      <Headphones className="h-3 w-3" />
                      Bicara: {unit.speaking.filter((s) => progress.completedSpeakingIds.includes(s.id)).length}/{unit.speaking.length}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 ${
                        writeDone
                          ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                          : 'bg-[#F7F5EF] text-[#697871]'
                      }`}
                    >
                      <PenTool className="h-3 w-3" />
                      Menulis: {writeDone ? 'Tuntas' : 'Belum'}
                    </span>
                    {quizScore !== undefined && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#FAEDE2] px-2 py-1 font-mono font-semibold text-[#8F3F0C]">
                        Kuis: {quizScore}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Progress & Open Button */}
                <div className="flex shrink-0 flex-row items-center justify-between gap-4 border-t border-[#ECE7DC] pt-4 lg:w-48 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
                  <div className="w-32 lg:w-full">
                    <div className="flex items-center justify-between font-mono text-xs tabular-nums text-[#4B5A53]">
                      <span>Penguasaan</span>
                      <span className="font-semibold text-[#17211D]">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EAE5D9]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: levelMeta.color }}
                      />
                    </div>
                  </div>

                  {isLocked ? (
                    <div className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#B8B09E] bg-[#FAF9F5] px-4 py-2.5 text-xs font-semibold text-[#697871] lg:w-full">
                      <Lock className="h-3.5 w-3.5" />
                      <span>Terkunci</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenUnit(unit.id)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17523F] lg:w-full"
                    >
                      <span>{pct > 0 ? 'Lanjutkan' : 'Pelajari Unit'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
