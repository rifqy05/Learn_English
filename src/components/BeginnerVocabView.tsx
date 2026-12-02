import React from 'react';
import {
  BookmarkPlus,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Ear,
  Headphones,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  Volume2,
} from 'lucide-react';
import {
  ALL_BEGINNER_VOCAB,
  BEGINNER_VOCAB_THEMES,
  type BeginnerVocabEntry,
  type BeginnerVocabTheme,
} from '../data/beginnerVocabPacks';
import type { AudioSettings, VocabItem } from '../types/curriculum';
import { playSfx } from '../utils/sfx';
import { speakText } from '../utils/speech';

interface BeginnerVocabViewProps {
  audioSettings: AudioSettings;
  masteredWords: string[];
  savedVocabIds: Set<string>;
  sfxEnabled: boolean;
  onToggleMasteredWord: (wordId: string) => void;
  onAddToSrs: (item: VocabItem) => void;
  onGainXp: (xp: number, message?: string) => void;
}

type VocabMode = 'cards' | 'quiz' | 'listen';

interface QuizRoundQuestion {
  entry: BeginnerVocabEntry;
  options: string[];
  correctOption: string;
}

function toVocabItem(entry: BeginnerVocabEntry): VocabItem {
  return {
    id: entry.id,
    word: entry.word,
    ipa: `/${entry.readHint}/`,
    readHint: entry.readHint,
    pos: entry.pos,
    meaningId: entry.meaningId,
    exampleEn: entry.exampleEn,
    exampleId: entry.exampleId,
    level: 'Pre-A1',
    unitId: `theme-${entry.themeId}`,
  };
}

function buildThemeQuizQuestions(
  theme: BeginnerVocabTheme,
  mode: 'quiz' | 'listen'
): QuizRoundQuestion[] {
  const pool = [...theme.words];
  const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, Math.min(8, pool.length));

  return shuffled.map((entry) => {
    const distractors = ALL_BEGINNER_VOCAB.filter(
      (w) => w.id !== entry.id && w.meaningId !== entry.meaningId
    )
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((w) => (mode === 'listen' ? w.meaningId : w.meaningId));

    const options = [entry.meaningId, ...distractors].sort(() => Math.random() - 0.5);
    return {
      entry,
      options,
      correctOption: entry.meaningId,
    };
  });
}

export const BeginnerVocabView: React.FC<BeginnerVocabViewProps> = ({
  audioSettings,
  masteredWords,
  savedVocabIds,
  sfxEnabled,
  onToggleMasteredWord,
  onAddToSrs,
  onGainXp,
}) => {
  const [selectedThemeId, setSelectedThemeId] = React.useState<string>(
    BEGINNER_VOCAB_THEMES[0].id
  );
  const [mode, setMode] = React.useState<VocabMode>('cards');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterState, setFilterState] = React.useState<'all' | 'unmastered' | 'mastered'>('all');

  // Quiz & Listening Match shared round state
  const [questions, setQuestions] = React.useState<QuizRoundQuestion[]>([]);
  const [qIndex, setQIndex] = React.useState(0);
  const [selectedAns, setSelectedAns] = React.useState<string | null>(null);
  const [score, setScore] = React.useState(0);
  const [combo, setCombo] = React.useState(0);
  const [roundDone, setRoundDone] = React.useState(false);

  const masteredSet = React.useMemo(() => new Set(masteredWords), [masteredWords]);
  const activeTheme = React.useMemo(
    () =>
      BEGINNER_VOCAB_THEMES.find((t) => t.id === selectedThemeId) ||
      BEGINNER_VOCAB_THEMES[0],
    [selectedThemeId]
  );

  const startPracticeRound = React.useCallback(
    (theme: BeginnerVocabTheme, nextMode: 'quiz' | 'listen') => {
      const qs = buildThemeQuizQuestions(theme, nextMode);
      setQuestions(qs);
      setQIndex(0);
      setSelectedAns(null);
      setScore(0);
      setCombo(0);
      setRoundDone(false);
      if (nextMode === 'listen' && qs[0]) {
        window.setTimeout(() => {
          speakText(qs[0].entry.word, audioSettings);
        }, 120);
      }
    },
    [audioSettings]
  );

  const handleSelectMode = (nextMode: VocabMode) => {
    setMode(nextMode);
    if (nextMode === 'quiz' || nextMode === 'listen') {
      startPracticeRound(activeTheme, nextMode);
    }
  };

  const handleSelectTheme = (theme: BeginnerVocabTheme) => {
    setSelectedThemeId(theme.id);
    setSearchQuery('');
    if (mode === 'quiz' || mode === 'listen') {
      startPracticeRound(theme, mode);
    }
  };

  const filteredWords = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeTheme.words.filter((w) => {
      const isMastered = masteredSet.has(w.id);
      if (filterState === 'mastered' && !isMastered) return false;
      if (filterState === 'unmastered' && isMastered) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.meaningId.toLowerCase().includes(q) ||
        w.readHint.toLowerCase().includes(q)
      );
    });
  }, [activeTheme, filterState, masteredSet, searchQuery]);

  const totalMasteredCount = masteredWords.length;
  const totalWordsCount = ALL_BEGINNER_VOCAB.length;
  const masteryPct = Math.round((totalMasteredCount / Math.max(1, totalWordsCount)) * 100);

  const handleAnswer = (opt: string) => {
    if (selectedAns !== null) return;
    const current = questions[qIndex];
    if (!current) return;
    setSelectedAns(opt);
    const isCorrect = opt === current.correctOption;

    if (isCorrect) {
      playSfx('correct', sfxEnabled);
      setScore((s) => s + 1);
      setCombo((c) => c + 1);
    } else {
      playSfx('wrong', sfxEnabled);
      setCombo(0);
    }
  };

  const handleNextQuestion = () => {
    const nextIdx = qIndex + 1;
    if (nextIdx >= questions.length) {
      setRoundDone(true);
      const reward = mode === 'listen' ? 30 : 25;
      const bonus = score >= Math.ceil(questions.length * 0.7) ? reward : 10;
      playSfx('quest', sfxEnabled);
      onGainXp(
        bonus,
        `Latihan tema "${activeTheme.titleId}" selesai! (+${bonus} XP)`
      );
      return;
    }
    setQIndex(nextIdx);
    setSelectedAns(null);
    if (mode === 'listen' && questions[nextIdx]) {
      window.setTimeout(() => {
        speakText(questions[nextIdx].entry.word, audioSettings);
      }, 120);
    }
  };

  const currentQuestion = questions[qIndex];

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#0F3D2E] p-6 text-white md:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#17523F] px-3 py-1 font-mono text-xs font-semibold text-[#F4B47B]">
              <Layers className="h-3.5 w-3.5" />
              Bank Kosakata Dasar Bertema · {totalWordsCount} Kata Harian
            </div>
            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white">
              Kuasai 500+ Kata Sehari-hari untuk Pemula
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#D2E2DB]">
              Dikelompokkan ke dalam 14 tema nyata lengkap dengan audio normal & pelan (`0.7x`), panduan cara baca Indonesia, contoh kalimat pendek, serta kuis cepat dan tebak suara.
            </p>
          </div>

          <div className="w-full rounded-xl bg-[#0A2B20] p-4 lg:w-72">
            <div className="flex items-center justify-between text-xs text-[#C8DDD4]">
              <span>Penguasaan Kosakata Dasar</span>
              <span className="font-mono font-bold text-[#F4B47B]">
                {totalMasteredCount}/{totalWordsCount}
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#184B3A]">
              <div
                className="h-full rounded-full bg-[#C8641E] transition-all"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
            <div className="mt-2 font-mono text-xs text-[#9CC0B2]">
              {masteryPct}% kata dasar sudah ditandai hafal
            </div>
          </div>
        </div>
      </section>

      {/* 14 Theme Selector Grid */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-lg font-semibold text-[#17211D]">
            Pilih Tema Kosakata ({BEGINNER_VOCAB_THEMES.length} Tema)
          </h2>
          <span className="text-xs text-[#4B5A53]">
            Klik tema lalu hafalkan kartu atau langsung uji dengan Kuis Kilat / Tebak Suara.
          </span>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {BEGINNER_VOCAB_THEMES.map((theme) => {
            const themeDone = theme.words.filter((w) => masteredSet.has(w.id)).length;
            const isSelected = theme.id === activeTheme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => handleSelectTheme(theme)}
                className={`rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#0F3D2E] text-white'
                    : 'bg-[#FAF9F5] text-[#17211D] hover:bg-[#EFECE3]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      isSelected
                        ? 'bg-[#184F3C] text-[#F4B47B]'
                        : 'bg-[#E8E2D5] text-[#4B5A53]'
                    }`}
                  >
                    {theme.levelTag}
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-[#C8DDD4]' : 'text-[#697871]'
                    }`}
                  >
                    {themeDone}/{theme.words.length}
                  </span>
                </div>
                <div className="mt-1.5 text-xs font-semibold leading-snug">
                  {theme.titleId}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Theme Workspace */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECE7DC] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#C8641E] px-2 py-0.5 font-mono text-xs font-bold text-white">
                {activeTheme.levelTag}
              </span>
              <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
                {activeTheme.titleId}
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#4B5A53]">{activeTheme.subtitleId}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectMode('cards')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                mode === 'cards'
                  ? 'bg-[#0F3D2E] text-white'
                  : 'bg-[#FAF9F5] text-[#32423B] hover:bg-[#EFECE3]'
              }`}
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              Kartu Belajar ({activeTheme.words.length})
            </button>
            <button
              type="button"
              onClick={() => handleSelectMode('quiz')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                mode === 'quiz'
                  ? 'bg-[#C8641E] text-white'
                  : 'bg-[#FAF9F5] text-[#32423B] hover:bg-[#EFECE3]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Kuis Kilat (8 Soal)
            </button>
            <button
              type="button"
              onClick={() => handleSelectMode('listen')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                mode === 'listen'
                  ? 'bg-[#C8641E] text-white'
                  : 'bg-[#FAF9F5] text-[#32423B] hover:bg-[#EFECE3]'
              }`}
            >
              <Headphones className="h-3.5 w-3.5" />
              Tebak Suara (8 Soal)
            </button>
          </div>
        </div>

        {/* MODE 1: CARDS */}
        {mode === 'cards' && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697871]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kata Inggris, arti Indonesia, atau cara baca..."
                  className="w-full rounded-lg border border-[#D8D1C2] bg-[#FAF9F5] py-2 pl-9 pr-3 text-sm text-[#17211D] outline-none focus:border-[#0F3D2E]"
                />
              </div>

              <div className="flex gap-1.5 rounded-lg bg-[#FAF9F5] p-1">
                {(
                  [
                    { id: 'all', label: 'Semua' },
                    { id: 'unmastered', label: 'Belum Hafal' },
                    { id: 'mastered', label: 'Sudah Hafal' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterState(f.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      filterState === f.id
                        ? 'bg-[#0F3D2E] text-white'
                        : 'text-[#4B5A53] hover:text-[#17211D]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredWords.length === 0 ? (
              <div className="rounded-xl bg-[#FAF9F5] p-8 text-center text-sm text-[#4B5A53]">
                Tidak ada kata yang cocok dengan filter pencarian ini.
              </div>
            ) : (
              <div className="grid gap-3.5 md:grid-cols-2">
                {filteredWords.map((entry) => {
                  const isMastered = masteredSet.has(entry.id);
                  const inSrs = savedVocabIds.has(entry.id);
                  return (
                    <div
                      key={entry.id}
                      className={`flex flex-col justify-between rounded-xl p-4 transition-colors ${
                        isMastered ? 'bg-[#ECF6F1]' : 'bg-[#FAF9F5]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="font-serif text-xl font-semibold text-[#17211D]">
                                {entry.word}
                              </span>
                              <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#8F3F0C]">
                                Baca: {entry.readHint}
                              </span>
                              <span className="font-mono text-[11px] text-[#697871]">
                                {entry.pos}
                              </span>
                            </div>
                            <div className="mt-1 text-base font-semibold text-[#0F3D2E]">
                              {entry.meaningId}
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => speakText(entry.word, audioSettings)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0F3D2E] hover:bg-[#E4F2EC]"
                              title="Dengar kecepatan normal"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                speakText(entry.word, { ...audioSettings, rate: 0.68 })
                              }
                              className="inline-flex h-8 items-center justify-center rounded-lg bg-white px-2 font-mono text-[11px] font-bold text-[#8F3F0C] hover:bg-[#FAEDE2]"
                              title="Dengar pelan (0.7x)"
                            >
                              0.7x
                            </button>
                          </div>
                        </div>

                        <div className="mt-3 rounded-lg bg-white/85 px-3 py-2 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-[#17211D]">
                              {entry.exampleEn}
                            </span>
                            <button
                              type="button"
                              onClick={() => speakText(entry.exampleEn, audioSettings)}
                              className="shrink-0 text-[#0F3D2E] hover:text-[#C8641E]"
                              title="Dengarkan contoh kalimat"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="mt-0.5 text-[#4B5A53]">{entry.exampleId}</div>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onToggleMasteredWord(entry.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isMastered
                              ? 'bg-[#0F3D2E] text-white'
                              : 'bg-white text-[#32423B] hover:bg-[#E8E2D5]'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {isMastered ? 'Sudah Hafal' : 'Tandai Hafal'}
                        </button>

                        <button
                          type="button"
                          disabled={inSrs}
                          onClick={() => onAddToSrs(toVocabItem(entry))}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            inSrs
                              ? 'bg-[#DDF0E7] text-[#1C6B4E]'
                              : 'bg-white text-[#0F3D2E] hover:bg-[#EFECE3]'
                          }`}
                        >
                          {inSrs ? (
                            <>
                              <Check className="h-3.5 w-3.5" /> Tersimpan di SRS
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="h-3.5 w-3.5" /> + Kartu SRS
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* MODE 2 & 3: QUICK QUIZ & LISTENING MATCH */}
        {(mode === 'quiz' || mode === 'listen') && (
          <div className="mt-5">
            {roundDone ? (
              <div className="rounded-xl bg-[#FAF9F5] p-6 text-center">
                <Trophy className="mx-auto h-10 w-10 text-[#C8641E]" />
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#17211D]">
                  Ronde Selesai! Skor: {score}/{questions.length}
                </h3>
                <p className="mt-1 text-sm text-[#4B5A53]">
                  Tema <strong>{activeTheme.titleId}</strong> —{' '}
                  {score >= Math.ceil(questions.length * 0.7)
                    ? 'Mantap! Ingatan kosakatamu makin kuat.'
                    : 'Bagus untuk pemanasan! Ulangi sekali lagi supaya 100% nempel.'}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => startPracticeRound(activeTheme, mode)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C8641E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
                  >
                    <RotateCcw className="h-4 w-4" /> Main Lagi (Acak Baru)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('cards')}
                    className="rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F]"
                  >
                    Kembali ke Daftar Kata
                  </button>
                </div>
              </div>
            ) : currentQuestion ? (
              <div className="rounded-xl bg-[#FAF9F5] p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#4B5A53]">
                    Soal {qIndex + 1} dari {questions.length}
                  </span>
                  <div className="flex items-center gap-3 font-mono">
                    <span className="rounded bg-white px-2.5 py-1 font-semibold text-[#0F3D2E]">
                      Benar: {score}
                    </span>
                    {combo >= 2 && (
                      <span className="rounded bg-[#C8641E] px-2.5 py-1 font-bold text-white">
                        Combo x{combo}
                      </span>
                    )}
                  </div>
                </div>

                {mode === 'quiz' ? (
                  <div className="mt-4">
                    <div className="text-xs text-[#4B5A53]">
                      Apa arti kata bahasa Inggris ini?
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <span className="font-serif text-3xl font-semibold text-[#17211D]">
                        {currentQuestion.entry.word}
                      </span>
                      <span className="rounded bg-white px-2.5 py-1 font-mono text-xs text-[#8F3F0C]">
                        Baca: {currentQuestion.entry.readHint}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          speakText(currentQuestion.entry.word, audioSettings)
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Dengar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4">
                    <div className="text-xs text-[#4B5A53]">
                      Dengarkan pengucapan kata lalu pilih arti bahasa Indonesianya:
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          speakText(currentQuestion.entry.word, audioSettings)
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0F3D2E] px-4 py-3 text-sm font-semibold text-white hover:bg-[#17523F]"
                      >
                        <Ear className="h-4 w-4" /> Putar Suara Normal
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakText(currentQuestion.entry.word, {
                            ...audioSettings,
                            rate: 0.65,
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-[#C8641E] px-4 py-3 text-sm font-semibold text-white hover:bg-[#AE5415]"
                      >
                        <Volume2 className="h-4 w-4" /> Putar Pelan (0.65x)
                      </button>
                    </div>
                    {selectedAns !== null && (
                      <div className="mt-3 rounded-lg bg-white px-3.5 py-2 text-sm text-[#17211D]">
                        Kata yang diucapkan:{' '}
                        <strong>{currentQuestion.entry.word}</strong> (
                        <span className="font-mono text-xs text-[#8F3F0C]">
                          {currentQuestion.entry.readHint}
                        </span>
                        )
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {currentQuestion.options.map((opt) => {
                    const isPicked = selectedAns === opt;
                    const isRight = opt === currentQuestion.correctOption;
                    let cls =
                      'bg-white text-[#17211D] hover:bg-[#EFECE3] border border-[#DFD9CB]';
                    if (selectedAns !== null) {
                      if (isRight) {
                        cls =
                          'bg-[#E4F2EC] text-[#0F3D2E] border-2 border-[#1C6B4E] font-semibold';
                      } else if (isPicked) {
                        cls = 'bg-[#FBEAE8] text-[#8E2A23] border border-[#C84B31]';
                      } else {
                        cls = 'bg-white/60 text-[#697871] border border-[#ECE7DC]';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={selectedAns !== null}
                        onClick={() => handleAnswer(opt)}
                        className={`rounded-xl px-4 py-3 text-left text-sm transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedAns !== null && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4">
                    <div className="text-xs text-[#32423B]">
                      <strong>Contoh:</strong> {currentQuestion.entry.exampleEn} —{' '}
                      <span className="text-[#4B5A53]">
                        {currentQuestion.entry.exampleId}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="rounded-lg bg-[#0F3D2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                    >
                      {qIndex + 1 >= questions.length
                        ? 'Lihat Hasil →'
                        : 'Soal Berikutnya →'}
                    </button>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
};
