import React from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Volume2,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import type { AudioSettings, QuizQuestion } from '../types/curriculum';
import { normalizeCompareText, speakText } from '../utils/speech';

interface QuizEngineProps {
  questions: QuizQuestion[];
  audioSettings: AudioSettings;
  title?: string;
  submitLabel?: string;
  onComplete: (result: {
    scorePercent: number;
    correctCount: number;
    totalCount: number;
    skillBreakdown: Record<string, { correct: number; total: number }>;
    answers: Record<string, string>;
    wrongQuestions: QuizQuestion[];
    correctQuestionIds: string[];
  }) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  questions,
  audioSettings,
  title,
  submitLabel = 'Periksa & Simpan Skor',
  onComplete,
}) => {
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [scrambleState, setScrambleState] = React.useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = React.useState(false);

  // Shuffle scramble words deterministically per question
  const shuffledPools = React.useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const q of questions) {
      if (q.type === 'scramble' && q.scrambleWords) {
        const copy = [...q.scrambleWords];
        // Deterministic rotation/interleave so order isn't already solved
        copy.sort((a, b) => {
          const ka = a.toLowerCase().charCodeAt(0) + a.length * 7;
          const kb = b.toLowerCase().charCodeAt(0) + b.length * 7;
          return ka - kb;
        });
        if (copy.join(' ') === q.answer && copy.length > 1) {
          copy.reverse();
        }
        map[q.id] = copy;
      }
    }
    return map;
  }, [questions]);

  const isQuestionCorrect = (q: QuizQuestion, userVal: string | undefined): boolean => {
    if (!userVal) return false;
    const normUser = normalizeCompareText(userVal);
    if (normUser === normalizeCompareText(q.answer)) return true;
    if (q.acceptedAnswers) {
      return q.acceptedAnswers.some((acc) => normalizeCompareText(acc) === normUser);
    }
    return false;
  };

  const handleScramblePick = (qId: string, word: string, indexInRemaining: number) => {
    if (submitted) return;
    const current = scrambleState[qId] || [];
    const next = [...current, `${indexInRemaining}::${word}`];
    setScrambleState((prev) => ({ ...prev, [qId]: next }));
    const assembled = next.map((tok) => tok.split('::')[1]).join(' ');
    setAnswers((prev) => ({ ...prev, [qId]: assembled }));
  };

  const handleScrambleRemove = (qId: string, tokenIndex: number) => {
    if (submitted) return;
    const current = scrambleState[qId] || [];
    const next = current.filter((_, i) => i !== tokenIndex);
    setScrambleState((prev) => ({ ...prev, [qId]: next }));
    const assembled = next.map((tok) => tok.split('::')[1]).join(' ');
    setAnswers((prev) => ({ ...prev, [qId]: assembled }));
  };

  const handleSubmit = () => {
    const breakdown: Record<string, { correct: number; total: number }> = {};
    let correctCount = 0;
    const wrongQuestions: QuizQuestion[] = [];
    const correctQuestionIds: string[] = [];

    for (const q of questions) {
      const ok = isQuestionCorrect(q, answers[q.id]);
      if (ok) {
        correctCount += 1;
        correctQuestionIds.push(q.id);
      } else {
        wrongQuestions.push(q);
      }
      if (!breakdown[q.skill]) breakdown[q.skill] = { correct: 0, total: 0 };
      breakdown[q.skill].total += 1;
      if (ok) breakdown[q.skill].correct += 1;
    }

    const scorePercent =
      questions.length === 0 ? 0 : Math.round((correctCount / questions.length) * 100);
    setSubmitted(true);
    onComplete({
      scorePercent,
      correctCount,
      totalCount: questions.length,
      skillBreakdown: breakdown,
      answers,
      wrongQuestions,
      correctQuestionIds,
    });
  };

  const handleReset = () => {
    setAnswers({});
    setScrambleState({});
    setSubmitted(false);
  };

  const answeredCount = questions.filter((q) => Boolean(answers[q.id]?.trim())).length;
  const correctCount = submitted
    ? questions.filter((q) => isQuestionCorrect(q, answers[q.id])).length
    : 0;
  const scorePercent =
    submitted && questions.length > 0
      ? Math.round((correctCount / questions.length) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-xl font-semibold text-[#17211D]">{title}</h3>
          <span className="font-mono text-xs tabular-nums text-[#4B5A53]">
            Terjawab: {answeredCount}/{questions.length}
          </span>
        </div>
      )}

      {submitted && (
        <div
          className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5 ${
            scorePercent >= 75
              ? 'border-[#1C6B4E] bg-[#E4F2EC]'
              : 'border-[#C8641E] bg-[#FAEDE2]'
          }`}
        >
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-wide text-[#17211D]">
              Hasil Evaluasi
            </div>
            <div className="mt-1 font-serif text-2xl font-semibold text-[#17211D] tabular-nums">
              Skor Anda: {scorePercent}% ({correctCount} dari {questions.length} benar)
            </div>
            <p className="mt-1 text-sm text-[#32423B]">
              {scorePercent >= 75
                ? 'Sangat baik! Anda telah melampaui ambang kelulusan 75%. Cek pembahasan tiap nomor di bawah untuk memperkuat ingatan.'
                : 'Belum mencapai target 75%. Pelajari pembahasan bahasa Indonesia di setiap nomor salah lalu coba ulangi.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#17523F]"
          >
            <RotateCcw className="h-4 w-4" />
            Ulangi Latihan
          </button>
        </div>
      )}

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const userVal = answers[q.id] || '';
          const isCorrect = submitted ? isQuestionCorrect(q, userVal) : false;

          return (
            <div
              key={q.id}
              className={`rounded-xl border bg-white p-5 transition-colors ${
                submitted
                  ? isCorrect
                    ? 'border-[#1C6B4E]'
                    : 'border-[#B53227]'
                  : 'border-[#DFD9CB]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#0F3D2E]">
                  Soal {idx + 1} · {q.skill.toUpperCase()}
                </span>
                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      isCorrect
                        ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                        : 'bg-[#FAE8E6] text-[#B53227]'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Benar
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" /> Perlu Perbaikan
                      </>
                    )}
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-[#17211D]">
                {q.prompt}
              </p>

              {/* Listening Audio Button */}
              {q.audioText && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakText(q.audioText!, audioSettings)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                  >
                    <Volume2 className="h-4 w-4" />
                    Putar Audio Soal
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      speakText(q.audioText!, audioSettings, { rateOverride: 0.72 })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#F7F5EF] px-3 py-2 text-xs font-medium text-[#17211D] hover:border-[#0F3D2E]"
                  >
                    Versi Pelan (0.72x)
                  </button>
                </div>
              )}

              {/* MCQ / Listening / Error-Spot Options */}
              {(q.type === 'mcq' || q.type === 'listening' || q.type === 'error-spot') &&
                q.options && (
                  <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const selected = userVal === opt;
                      const isRightOpt = submitted && opt === q.answer;
                      const isWrongSelected = submitted && selected && opt !== q.answer;

                      let cls =
                        'border-[#DFD9CB] bg-[#FAF9F5] text-[#17211D] hover:border-[#0F3D2E] hover:bg-white';
                      if (!submitted && selected) {
                        cls = 'border-[#0F3D2E] bg-[#0F3D2E] text-white font-semibold';
                      } else if (isRightOpt) {
                        cls = 'border-[#1C6B4E] bg-[#E4F2EC] text-[#144B37] font-semibold';
                      } else if (isWrongSelected) {
                        cls = 'border-[#B53227] bg-[#FAE8E6] text-[#8F241B]';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

              {/* Fill in the Blank */}
              {q.type === 'fill' && (
                <div className="mt-3.5">
                  <input
                    type="text"
                    disabled={submitted}
                    value={userVal}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Ketik jawaban bahasa Inggris di sini..."
                    className="w-full max-w-md rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] px-3.5 py-2.5 font-mono text-sm text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
                  />
                </div>
              )}

              {/* Word Scramble */}
              {q.type === 'scramble' && shuffledPools[q.id] && (
                <div className="mt-3.5 space-y-3">
                  {/* Assembled zone */}
                  <div className="min-h-12 rounded-lg border border-dashed border-[#B8B09E] bg-[#FAF9F5] p-2.5">
                    {(scrambleState[q.id] || []).length === 0 ? (
                      <span className="text-xs text-[#697871]">
                        Klik potongan kata di bawah untuk menyusun kalimat...
                      </span>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {(scrambleState[q.id] || []).map((tok, tIdx) => (
                          <button
                            key={`${tok}-${tIdx}`}
                            type="button"
                            disabled={submitted}
                            onClick={() => handleScrambleRemove(q.id, tIdx)}
                            className="rounded-md bg-[#0F3D2E] px-2.5 py-1 text-sm font-medium text-white hover:bg-[#17523F]"
                          >
                            {tok.split('::')[1]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Available word bank */}
                  <div className="flex flex-wrap gap-1.5">
                    {shuffledPools[q.id].map((word, wIdx) => {
                      const tokenKey = `${wIdx}::${word}`;
                      const used = (scrambleState[q.id] || []).includes(tokenKey);
                      return (
                        <button
                          key={tokenKey}
                          type="button"
                          disabled={submitted || used}
                          onClick={() => handleScramblePick(q.id, word, wIdx)}
                          className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                            used
                              ? 'border-[#EAE5D9] bg-[#F2EFE8] text-[#B8B09E]'
                              : 'border-[#C8C0AE] bg-white text-[#17211D] hover:border-[#C8641E] hover:bg-[#FAEDE2]'
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Post-Submit Explanation */}
              {submitted && (
                <div className="mt-4 rounded-lg bg-[#F7F5EF] p-3.5 text-xs leading-relaxed text-[#32423B]">
                  {!isCorrect && (
                    <div className="mb-1 font-semibold text-[#144B37]">
                      Jawaban tepat:{' '}
                      <span className="font-mono">{q.answer}</span>
                    </div>
                  )}
                  {q.audioText && (
                    <div className="mb-1 italic text-[#4B5A53]">
                      Transkrip audio: “{q.audioText}”
                    </div>
                  )}
                  <div>
                    <strong className="text-[#17211D]">Pembahasan: </strong>
                    {q.explanationId}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex items-center justify-between rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4">
          <div className="text-xs text-[#4B5A53]">
            {answeredCount < questions.length
              ? `Masih ada ${questions.length - answeredCount} soal belum dijawab — Anda tetap bisa memeriksa kapan saja.`
              : 'Semua soal sudah terjawab! Klik tombol untuk melihat skor & pembahasan lengkap.'}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C8641E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AE5415]"
          >
            <span>{submitLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
