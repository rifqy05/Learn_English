import React from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Database,
  GraduationCap,
  Layers,
  MessageCircle,
  Sparkles,
  Sprout,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_UNITS, LEVELS_META } from '../data';
import type { CefrLevelId, LearningUnit, UserProgress } from '../types/curriculum';
import { addDaysIso, getTodayIso } from '../utils/srs';
import type { ActiveRoute } from './SidebarNav';

interface DashboardViewProps {
  progress: UserProgress;
  dueSrsCount: number;
  totalSrsCount: number;
  onOpenUnit: (unitId: string) => void;
  onNavigate: (route: ActiveRoute) => void;
  onOpenReferenceTab: (tab: 'ipa' | 'tenses' | 'verbs' | 'dictionary' | 'sources') => void;
  onStartPlacement: () => void;
  onSelectLevel: (level: CefrLevelId) => void;
}

export function computeUnitCompletion(unit: LearningUnit, progress: UserProgress): number {
  let points = 0;
  const totalCanDo = unit.canDoGoals.length;
  const doneCanDo = unit.canDoGoals.filter((c) => progress.checkedCanDoIds.includes(c.id)).length;
  if (totalCanDo > 0) points += (doneCanDo / totalCanDo) * 25;
  if (progress.completedReadingIds.includes(unit.reading.id)) points += 25;
  const doneSpeaking = unit.speaking.filter((s) => progress.completedSpeakingIds.includes(s.id)).length;
  if (unit.speaking.length > 0) points += (doneSpeaking / unit.speaking.length) * 15;
  if (progress.completedWritingUnitIds.includes(unit.id)) points += 15;
  const quizScore = progress.unitQuizScores[unit.id] ?? 0;
  points += (Math.min(100, quizScore) / 100) * 20;
  return Math.round(points);
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  dueSrsCount,
  totalSrsCount,
  onOpenUnit,
  onNavigate,
  onOpenReferenceTab,
  onStartPlacement,
  onSelectLevel,
}) => {
  // Find recommended next unit based on placementLevel or first incomplete unit
  const recommendedUnit = React.useMemo(() => {
    if (progress.placementLevel) {
      const levelUnits = ALL_UNITS.filter((u) => u.level === progress.placementLevel);
      const firstIncompleteInLevel = levelUnits.find(
        (u) => computeUnitCompletion(u, progress) < 85
      );
      if (firstIncompleteInLevel) return firstIncompleteInLevel;
    }
    return (
      ALL_UNITS.find((u) => computeUnitCompletion(u, progress) < 85) || ALL_UNITS[0]
    );
  }, [progress]);

  const totalMastery = React.useMemo(() => {
    const sum = ALL_UNITS.reduce((acc, u) => acc + computeUnitCompletion(u, progress), 0);
    return Math.round(sum / ALL_UNITS.length);
  }, [progress]);

  const levelMasteries = React.useMemo(() => {
    return LEVELS_META.map((meta) => {
      const units = ALL_UNITS.filter((u) => u.level === meta.id);
      const avg =
        units.length === 0
          ? 0
          : Math.round(
              units.reduce((acc, u) => acc + computeUnitCompletion(u, progress), 0) /
                units.length
            );
      const examPassed = progress.examAttempts.some(
        (a) => a.examId === `exam-${meta.id.toLowerCase()}` && a.passed
      );
      return { meta, avg, unitCount: units.length, examPassed };
    });
  }, [progress]);

  const nextUnitPercent = computeUnitCompletion(recommendedUnit, progress);

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-8">
      {/* Primary Action Workbench */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-center">
          <div>
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#17211D] md:text-4xl">
              Jalur Lengkap Bahasa Inggris dari Nol Mutlak hingga Penguasaan Penuh
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#4B5A53]">
              Dirancang dengan sistem <strong className="font-semibold text-[#17211D]">Can-Do seperti Irodori</strong>, dipadukan standar resmi{' '}
              <strong className="font-semibold text-[#17211D]">British Council CEFR (Pre-A1 → C2)</strong> dan korpus kosakata inti{' '}
              <strong className="font-semibold text-[#17211D]">NGSL 2.800 kata</strong>. Setiap unit lengkap berisi tata bahasa, audio US/UK, bacaan klik-terjemah, latihan bicara &amp; dikte, analisis tulisan, hingga ujian sertifikasi.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('zero-start')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C8641E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AE5415]"
              >
                <Sprout className="h-4 w-4" />
                <span>Mulai dari Nol (Rencana 30 Hari &amp; A–Z)</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenUnit(recommendedUnit.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-5 py-3 text-sm font-semibold text-[#FAF8F2] transition-colors hover:bg-[#17523F]"
              >
                <span>
                  {nextUnitPercent > 0 ? 'Lanjutkan' : 'Buka'}: {recommendedUnit.code}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onStartPlacement}
                className="inline-flex items-center gap-2 rounded-lg border border-[#0F3D2E] bg-white px-4 py-3 text-sm font-semibold text-[#0F3D2E] transition-colors hover:bg-[#EFECE3]"
              >
                <Compass className="h-4 w-4" />
                <span>
                  {progress.placementLevel
                    ? `Level: ${progress.placementLevel} (Ulangi Tes)`
                    : 'Tes Penempatan CEFR'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Panel: Current Active Unit Focus (tonal split, no nested border) */}
          <div className="rounded-xl bg-[#F4F1E8] p-5">
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-[#0F3D2E] px-2.5 py-1 font-mono text-xs font-semibold text-[#F2EFE7]">
                {recommendedUnit.code}
              </span>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#4B5A53]">
                {nextUnitPercent}% tuntas
              </span>
            </div>

            <h2 className="mt-3 font-serif text-xl font-semibold text-[#17211D]">
              {recommendedUnit.titleEn}
            </h2>
            <p className="mt-1 text-sm text-[#4B5A53]">{recommendedUnit.titleId}</p>

            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E3DDD0]">
              <div
                className="h-full rounded-full bg-[#C8641E] transition-all duration-300"
                style={{ width: `${Math.max(4, nextUnitPercent)}%` }}
              />
            </div>

            <ul className="mt-4 space-y-1.5 text-xs text-[#4B5A53]">
              {recommendedUnit.canDoGoals.slice(0, 3).map((goal) => {
                const checked = progress.checkedCanDoIds.includes(goal.id);
                return (
                  <li key={goal.id} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        checked ? 'text-[#1C6B4E]' : 'text-[#A69F8E]'
                      }`}
                    />
                    <span>{goal.idText}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Signature Move: CEFR Mastery Transit Spine (Pre-A1 → C2) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
              Peta Penguasaan CEFR (Pre-A1 sampai C2)
            </h2>
            <p className="mt-1 text-sm text-[#4B5A53]">
              Klik tingkat mana saja untuk langsung membuka seluruh unit belajar, bacaan, dan ujian tingkat tersebut.
            </p>
          </div>
          <div className="font-mono text-sm font-semibold tabular-nums text-[#0F3D2E]">
            Progres Global: {totalMastery}%
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {levelMasteries.map(({ meta, avg, unitCount, examPassed }) => (
            <button
              key={meta.id}
              type="button"
              onClick={() => {
                onSelectLevel(meta.id);
                onNavigate('curriculum');
              }}
              className="group flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-3.5 text-left transition-colors hover:border-[#0F3D2E]"
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="rounded px-2 py-0.5 font-mono text-xs font-bold text-white"
                    style={{ backgroundColor: meta.color }}
                  >
                    {meta.id}
                  </span>
                  {examPassed && (
                    <span
                      title="Lulus ujian sertifikasi level ini"
                      className="text-[#1C6B4E]"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                  )}
                </div>
                <div className="mt-2.5 text-xs font-semibold leading-snug text-[#17211D] group-hover:text-[#0F3D2E]">
                  {meta.indonesianTitle}
                </div>
                <div className="mt-1 text-[11px] text-[#697871]">
                  {unitCount} unit lengkap
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-[#4B5A53]">
                  <span>Tuntas</span>
                  <span className="font-semibold text-[#17211D]">{avg}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5DFD2]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${avg}%`,
                      backgroundColor: meta.color,
                    }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Daily Study Action Strip — 4 High-Impact Mastery Labs */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('ngsl')}
          className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5 text-left transition-colors hover:border-[#0F3D2E]"
        >
          <div>
            <div className="flex items-center justify-between">
              <Database className="h-5 w-5 text-[#2D7A4D]" />
              <span className="rounded-full bg-[#E6F4EC] px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#1C6B4E]">
                3.764 kata
              </span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-[#17211D]">
              Korpus NGSL 2.801 + NAWL
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5A53]">
              Jelajahi 92% kosakata teks Inggris, analisis teks apa pun via Text Profiler, &amp; cek ukuran kosakata Anda.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D2E]">
            Buka brankas NGSL <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('fluency')}
          className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5 text-left transition-colors hover:border-[#C8641E]"
        >
          <div>
            <div className="flex items-center justify-between">
              <Zap className="h-5 w-5 text-[#C8641E]" />
              <span className="rounded-full bg-[#FAEDE2] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#8F3F0C]">
                4 Latihan Aktif
              </span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-[#17211D]">
              Gym Kefasihan &amp; Telinga
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5A53]">
              Pelatih telinga Minimal Pairs, teknik bicara 4-3-2 anti-gagap, tambang kalimat nyata, &amp; drill Irregular Verbs.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D2E]">
            Mulai latihan refleks <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('ielts-toefl')}
          className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5 text-left transition-colors hover:border-[#0F3D2E]"
        >
          <div>
            <div className="flex items-center justify-between">
              <Trophy className="h-5 w-5 text-[#7A2E52]" />
              <span className="rounded-full bg-[#F6E8EF] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#7A2E52]">
                Band 4–9 · 677
              </span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-[#17211D]">
              Simulator IELTS &amp; TOEFL ITP
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5A53]">
              Simulasi lengkap IELTS 4 keahlian (+penilai esai otomatis berbasis NAWL) &amp; tes TOEFL ITP skala 310–677.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D2E]">
            Buka simulator ujian <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('srs')}
          className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5 text-left transition-colors hover:border-[#0F3D2E]"
        >
          <div>
            <div className="flex items-center justify-between">
              <Layers className="h-5 w-5 text-[#0F3D2E]" />
              <span className="rounded-full bg-[#EFECE3] px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#0F3D2E]">
                {dueSrsCount} jatuh tempo
              </span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-[#17211D]">
              Kartu Memori SRS ({totalSrsCount})
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5A53]">
              Algoritma SM-2 menjadwalkan kosakata kurikulum &amp; kalimat tambangan tepat sebelum kurva lupa turun.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D2E]">
            Ulas kartu sekarang <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>
      </section>

      {/* 14-Day Study Consistency Strip + Quick Reference Links */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#17211D]">
              Jejak Konsistensi 14 Hari Terakhir
            </h2>
            <p className="text-xs text-[#4B5A53]">
              Target harian: {progress.dailyGoalMinutes} menit · Hari ini tercatat{' '}
              <strong className="font-mono text-[#0F3D2E]">{progress.dailyMinutesToday} menit</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('ai-tutor')}
              className="rounded-lg bg-[#C8641E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
            >
              Tutor AI Bebas
            </button>
            <button
              type="button"
              onClick={() => onNavigate('real-fast')}
              className="rounded-lg border border-[#0F3D2E] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F3D2E] hover:bg-[#EFECE3]"
            >
              Real Fast English
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mistakes')}
              className="rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3 py-1.5 text-xs font-semibold text-[#17211D] hover:border-[#B53227]"
            >
              Bank Kesalahan ({progress.mistakeBank?.length || 0})
            </button>
            <button
              type="button"
              onClick={() => onNavigate('roleplay')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8641E] bg-[#FAEDE2] px-3 py-1.5 text-xs font-semibold text-[#8F3F0C] hover:bg-[#F3D7BE]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Roleplay (5)
            </button>
            <button
              type="button"
              onClick={() => onOpenReferenceTab('ipa')}
              className="rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3 py-1.5 text-xs font-semibold text-[#0F3D2E] hover:border-[#0F3D2E]"
            >
              44 Bunyi IPA
            </button>
            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#17523F]"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              7 Ujian CEFR
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-2 sm:grid-cols-14">
          {Array.from({ length: 14 }, (_, idx) => {
            const iso = addDaysIso(getTodayIso(), idx - 13);
            const mins =
              iso === getTodayIso()
                ? Math.max(progress.dailyMinutesToday, progress.dailyActivityLog?.[iso] || 0)
                : progress.dailyActivityLog?.[iso] || 0;
            const bg =
              mins >= progress.dailyGoalMinutes
                ? 'bg-[#0F3D2E] text-white'
                : mins >= 10
                ? 'bg-[#5FA386] text-white'
                : mins > 0
                ? 'bg-[#C8E4D6] text-[#0F3D2E]'
                : 'bg-[#F2EFE7] text-[#697871]';
            return (
              <div
                key={iso}
                title={`${iso}: ${mins} menit belajar`}
                className={`flex flex-col items-center justify-center rounded-lg py-2 font-mono text-[10px] tabular-nums ${bg}`}
              >
                <span>{iso.slice(8)}</span>
                <span className="font-semibold">{mins}m</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daily Routine Prescription (Irodori Discipline Blueprint) */}
      <section className="rounded-xl border border-[#DFD9CB] bg-[#EFECE3] p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#17211D]">
              <Sparkles className="h-5 w-5 text-[#C8641E]" />
              Ritual Harian 45 Menit Anti-Gagal (Aturan 80/20)
            </h2>
            <p className="mt-1 text-sm text-[#4B5A53]">
              Kunci keberhasilan belajar mandiri memakai website sendiri adalah disiplin memakai waktunya untuk{' '}
              <strong className="text-[#17211D]">menggunakan bahasa</strong>, bukan sekadar membaca teori pasif:
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#0F3D2E]">
            <BookOpenCheck className="h-4 w-4 text-[#1C6B4E]" />
            <span>{progress.completedReadingIds.length}/{ALL_UNITS.length} bacaan tuntas</span>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              time: '10 menit',
              title: '1. Ulasan SRS Pagi',
              body: 'Selesaikan seluruh kartu jatuh tempo di tab Kartu Memori sambil mengucapkan tiap kata keras-keras.',
            },
            {
              time: '15 menit',
              title: '2. Grammar & Bacaan Audio',
              body: 'Pelajari 1 konsep tata bahasa, lalu dengarkan bacaan unit sambil mengklik kata asing untuk masuk ke SRS.',
            },
            {
              time: '10 menit',
              title: '3. Shadowing & Dikte',
              body: 'Tirukan intonasi audio di Lab Bicara, lalu uji ketajaman telinga dengan mengetik ulang kalimat di mode Dikte.',
            },
            {
              time: '10 menit',
              title: '4. Menulis & Kuis Unit',
              body: 'Tulis 1 paragraf di Lab Menulis (cek otomatis jebakan bahasa Indonesia!) lalu kunci pemahaman lewat Kuis Unit.',
            },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-lg border border-[#DFD9CB] bg-white p-4"
            >
              <span className="font-mono text-xs font-semibold text-[#C8641E]">
                {step.time}
              </span>
              <div className="mt-1 text-sm font-semibold text-[#17211D]">
                {step.title}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5A53]">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
