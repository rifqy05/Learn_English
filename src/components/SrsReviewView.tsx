import React from 'react';
import {
  CheckCircle2,
  Eye,
  Layers,
  PlusCircle,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { ALL_VOCAB, LEVELS_META } from '../data';
import type {
  AudioSettings,
  CefrLevelId,
  SrsCardState,
  VocabItem,
} from '../types/curriculum';
import {
  getNextIntervalLabel,
  isCardDue,
  type SrsQuality,
} from '../utils/srs';
import { speakText } from '../utils/speech';

interface SrsReviewViewProps {
  srsCards: Record<string, SrsCardState>;
  savedCustomWords: VocabItem[];
  audioSettings: AudioSettings;
  onReviewCard: (vocabId: string, quality: SrsQuality) => void;
  onEnrollLevelVocab: (level: CefrLevelId) => void;
}

export const SrsReviewView: React.FC<SrsReviewViewProps> = ({
  srsCards,
  savedCustomWords,
  audioSettings,
  onReviewCard,
  onEnrollLevelVocab,
}) => {
  const [flipped, setFlipped] = React.useState(false);
  const [sessionReviewed, setSessionReviewed] = React.useState(0);

  const vocabMap = React.useMemo(() => {
    const map = new Map<string, VocabItem>();
    for (const v of ALL_VOCAB) map.set(v.id, v);
    for (const v of savedCustomWords) map.set(v.id, v);
    return map;
  }, [savedCustomWords]);

  const allEnrolled = React.useMemo(
    () =>
      Object.values(srsCards)
        .map((state) => ({ state, item: vocabMap.get(state.vocabId) }))
        .filter((x): x is { state: SrsCardState; item: VocabItem } => Boolean(x.item)),
    [srsCards, vocabMap]
  );

  const dueQueue = React.useMemo(
    () =>
      allEnrolled
        .filter((entry) => isCardDue(entry.state))
        .sort((a, b) => a.state.dueDate.localeCompare(b.state.dueDate)),
    [allEnrolled]
  );

  const current = dueQueue[0] || null;

  const handleGrade = React.useCallback(
    (quality: SrsQuality) => {
      if (!current) return;
      onReviewCard(current.state.vocabId, quality);
      setFlipped(false);
      setSessionReviewed((c) => c + 1);
    },
    [current, onReviewCard]
  );

  // Keyboard shortcuts: Space to flip, 1-4 to rate
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (!current) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (flipped) {
        if (e.key === '1') handleGrade(1);
        else if (e.key === '2') handleGrade(2);
        else if (e.key === '3') handleGrade(3);
        else if (e.key === '4') handleGrade(4);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current, flipped, handleGrade]);

  const masteredCount = allEnrolled.filter((e) => e.state.intervalDays >= 6).length;

  return (
    <div className="animate-panel mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
            Kartu Memori Berjeda (SRS SM-2)
          </h1>
          <p className="mt-1 text-sm text-[#4B5A53]">
            Seperti Anki yang terintegrasi langsung ke kurikulum: setiap kata dijadwalkan ulang tepat sebelum kurva lupa Anda turun. Pintasan keyboard: <kbd className="rounded border border-[#C8C0AE] bg-white px-1.5 py-0.5 font-mono text-[11px]">Spasi</kbd> balik kartu, <kbd className="rounded border border-[#C8C0AE] bg-white px-1.5 py-0.5 font-mono text-[11px]">1–4</kbd> nilai ingatan.
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          <div className="rounded-lg border border-[#DFD9CB] bg-white px-3.5 py-2">
            <span className="text-[#697871]">Jatuh tempo: </span>
            <strong className="text-[#C8641E]">{dueQueue.length}</strong>
          </div>
          <div className="rounded-lg border border-[#DFD9CB] bg-white px-3.5 py-2">
            <span className="text-[#697871]">Matang (≥6h): </span>
            <strong className="text-[#1C6B4E]">{masteredCount}</strong>
          </div>
          <div className="rounded-lg border border-[#DFD9CB] bg-white px-3.5 py-2">
            <span className="text-[#697871]">Total dek: </span>
            <strong className="text-[#17211D]">{allEnrolled.length}</strong>
          </div>
        </div>
      </div>

      {/* Main Flashcard Arena */}
      {current ? (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-6 md:p-8">
          <div className="flex items-center justify-between gap-2 text-xs text-[#697871]">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#0F3D2E] px-2 py-0.5 font-mono font-semibold text-white">
                {current.item.level}
              </span>
              <span className="font-mono">{current.item.pos}</span>
              {current.item.ngslBand && (
                <span className="font-mono">· {current.item.ngslBand}</span>
              )}
            </div>
            <span className="font-mono tabular-nums">
              Sesi ini: {sessionReviewed} kartu diulas
            </span>
          </div>

          <div className="my-8 flex flex-col items-center text-center">
            <div className="font-serif text-4xl font-bold tracking-[-0.02em] text-[#17211D] md:text-5xl">
              {current.item.word}
            </div>
            <div className="mt-2 font-mono text-base text-[#C8641E]">
              {current.item.ipa}
            </div>
            <button
              type="button"
              onClick={() => speakText(current.item.word, audioSettings)}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
            >
              <Volume2 className="h-4 w-4" />
              Putar Pelafalan ({audioSettings.accent === 'en-US' ? 'US' : 'UK'})
            </button>

            {!flipped ? (
              <div className="mt-8 w-full max-w-md border-t border-[#ECE7DC] pt-6">
                <p className="text-xs text-[#697871]">
                  Coba ingat arti bahasa Indonesia &amp; ucapkan satu contoh kalimat sebelum membuka jawaban.
                </p>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C8641E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#AE5415]"
                >
                  <Eye className="h-4 w-4" />
                  Tampilkan Arti &amp; Contoh (Spasi)
                </button>
              </div>
            ) : (
              <div className="animate-panel mt-7 w-full max-w-xl space-y-5 border-t border-[#ECE7DC] pt-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-[#697871]">
                    Arti Bahasa Indonesia
                  </div>
                  <div className="mt-1 font-serif text-2xl font-semibold text-[#0F3D2E]">
                    {current.item.meaningId}
                  </div>
                </div>

                <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4 text-left">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-serif text-base text-[#17211D]">
                      “{current.item.exampleEn}”
                    </p>
                    <button
                      type="button"
                      onClick={() => speakText(current.item.exampleEn, audioSettings)}
                      aria-label="Putar kalimat contoh"
                      className="shrink-0 rounded-md bg-[#0F3D2E] p-1.5 text-white hover:bg-[#17523F]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-[#4B5A53]">
                    {current.item.exampleId}
                  </p>
                </div>

                {/* SM-2 Rating Controls */}
                <div>
                  <div className="mb-2 text-xs text-[#697871]">
                    Seberapa cepat Anda mengingat kata ini?
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {(
                      [
                        { q: 1, label: 'Lupa (1)', bg: 'bg-[#FAE8E6] text-[#8F241B] border-[#B53227] hover:bg-[#F5D5D1]' },
                        { q: 2, label: 'Sulit (2)', bg: 'bg-[#FAEDE2] text-[#8F3F0C] border-[#C8641E] hover:bg-[#F3D9C2]' },
                        { q: 3, label: 'Ingat (3)', bg: 'bg-[#E4F2EC] text-[#144B37] border-[#1C6B4E] hover:bg-[#D2EAD9]' },
                        { q: 4, label: 'Sangat Mudah (4)', bg: 'bg-[#0F3D2E] text-white border-[#0F3D2E] hover:bg-[#17523F]' },
                      ] as const
                    ).map((btn) => (
                      <button
                        key={btn.q}
                        type="button"
                        onClick={() => handleGrade(btn.q)}
                        className={`rounded-lg border px-3 py-2.5 text-center transition-colors ${btn.bg}`}
                      >
                        <div className="text-xs font-semibold">{btn.label}</div>
                        <div className="mt-0.5 font-mono text-[10px] opacity-85">
                          {getNextIntervalLabel(current.state, btn.q)}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      ) : (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E4F2EC] text-[#1C6B4E]">
            {allEnrolled.length > 0 ? (
              <CheckCircle2 className="h-6 w-6" />
            ) : (
              <Layers className="h-6 w-6" />
            )}
          </div>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#17211D]">
            {allEnrolled.length > 0
              ? 'Semua Kartu Jatuh Tempo Hari Ini Selesai!'
              : 'Dek Kartu Memori Anda Masih Kosong'}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#4B5A53]">
            {allEnrolled.length > 0
              ? `Luar biasa! Anda sudah merapikan seluruh antrean SRS (${sessionReviewed} kartu diulas di sesi ini). Anda bisa memuat paket kosakata level berikutnya di bawah.`
              : 'Muat paket kosakata CEFR/NGSL siap pakai di bawah ini untuk langsung mulai latihan aktif, atau klik kata apa pun saat membaca unit.'}
          </p>
        </section>
      )}

      {/* Quick Deck Enroller by CEFR Level */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#17211D]">
              Muat Paket Kosakata CEFR ke Dek SRS
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5A53]">
              Aktifkan kumpulan kata inti per level agar langsung masuk jadwal ulasan SM-2 Anda.
            </p>
          </div>
          {sessionReviewed > 0 && (
            <button
              type="button"
              onClick={() => setSessionReviewed(0)}
              className="inline-flex items-center gap-1 text-xs text-[#697871] hover:text-[#17211D]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset hitung sesi
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS_META.map((lvl) => {
            const levelWords = ALL_VOCAB.filter((v) => v.level === lvl.id);
            const enrolledInLevel = levelWords.filter((v) => Boolean(srsCards[v.id])).length;
            const fullyAdded = levelWords.length > 0 && enrolledInLevel === levelWords.length;

            return (
              <div
                key={lvl.id}
                className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded px-2 py-0.5 font-mono text-xs font-bold text-white"
                      style={{ backgroundColor: lvl.color }}
                    >
                      {lvl.id}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#4B5A53]">
                      {enrolledInLevel}/{levelWords.length} kata
                    </span>
                  </div>
                  <div className="mt-2 text-xs font-semibold text-[#17211D]">
                    {lvl.indonesianTitle}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={fullyAdded}
                  onClick={() => onEnrollLevelVocab(lvl.id)}
                  className={`mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    fullyAdded
                      ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                      : 'bg-[#0F3D2E] text-white hover:bg-[#17523F]'
                  }`}
                >
                  {fullyAdded ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Sudah Aktif Semua
                    </>
                  ) : (
                    <>
                      <PlusCircle className="h-3.5 w-3.5" /> Muat {levelWords.length - enrolledInLevel} Kata Baru
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
