import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { AudioSettings, MistakeRecord } from '../types/curriculum';
import { QuizEngine } from './QuizEngine';

interface MistakeBankViewProps {
  mistakes: MistakeRecord[];
  audioSettings: AudioSettings;
  onResolveMistakes: (questionIds: string[]) => void;
  onDeleteMistake: (questionId: string) => void;
  onClearAllMistakes: () => void;
}

export const MistakeBankView: React.FC<MistakeBankViewProps> = ({
  mistakes,
  audioSettings,
  onResolveMistakes,
  onDeleteMistake,
  onClearAllMistakes,
}) => {
  const [retryMode, setRetryMode] = React.useState(false);
  const [skillFilter, setSkillFilter] = React.useState<string>('all');

  const filtered = React.useMemo(() => {
    if (skillFilter === 'all') return mistakes;
    return mistakes.filter((m) => m.question.skill === skillFilter);
  }, [mistakes, skillFilter]);

  const skillCounts = React.useMemo(() => {
    const map: Record<string, number> = {};
    for (const m of mistakes) {
      map[m.question.skill] = (map[m.question.skill] || 0) + 1;
    }
    return map;
  }, [mistakes]);

  if (retryMode && filtered.length > 0) {
    return (
      <div className="animate-panel mx-auto max-w-5xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-5">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-[#17211D]">
              Sesi Ulang Khusus Bank Kesalahan ({filtered.length} Soal)
            </h1>
            <p className="mt-0.5 text-xs text-[#4B5A53]">
              Setiap soal yang berhasil Anda jawab BENAR di sesi ini akan otomatis ditandai tuntas dan dihapus dari Bank Kesalahan (+15 XP/soal)!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRetryMode(false)}
            className="rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-4 py-2 text-xs font-semibold text-[#17211D]"
          >
            Kembali ke Daftar Kesalahan
          </button>
        </div>

        <div className="rounded-xl border border-[#DFD9CB] bg-white p-6">
          <QuizEngine
            key={`retry-${filtered.map((m) => m.question.id).join('-')}`}
            questions={filtered.map((m) => m.question)}
            audioSettings={audioSettings}
            submitLabel="Periksa & Bersihkan Soal yang Benar"
            onComplete={(res) => {
              if (res.correctQuestionIds.length > 0) {
                onResolveMistakes(res.correctQuestionIds);
              }
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-panel mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
            Bank Kesalahan Otomatis (Mistake Notebook)
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#4B5A53]">
            Setiap jawaban salah dari Kuis Unit, Bacaan, Ujian CEFR, IELTS, maupun TOEFL ITP otomatis dikumpulkan di sini. Mengulang khusus soal yang pernah salah adalah jalan tercepat menutup celah kelemahan Anda!
          </p>
        </div>

        {mistakes.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setRetryMode(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C8641E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
            >
              <Play className="h-4 w-4" />
              Latih Ulang Semua ({filtered.length} Soal)
            </button>
            <button
              type="button"
              onClick={onClearAllMistakes}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#697871] hover:border-[#B53227] hover:text-[#B53227]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Bersihkan
            </button>
          </div>
        )}
      </div>

      {mistakes.length === 0 ? (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E4F2EC] text-[#1C6B4E]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#17211D]">
            Bank Kesalahan Anda Bersih (0 Soal)!
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-[#4B5A53]">
            Belum ada kesalahan yang tersisa untuk diulang. Setiap kali Anda salah menjawab soal di Kuis Unit, Ujian CEFR, atau IELTS/TOEFL, soalnya akan otomatis muncul di sini lengkap dengan pembahasannya.
          </p>
        </section>
      ) : (
        <>
          {/* Skill Filter Bar */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSkillFilter('all')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                skillFilter === 'all'
                  ? 'bg-[#0F3D2E] text-white'
                  : 'border border-[#DFD9CB] bg-white text-[#32423B]'
              }`}
            >
              Semua ({mistakes.length})
            </button>
            {(['grammar', 'vocabulary', 'reading', 'listening'] as const).map((sk) =>
              skillCounts[sk] ? (
                <button
                  key={sk}
                  type="button"
                  onClick={() => setSkillFilter(sk)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold uppercase ${
                    skillFilter === sk
                      ? 'bg-[#0F3D2E] text-white'
                      : 'border border-[#DFD9CB] bg-white text-[#32423B]'
                  }`}
                >
                  {sk} ({skillCounts[sk]})
                </button>
              ) : null
            )}
          </div>

          <div className="space-y-3">
            {filtered.map((m) => (
              <article
                key={m.question.id}
                className="rounded-xl border border-[#DFD9CB] bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="rounded bg-[#FAE8E6] px-2 py-0.5 font-semibold text-[#8F241B]">
                        <AlertTriangle className="mr-1 inline h-3 w-3" />
                        Salah {m.missCount}x
                      </span>
                      <span className="rounded bg-[#EFECE3] px-2 py-0.5 uppercase text-[#4B5A53]">
                        {m.question.skill}
                      </span>
                      <span className="text-[#697871]">
                        Sumber: {m.sourceLabel} · {m.lastMissedDate}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-[#17211D]">
                      {m.question.prompt}
                    </p>
                    <div className="text-xs text-[#144B37]">
                      <strong>Jawaban benar: </strong>
                      <span className="font-mono font-semibold">{m.question.answer}</span>
                    </div>
                    <p className="rounded-lg bg-[#FAF9F5] p-3 text-xs leading-relaxed text-[#4B5A53]">
                      <strong className="text-[#17211D]">Pembahasan: </strong>
                      {m.question.explanationId}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteMistake(m.question.id)}
                    aria-label="Hapus dari bank kesalahan"
                    className="shrink-0 rounded-md p-2 text-[#697871] hover:bg-[#E4F2EC] hover:text-[#1C6B4E]"
                    title="Tandai sudah paham & hapus"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
