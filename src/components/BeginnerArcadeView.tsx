import React from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Ear,
  Gamepad2,
  Heart,
  Keyboard,
  Puzzle,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  BEGINNER_DICTATION_ITEMS,
  LISTENING_REFLEX_ITEMS,
  POLARITY_TRANSFORM_ITEMS,
  TILE_BUILDER_ITEMS,
} from '../data/beginnerArcadeData';
import type { AudioSettings, QuizQuestion } from '../types/curriculum';
import { playSfx } from '../utils/sfx';
import { speakText } from '../utils/speech';

interface BeginnerArcadeViewProps {
  audioSettings: AudioSettings;
  sfxEnabled: boolean;
  arcadeRoundsCompleted: number;
  arcadeBestCombo: number;
  onCompleteRound: (earnedXp: number, maxCombo: number, modeLabel: string) => void;
  onRecordMistakes?: (wrong: QuizQuestion[], sourceLabel: string) => void;
}

type ArcadeMode = 'tiles' | 'polarity' | 'listening' | 'dictation';

interface TokenPiece {
  uid: string;
  text: string;
}

function normalizeSentence(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[.,!?]/g, '')
    .replace(/\s+/g, ' ');
}

function sampleN<T>(arr: T[], count: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, Math.min(count, arr.length));
}

export const BeginnerArcadeView: React.FC<BeginnerArcadeViewProps> = ({
  audioSettings,
  sfxEnabled,
  arcadeRoundsCompleted,
  arcadeBestCombo,
  onCompleteRound,
  onRecordMistakes,
}) => {
  const [mode, setMode] = React.useState<ArcadeMode>('tiles');
  const [roundSeed, setRoundSeed] = React.useState(0);
  const [stepIdx, setStepIdx] = React.useState(0);
  const [hearts, setHearts] = React.useState(3);
  const [score, setScore] = React.useState(0);
  const [combo, setCombo] = React.useState(0);
  const [maxRoundCombo, setMaxRoundCombo] = React.useState(0);
  const [checkedState, setCheckedState] = React.useState<'idle' | 'correct' | 'wrong'>('idle');
  const [roundFinished, setRoundFinished] = React.useState(false);

  // Mode-specific answer state
  const [poolTokens, setPoolTokens] = React.useState<TokenPiece[]>([]);
  const [placedTokens, setPlacedTokens] = React.useState<TokenPiece[]>([]);
  const [pickedOption, setPickedOption] = React.useState<string | null>(null);
  const [dictInput, setDictInput] = React.useState('');

  // Generate 8 randomized items per mode & seed
  const roundData = React.useMemo(() => {
    void roundSeed;
    return {
      tiles: sampleN(TILE_BUILDER_ITEMS, 8),
      polarity: sampleN(POLARITY_TRANSFORM_ITEMS, 8),
      listening: sampleN(LISTENING_REFLEX_ITEMS, 8),
      dictation: sampleN(BEGINNER_DICTATION_ITEMS, 8),
    };
  }, [roundSeed]);

  const currentLength = 8;

  // Prepare word tiles or auto-play audio whenever step/mode/seed changes
  React.useEffect(() => {
    setCheckedState('idle');
    setPickedOption(null);
    setDictInput('');

    if (roundFinished) return;

    if (mode === 'tiles') {
      const item = roundData.tiles[stepIdx];
      if (item) {
        const cleanWords = item.targetEn.replace(/[.? !]+$/, (m) => m).split(' ');
        const combined = [...cleanWords, ...(item.distractors || [])];
        const tokens: TokenPiece[] = combined
          .map((text, idx) => ({ uid: `${item.id}-${idx}-${text}`, text }))
          .sort(() => Math.random() - 0.5);
        setPoolTokens(tokens);
        setPlacedTokens([]);
      }
    } else if (mode === 'listening') {
      const item = roundData.listening[stepIdx];
      if (item) {
        window.setTimeout(() => speakText(item.audioEn, audioSettings), 120);
      }
    } else if (mode === 'dictation') {
      const item = roundData.dictation[stepIdx];
      if (item) {
        window.setTimeout(() => speakText(item.en, audioSettings), 120);
      }
    }
  }, [mode, stepIdx, roundSeed, roundFinished, roundData, audioSettings]);

  const resetRound = (nextMode: ArcadeMode = mode) => {
    setMode(nextMode);
    setRoundSeed((s) => s + 1);
    setStepIdx(0);
    setHearts(3);
    setScore(0);
    setCombo(0);
    setMaxRoundCombo(0);
    setCheckedState('idle');
    setPickedOption(null);
    setDictInput('');
    setRoundFinished(false);
  };

  const applyOutcome = (
    isCorrect: boolean,
    mistakeQuestion?: QuizQuestion,
    speakAnswer?: string
  ) => {
    if (isCorrect) {
      playSfx('correct', sfxEnabled);
      setCheckedState('correct');
      setScore((s) => s + 1);
      setCombo((prev) => {
        const nextCombo = prev + 1;
        setMaxRoundCombo((m) => Math.max(m, nextCombo));
        return nextCombo;
      });
      if (speakAnswer) {
        window.setTimeout(() => speakText(speakAnswer, audioSettings), 120);
      }
    } else {
      playSfx('wrong', sfxEnabled);
      setCheckedState('wrong');
      setCombo(0);
      setHearts((h) => Math.max(0, h - 1));
      if (mistakeQuestion && onRecordMistakes) {
        onRecordMistakes([mistakeQuestion], 'Arena Game Pemula');
      }
    }
  };

  const handleCheckTiles = () => {
    const item = roundData.tiles[stepIdx];
    if (!item || checkedState !== 'idle' || placedTokens.length === 0) return;
    const built = placedTokens.map((t) => t.text).join(' ');
    const ok = normalizeSentence(built) === normalizeSentence(item.targetEn);
    applyOutcome(
      ok,
      ok
        ? undefined
        : {
            id: `arc-${item.id}`,
            type: 'scramble',
            skill: 'grammar',
            prompt: `Terjemahkan & susun: "${item.idPrompt}"`,
            scrambleWords: item.targetEn.split(' '),
            answer: item.targetEn,
            explanationId: item.tipId,
          },
      item.targetEn
    );
  };

  const handlePickPolarity = (opt: string) => {
    const item = roundData.polarity[stepIdx];
    if (!item || checkedState !== 'idle') return;
    setPickedOption(opt);
    const ok = opt === item.answer;
    applyOutcome(
      ok,
      ok
        ? undefined
        : {
            id: `arc-${item.id}`,
            type: 'mcq',
            skill: 'grammar',
            prompt: `Ubah "${item.sourceEn}" menjadi bentuk ${item.targetForm}:`,
            options: item.options,
            answer: item.answer,
            explanationId: item.explanationId,
          },
      item.answer
    );
  };

  const handlePickListening = (opt: string) => {
    const item = roundData.listening[stepIdx];
    if (!item || checkedState !== 'idle') return;
    setPickedOption(opt);
    const ok = opt === item.correctId;
    applyOutcome(
      ok,
      ok
        ? undefined
        : {
            id: `arc-${item.id}`,
            type: 'listening',
            skill: 'listening',
            prompt: 'Dengarkan lalu pilih arti kalimatnya:',
            audioText: item.audioEn,
            options: item.optionsId,
            answer: item.correctId,
            explanationId: item.tipId,
          }
    );
  };

  const handleCheckDictation = (e: React.FormEvent) => {
    e.preventDefault();
    const item = roundData.dictation[stepIdx];
    if (!item || checkedState !== 'idle' || !dictInput.trim()) return;
    const ok = normalizeSentence(dictInput) === normalizeSentence(item.en);
    applyOutcome(
      ok,
      ok
        ? undefined
        : {
            id: `arc-${item.id}`,
            type: 'fill',
            skill: 'listening',
            prompt: `Ketik ulang audio: "${item.idText}"`,
            answer: item.en,
            acceptedAnswers: [normalizeSentence(item.en)],
            explanationId: item.tipId,
          }
    );
  };

  const handleAdvance = () => {
    const modeNames: Record<ArcadeMode, string> = {
      tiles: 'Susun Blok Kalimat',
      polarity: 'Ubah Positif/Negatif/Tanya',
      listening: 'Dengar & Pilih Cepat',
      dictation: 'Dikte Kilat',
    };

    if (hearts <= 0 || stepIdx + 1 >= currentLength) {
      setRoundFinished(true);
      const earned = Math.max(15, score * 5 + maxRoundCombo * 4);
      onCompleteRound(earned, maxRoundCombo, modeNames[mode]);
      return;
    }
    setStepIdx((i) => i + 1);
  };

  const modeCards: {
    id: ArcadeMode;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'tiles',
      title: '1. Susun Blok Kalimat',
      desc: 'Susun blok kata acak sesuai arti Indonesia (gaya Duolingo)',
      icon: Puzzle,
    },
    {
      id: 'polarity',
      title: '2. Ubah Positif / Negatif / Tanya',
      desc: 'Latih refleks don’t, doesn’t, Do/Does, dan am/is/are',
      icon: ArrowLeftRight,
    },
    {
      id: 'listening',
      title: '3. Dengar & Pilih Cepat',
      desc: 'Telinga tangkap kalimat pendek lalu pilih arti tepatnya',
      icon: Ear,
    },
    {
      id: 'dictation',
      title: '4. Dikte Kilat (3–6 Kata)',
      desc: 'Dengar kalimat pendek lalu ketik dengan koreksi per kata',
      icon: Keyboard,
    },
  ];

  const currentTile = roundData.tiles[stepIdx];
  const currentPolarity = roundData.polarity[stepIdx];
  const currentListening = roundData.listening[stepIdx];
  const currentDict = roundData.dictation[stepIdx];

  const progressPct = Math.round(((stepIdx + (checkedState !== 'idle' ? 1 : 0)) / currentLength) * 100);
  const comboMultiplier = combo >= 6 ? 3 : combo >= 3 ? 2 : 1;

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      {/* Arcade Hero Header */}
      <section className="rounded-2xl bg-[#0F3D2E] p-6 text-white md:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#17523F] px-3 py-1 font-mono text-xs font-semibold text-[#F4B47B]">
              <Gamepad2 className="h-3.5 w-3.5" />
              Arena Latihan Refleks Pemula · 3 Menit/Ronde
            </div>
            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight">
              Latihan Refleks Bahasa Inggris Gaya Game
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#D2E2DB]">
              Bukan membaca teori panjang — di sini kamu melatih kecepatan menyusun kalimat, mengubah bentuk positif/negatif/tanya, menangkap suara, dan dikte dengan sistem Combo &amp; 3 Nyawa!
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3 font-mono text-xs">
            <div className="rounded-xl bg-[#0A2B20] px-4 py-3">
              <div className="text-[#9CC0B2]">Ronde Tuntas</div>
              <div className="mt-1 text-xl font-bold text-white">
                {arcadeRoundsCompleted}x
              </div>
            </div>
            <div className="rounded-xl bg-[#0A2B20] px-4 py-3">
              <div className="text-[#9CC0B2]">Rekor Combo</div>
              <div className="mt-1 text-xl font-bold text-[#F4B47B]">
                {arcadeBestCombo} streak
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mode Switcher */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {modeCards.map((mc) => {
          const Icon = mc.icon;
          const active = mode === mc.id;
          return (
            <button
              key={mc.id}
              type="button"
              onClick={() => resetRound(mc.id)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                active
                  ? 'border-[#0F3D2E] bg-[#0F3D2E] text-white'
                  : 'border-[#DFD9CB] bg-white text-[#17211D] hover:border-[#0F3D2E]'
              }`}
            >
              <Icon
                className={`h-5 w-5 ${active ? 'text-[#F4B47B]' : 'text-[#C8641E]'}`}
              />
              <div className="mt-2.5 text-sm font-semibold">{mc.title}</div>
              <div
                className={`mt-1 text-xs leading-snug ${
                  active ? 'text-[#C8DDD4]' : 'text-[#4B5A53]'
                }`}
              >
                {mc.desc}
              </div>
            </button>
          );
        })}
      </section>

      {/* Active Game Arena */}
      <section className="rounded-xl border border-[#DFD9CB] bg-white p-5 md:p-7">
        {/* Live Game HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE7DC] pb-4">
          <div className="flex items-center gap-3">
            {/* 3 Hearts */}
            <div className="flex items-center gap-1" title="Nyawa tersisa">
              {[1, 2, 3].map((h) => (
                <Heart
                  key={h}
                  className={`h-5 w-5 ${
                    hearts >= h
                      ? 'fill-[#C84B31] text-[#C84B31]'
                      : 'text-[#DDD6C7]'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-xs font-semibold text-[#4B5A53]">
              Soal {Math.min(stepIdx + 1, currentLength)}/{currentLength}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="rounded-md bg-[#FAF9F5] px-2.5 py-1 font-semibold text-[#0F3D2E]">
              Skor: {score}
            </span>
            {combo >= 2 && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#C8641E] px-2.5 py-1 font-bold text-white">
                <Sparkles className="h-3.5 w-3.5" /> Combo {combo} (x{comboMultiplier})
              </span>
            )}
            <button
              type="button"
              onClick={() => resetRound(mode)}
              className="rounded-md bg-[#FAF9F5] px-2.5 py-1 font-semibold text-[#4B5A53] hover:text-[#17211D]"
            >
              Acak Ulang
            </button>
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EFECE3]">
          <div
            className="h-full rounded-full bg-[#0F3D2E] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Finished Screen */}
        {roundFinished ? (
          <div className="mt-6 rounded-xl bg-[#FAF9F5] p-7 text-center">
            <Trophy className="mx-auto h-12 w-12 text-[#C8641E]" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#17211D]">
              {hearts === 0
                ? 'Nyawa Habis — Tetap Keren Sudah Mencoba!'
                : 'Ronde Arena Tuntas!'}
            </h2>
            <p className="mt-1 text-sm text-[#4B5A53]">
              Skor kamu: <strong>{score}/{currentLength}</strong> · Rekor Combo ronde ini: <strong>{maxRoundCombo}</strong>
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => resetRound(mode)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C8641E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
              >
                <RotateCcw className="h-4 w-4" /> Main Lagi (Soal Acak Baru)
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {/* GAME 1: TILE BUILDER */}
            {mode === 'tiles' && currentTile && (
              <div className="space-y-4">
                <div>
                  <span className="rounded bg-[#FAEDE2] px-2.5 py-1 font-mono text-xs font-bold text-[#8F3F0C]">
                    Terjemahkan ke Bahasa Inggris
                  </span>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#17211D]">
                    “{currentTile.idPrompt}”
                  </h2>
                </div>

                {/* Drop tray */}
                <div className="min-h-[68px] rounded-xl bg-[#FAF9F5] p-3.5">
                  {placedTokens.length === 0 ? (
                    <span className="text-xs text-[#697871]">
                      Klik blok kata di bawah secara berurutan untuk menyusun kalimat...
                    </span>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {placedTokens.map((tok) => (
                        <button
                          key={tok.uid}
                          type="button"
                          disabled={checkedState !== 'idle'}
                          onClick={() => {
                            setPlacedTokens((p) => p.filter((x) => x.uid !== tok.uid));
                            setPoolTokens((p) => [...p, tok]);
                          }}
                          className="rounded-lg bg-[#0F3D2E] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#17523F]"
                        >
                          {tok.text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Available tiles */}
                <div className="flex flex-wrap gap-2">
                  {poolTokens.map((tok) => (
                    <button
                      key={tok.uid}
                      type="button"
                      disabled={checkedState !== 'idle'}
                      onClick={() => {
                        setPoolTokens((p) => p.filter((x) => x.uid !== tok.uid));
                        setPlacedTokens((p) => [...p, tok]);
                      }}
                      className="rounded-lg border border-[#DFD9CB] bg-white px-3.5 py-2 text-sm font-semibold text-[#17211D] hover:border-[#0F3D2E] hover:bg-[#FAF9F5]"
                    >
                      {tok.text}
                    </button>
                  ))}
                </div>

                {checkedState === 'idle' && (
                  <button
                    type="button"
                    disabled={placedTokens.length === 0}
                    onClick={handleCheckTiles}
                    className="rounded-lg bg-[#C8641E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415] disabled:opacity-50"
                  >
                    Cek Susunan Kalimat
                  </button>
                )}
              </div>
            )}

            {/* GAME 2: POLARITY TRANSFORM */}
            {mode === 'polarity' && currentPolarity && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#FAF9F5] p-5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="rounded bg-[#E8E2D5] px-2 py-0.5 font-semibold text-[#32423B]">
                      Kalimat Awal: {currentPolarity.sourceForm}
                    </span>
                    <span className="rounded bg-[#C8641E] px-2.5 py-0.5 font-bold text-white">
                      Ubah menjadi → {currentPolarity.targetForm}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="font-serif text-2xl font-semibold text-[#17211D]">
                      “{currentPolarity.sourceEn}”
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(currentPolarity.sourceEn, audioSettings)}
                      className="rounded-lg bg-white p-2 text-[#0F3D2E] hover:bg-[#E4F2EC]"
                      title="Dengarkan kalimat awal"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {currentPolarity.options.map((opt) => {
                    const isPicked = pickedOption === opt;
                    const isRight = opt === currentPolarity.answer;
                    let cls =
                      'border border-[#DFD9CB] bg-white text-[#17211D] hover:border-[#0F3D2E]';
                    if (checkedState !== 'idle') {
                      if (isRight) {
                        cls =
                          'border-2 border-[#1C6B4E] bg-[#E4F2EC] font-semibold text-[#0F3D2E]';
                      } else if (isPicked) {
                        cls = 'border border-[#C84B31] bg-[#FBEAE8] text-[#8E2A23]';
                      } else {
                        cls = 'border border-[#ECE7DC] bg-[#FAF9F5] text-[#697871]';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={checkedState !== 'idle'}
                        onClick={() => handlePickPolarity(opt)}
                        className={`rounded-xl p-4 text-left text-sm transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* GAME 3: LISTENING REFLEX */}
            {mode === 'listening' && currentListening && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#FAF9F5] p-5">
                  <div className="text-xs font-semibold text-[#4B5A53]">
                    Dengarkan audio lalu langsung pilih terjemahan yang tepat:
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => speakText(currentListening.audioEn, audioSettings)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F3D2E] px-4 py-3 text-xs font-semibold text-white hover:bg-[#17523F]"
                    >
                      <Ear className="h-4 w-4" /> Putar Normal
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(currentListening.audioEn, {
                          ...audioSettings,
                          rate: 0.65,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-[#C8641E] px-4 py-3 text-xs font-semibold text-white hover:bg-[#AE5415]"
                    >
                      <Volume2 className="h-4 w-4" /> Putar Pelan (0.65x)
                    </button>
                  </div>
                  {checkedState !== 'idle' && (
                    <div className="mt-3 rounded-lg bg-white px-3.5 py-2 text-sm text-[#17211D]">
                      <strong>Teks Audio:</strong> {currentListening.audioEn}{' '}
                      <span className="font-mono text-xs text-[#8F3F0C]">
                        ({currentListening.readHint})
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {currentListening.optionsId.map((opt) => {
                    const isPicked = pickedOption === opt;
                    const isRight = opt === currentListening.correctId;
                    let cls =
                      'border border-[#DFD9CB] bg-white text-[#17211D] hover:border-[#0F3D2E]';
                    if (checkedState !== 'idle') {
                      if (isRight) {
                        cls =
                          'border-2 border-[#1C6B4E] bg-[#E4F2EC] font-semibold text-[#0F3D2E]';
                      } else if (isPicked) {
                        cls = 'border border-[#C84B31] bg-[#FBEAE8] text-[#8E2A23]';
                      } else {
                        cls = 'border border-[#ECE7DC] bg-[#FAF9F5] text-[#697871]';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={checkedState !== 'idle'}
                        onClick={() => handlePickListening(opt)}
                        className={`rounded-xl p-4 text-left text-sm transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* GAME 4: BEGINNER DICTATION */}
            {mode === 'dictation' && currentDict && (
              <form onSubmit={handleCheckDictation} className="space-y-4">
                <div className="rounded-xl bg-[#FAF9F5] p-5">
                  <div className="text-xs font-semibold text-[#4B5A53]">
                    Dengarkan kalimat pendek ini (3–6 kata) lalu ketik ejaan bahasa Inggrisnya:
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => speakText(currentDict.en, audioSettings)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F]"
                    >
                      <Volume2 className="h-4 w-4" /> Putar Normal
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(currentDict.en, { ...audioSettings, rate: 0.65 })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-[#C8641E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
                    >
                      <Volume2 className="h-4 w-4" /> Putar Pelan (0.65x)
                    </button>
                  </div>
                  <div className="mt-2.5 text-xs text-[#697871]">
                    Petunjuk arti: <strong>{currentDict.idText}</strong>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="text"
                    value={dictInput}
                    disabled={checkedState !== 'idle'}
                    onChange={(e) => setDictInput(e.target.value)}
                    placeholder="Ketik kalimat yang kamu dengar di sini..."
                    className="flex-1 rounded-xl border border-[#D8D1C2] bg-white px-4 py-3 text-sm text-[#17211D] outline-none focus:border-[#0F3D2E]"
                  />
                  {checkedState === 'idle' && (
                    <button
                      type="submit"
                      disabled={!dictInput.trim()}
                      className="rounded-xl bg-[#C8641E] px-5 py-3 text-xs font-semibold text-white hover:bg-[#AE5415] disabled:opacity-50"
                    >
                      Cek Ejaan
                    </button>
                  )}
                </div>

                {checkedState !== 'idle' && (
                  <div className="rounded-xl bg-[#FAF9F5] p-4 text-sm">
                    <div className="text-xs font-semibold text-[#4B5A53]">
                      Koreksi Per Kata:
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {currentDict.en.split(' ').map((targetWord, i) => {
                        const typedWords = dictInput.trim().split(/\s+/);
                        const match =
                          normalizeSentence(typedWords[i] || '') ===
                          normalizeSentence(targetWord);
                        return (
                          <span
                            key={`${targetWord}-${i}`}
                            className={`rounded px-2 py-0.5 font-mono text-xs font-semibold ${
                              match
                                ? 'bg-[#E4F2EC] text-[#0F3D2E]'
                                : 'bg-[#FBEAE8] text-[#8E2A23]'
                            }`}
                          >
                            {targetWord}
                          </span>
                        );
                      })}
                    </div>
                    <div className="mt-2 font-mono text-xs text-[#8F3F0C]">
                      Cara baca: {currentDict.readHint}
                    </div>
                  </div>
                )}
              </form>
            )}

            {/* Shared Answer Feedback Footer */}
            {checkedState !== 'idle' && (
              <div
                className={`flex flex-wrap items-center justify-between gap-4 rounded-xl p-4 ${
                  checkedState === 'correct' ? 'bg-[#E4F2EC]' : 'bg-[#FBEAE8]'
                }`}
              >
                <div className="flex items-start gap-2.5 text-sm">
                  {checkedState === 'correct' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1C6B4E]" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B53227]" />
                  )}
                  <div>
                    <div className="font-semibold text-[#17211D]">
                      {checkedState === 'correct'
                        ? 'Tepat sekali!'
                        : `Belum tepat.${
                            mode === 'tiles' && currentTile
                              ? ` Jawaban: "${currentTile.targetEn}"`
                              : mode === 'polarity' && currentPolarity
                              ? ` Jawaban: "${currentPolarity.answer}"`
                              : mode === 'listening' && currentListening
                              ? ` Arti: "${currentListening.correctId}"`
                              : mode === 'dictation' && currentDict
                              ? ` Ejaan benar: "${currentDict.en}"`
                              : ''
                          }`}
                    </div>
                    <div className="mt-0.5 text-xs text-[#32423B]">
                      {mode === 'tiles'
                        ? currentTile?.tipId
                        : mode === 'polarity'
                        ? currentPolarity?.explanationId
                        : mode === 'listening'
                        ? currentListening?.tipId
                        : currentDict?.tipId}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAdvance}
                  className="rounded-lg bg-[#0F3D2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                >
                  {hearts <= 0 || stepIdx + 1 >= currentLength
                    ? 'Lihat Skor Ronde →'
                    : 'Soal Berikutnya →'}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
