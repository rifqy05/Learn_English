import React from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { getLevelMeta, LEVEL_EXAMS, PLACEMENT_EXAM } from '../data';
import type {
  AudioSettings,
  CefrLevelId,
  ExamAttempt,
  ExamDefinition,
  QuizQuestion,
} from '../types/curriculum';
import { QuizEngine } from './QuizEngine';

interface ExamCenterViewProps {
  audioSettings: AudioSettings;
  examAttempts: ExamAttempt[];
  placementLevel?: CefrLevelId;
  initialExamId?: string | null;
  onClearInitialExam: () => void;
  onRecordExamAttempt: (attempt: ExamAttempt) => void;
  onRecordMistakes?: (wrong: QuizQuestion[], sourceLabel: string) => void;
  onJumpToLevel: (level: CefrLevelId) => void;
}

function estimatePlacementLevel(correctCount: number): CefrLevelId {
  if (correctCount <= 2) return 'Pre-A1';
  if (correctCount <= 4) return 'A1';
  if (correctCount <= 6) return 'A2';
  if (correctCount <= 8) return 'B1';
  if (correctCount <= 10) return 'B2';
  if (correctCount <= 12) return 'C1';
  return 'C2';
}

export const ExamCenterView: React.FC<ExamCenterViewProps> = ({
  audioSettings,
  examAttempts,
  placementLevel,
  initialExamId,
  onClearInitialExam,
  onRecordExamAttempt,
  onRecordMistakes,
  onJumpToLevel,
}) => {
  const allExams: ExamDefinition[] = React.useMemo(
    () => [PLACEMENT_EXAM, ...LEVEL_EXAMS],
    []
  );

  const [activeExamId, setActiveExamId] = React.useState<string | null>(
    initialExamId || null
  );
  const [secondsLeft, setSecondsLeft] = React.useState<number>(0);
  const [lastResult, setLastResult] = React.useState<ExamAttempt | null>(null);

  React.useEffect(() => {
    if (initialExamId) {
      setActiveExamId(initialExamId);
      setLastResult(null);
      onClearInitialExam();
    }
  }, [initialExamId, onClearInitialExam]);

  const activeExam = React.useMemo(
    () => allExams.find((e) => e.id === activeExamId) || null,
    [allExams, activeExamId]
  );

  // Start countdown when entering an exam
  React.useEffect(() => {
    if (!activeExam) return;
    setSecondsLeft(activeExam.durationMinutes * 60);
    setLastResult(null);
  }, [activeExam]);

  React.useEffect(() => {
    if (!activeExam || lastResult || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, lastResult, secondsLeft]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (activeExam) {
    const isPlacement = activeExam.level === 'Placement';
    return (
      <div className="animate-panel mx-auto max-w-5xl space-y-6">
        {/* Exam Top Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DFD9CB] bg-white p-5">
          <div>
            <button
              type="button"
              onClick={() => setActiveExamId(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D2E] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Daftar Ujian
            </button>
            <h1 className="mt-2 font-serif text-2xl font-semibold text-[#17211D]">
              {activeExam.title}
            </h1>
            <p className="mt-0.5 text-xs text-[#4B5A53]">{activeExam.subtitleId}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-4 py-2 text-right">
              <div className="text-[11px] text-[#697871]">Sisa Waktu</div>
              <div
                className={`font-mono text-lg font-bold tabular-nums ${
                  secondsLeft < 120 ? 'text-[#B53227]' : 'text-[#0F3D2E]'
                }`}
              >
                {formatTimer(secondsLeft)}
              </div>
            </div>
          </div>
        </div>

        {/* Result Banner & Certificate / Placement Recommendation */}
        {lastResult && (
          <section
            className={`rounded-xl border p-6 ${
              isPlacement
                ? 'border-[#0F3D2E] bg-[#E4F2EC]'
                : lastResult.passed
                ? 'border-[#1C6B4E] bg-[#E4F2EC]'
                : 'border-[#C8641E] bg-[#FAEDE2]'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide text-[#0F3D2E]">
                  <ShieldCheck className="h-4 w-4" />
                  {isPlacement
                    ? 'Hasil Diagnosis Level CEFR Anda'
                    : lastResult.passed
                    ? `Sertifikat Lulus CEFR ${activeExam.level} Diterbitkan`
                    : `Belum Mencapai Ambang Lulus (${activeExam.passScorePercent}%)`}
                </div>

                {isPlacement && lastResult.estimatedLevel ? (
                  <>
                    <h2 className="mt-2 font-serif text-3xl font-bold text-[#17211D]">
                      Rekomendasi Mulai: Level {lastResult.estimatedLevel}
                    </h2>
                    <p className="mt-1.5 max-w-xl text-sm text-[#32423B]">
                      Skor tes penempatan Anda adalah{' '}
                      <strong className="font-mono">{lastResult.scorePercent}%</strong>.
                      Kami menyarankan Anda mulai dari level{' '}
                      <strong>{lastResult.estimatedLevel}</strong> — atau tetap mulai dari{' '}
                      <strong>Pre-A1</strong> bila ingin memperkokoh pelafalan dasar dari nol.
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="mt-2 font-serif text-3xl font-bold text-[#17211D] tabular-nums">
                      Nilai Akhir: {lastResult.scorePercent}%
                    </h2>
                    <p className="mt-1.5 text-sm text-[#32423B]">
                      {lastResult.passed
                        ? `Selamat! Anda lulus standar ${activeExam.level} (minimal ${activeExam.passScorePercent}%). Lencana kelulusan telah dicatat di profil Anda.`
                        : `Target kelulusan adalah ${activeExam.passScorePercent}%. Pelajari rincian keahlian dan pembahasan di bawah sebelum mengulang.`}
                    </p>
                  </>
                )}
              </div>

              {isPlacement && lastResult.estimatedLevel && (
                <button
                  type="button"
                  onClick={() => onJumpToLevel(lastResult.estimatedLevel!)}
                  className="rounded-lg bg-[#0F3D2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#17523F]"
                >
                  Buka Kurikulum Level {lastResult.estimatedLevel}
                </button>
              )}
            </div>

            {/* Skill Breakdown Bar Grid */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              {Object.entries(lastResult.skillBreakdown).map(([skill, stat]) => {
                const pct =
                  stat.total === 0 ? 0 : Math.round((stat.correct / stat.total) * 100);
                return (
                  <div
                    key={skill}
                    className="rounded-lg border border-[#C8DFD4] bg-white p-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase text-[#17211D]">
                        {skill}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-[#0F3D2E]">
                        {stat.correct}/{stat.total} ({pct}%)
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EAE5D9]">
                      <div
                        className="h-full rounded-full bg-[#0F3D2E]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Exam Reading Passage if present */}
        {activeExam.readingPassage && (
          <section className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-6">
            <div className="font-mono text-xs font-semibold uppercase tracking-wide text-[#0F3D2E]">
              Teks Bacaan Ujian (Reading Passage)
            </div>
            <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#17211D]">
              {activeExam.readingPassage.title}
            </h2>
            <div className="mt-3 space-y-3">
              {activeExam.readingPassage.paragraphs.map((p, idx) => (
                <p key={idx} className="reading-prose text-[16px] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </section>
        )}

        {/* Questions Engine */}
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
          <QuizEngine
            key={activeExam.id}
            questions={activeExam.questions}
            audioSettings={audioSettings}
            submitLabel="Kumpulkan Ujian & Hitung Nilai"
            onComplete={(res) => {
              const estimatedLevel = isPlacement
                ? estimatePlacementLevel(res.correctCount)
                : undefined;
              const attempt: ExamAttempt = {
                examId: activeExam.id,
                scorePercent: res.scorePercent,
                passed: isPlacement
                  ? true
                  : res.scorePercent >= activeExam.passScorePercent,
                date: new Date().toISOString().slice(0, 10),
                skillBreakdown: res.skillBreakdown,
                estimatedLevel,
              };
              setLastResult(attempt);
              onRecordExamAttempt(attempt);
              if (res.wrongQuestions.length > 0) {
                onRecordMistakes?.(res.wrongQuestions, activeExam.title);
              }
            }}
          />
        </section>
      </div>
    );
  }

  // Overview Catalog of Exams
  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
          Pusat Ujian &amp; Sertifikasi CEFR
        </h1>
        <p className="mt-1 text-sm text-[#4B5A53]">
          Ukur titik awal lewat Tes Penempatan lalu taklukkan seluruh 7 ujian berjenjang (Pre-A1 sampai C2) lengkap dengan teks bacaan, audio listening, tata bahasa, dan skor per keahlian.
        </p>
      </div>

      {/* Placement Test Spotlight */}
      <section className="rounded-xl border border-[#0F3D2E] bg-[#0F3D2E] p-6 text-[#FAF8F2]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded bg-[#17523F] px-2.5 py-1 font-mono text-xs text-[#E5924E]">
              <Compass className="h-3.5 w-3.5" />
              Mulai dari Sini · {PLACEMENT_EXAM.questions.length} Soal · {PLACEMENT_EXAM.durationMinutes} Menit
            </div>
            <h2 className="mt-3 font-serif text-2xl font-semibold">
              {PLACEMENT_EXAM.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#C8DDD4]">
              {PLACEMENT_EXAM.subtitleId}
              {placementLevel && (
                <span className="ml-2 font-semibold text-[#F4B47B]">
                  (Hasil terakhir Anda: Level {placementLevel})
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveExamId(PLACEMENT_EXAM.id)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C8641E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AE5415]"
          >
            <Play className="h-4 w-4" />
            Mulai Tes Penempatan
          </button>
        </div>
      </section>

      {/* 7 CEFR Level Certification Exams */}
      <section className="grid gap-4 md:grid-cols-2">
        {LEVEL_EXAMS.map((exam) => {
          const meta = getLevelMeta(exam.level as CefrLevelId);
          const attemptsForExam = examAttempts.filter((a) => a.examId === exam.id);
          const bestAttempt = attemptsForExam.sort(
            (a, b) => b.scorePercent - a.scorePercent
          )[0];

          return (
            <article
              key={exam.id}
              className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded px-2.5 py-0.5 font-mono text-xs font-bold text-white"
                      style={{ backgroundColor: meta.color }}
                    >
                      CEFR {exam.level}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#697871]">
                      <Clock className="h-3.5 w-3.5" />
                      {exam.durationMinutes} mnt · {exam.questions.length} soal
                    </span>
                  </div>

                  {bestAttempt?.passed && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F2EC] px-2.5 py-0.5 text-xs font-semibold text-[#1C6B4E]">
                      <Award className="h-3.5 w-3.5" /> Lulus ({bestAttempt.scorePercent}%)
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-serif text-lg font-semibold text-[#17211D]">
                  {exam.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5A53]">
                  {exam.subtitleId}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#ECE7DC] pt-4">
                <div className="text-xs text-[#697871]">
                  {bestAttempt ? (
                    <span className="font-mono tabular-nums">
                      Skor terbaik: <strong className="text-[#17211D]">{bestAttempt.scorePercent}%</strong> · Ambang: {exam.passScorePercent}%
                    </span>
                  ) : (
                    <span>Ambang kelulusan: {exam.passScorePercent}%</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveExamId(exam.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  {bestAttempt ? 'Ulangi Ujian' : 'Mulai Ujian'}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Attempt History */}
      {examAttempts.length > 0 && (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-5">
          <h2 className="font-serif text-lg font-semibold text-[#17211D]">
            Riwayat Ujian Terakhir
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#DFD9CB] text-[#697871]">
                  <th className="py-2 pr-4 font-semibold">Tanggal</th>
                  <th className="py-2 pr-4 font-semibold">Ujian</th>
                  <th className="py-2 pr-4 font-semibold">Nilai</th>
                  <th className="py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {examAttempts
                  .slice()
                  .reverse()
                  .slice(0, 8)
                  .map((att, i) => {
                    const def = allExams.find((e) => e.id === att.examId);
                    return (
                      <tr
                        key={`${att.examId}-${i}`}
                        className="border-b border-[#F0ECE2] last:border-b-0"
                      >
                        <td className="py-2.5 pr-4 font-mono text-[#697871]">
                          {att.date}
                        </td>
                        <td className="py-2.5 pr-4 font-medium text-[#17211D]">
                          {def?.title || att.examId}
                        </td>
                        <td className="py-2.5 pr-4 font-mono font-bold tabular-nums text-[#17211D]">
                          {att.scorePercent}%
                        </td>
                        <td className="py-2.5">
                          {att.estimatedLevel ? (
                            <span className="rounded bg-[#E6F2F3] px-2 py-0.5 font-mono font-semibold text-[#2E6F73]">
                              Level {att.estimatedLevel}
                            </span>
                          ) : att.passed ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-[#1C6B4E]">
                              <CheckCircle2 className="h-3.5 w-3.5" /> Lulus
                            </span>
                          ) : (
                            <span className="font-semibold text-[#C8641E]">
                              Perlu Ulang
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
