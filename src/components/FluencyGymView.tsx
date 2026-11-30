import React from 'react';
import {
  BookmarkPlus,
  CheckCircle2,
  Ear,
  Flame,
  Mic,
  MicOff,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Trash2,
  Volume2,
  Zap,
} from 'lucide-react';
import { FLUENCY_TOPICS, MINIMAL_PAIRS } from '../data/fluencyDrills';
import { IRREGULAR_VERBS } from '../data/references';
import type { AudioSettings, VocabItem } from '../types/curriculum';
import {
  isSpeechRecognitionSupported,
  normalizeCompareText,
  speakText,
  startSpeechRecognition,
} from '../utils/speech';

export interface MinedSentence {
  id: string;
  en: string;
  idNote: string;
  sourceTag: string;
  createdAt: string;
}

interface FluencyGymViewProps {
  audioSettings: AudioSettings;
  minedSentences: MinedSentence[];
  onAddMinedSentence: (item: MinedSentence) => void;
  onDeleteMinedSentence: (id: string) => void;
  onSendSentenceToSrs: (item: VocabItem) => void;
  onGainXp: (xp: number, message?: string) => void;
}

export const FluencyGymView: React.FC<FluencyGymViewProps> = ({
  audioSettings,
  minedSentences,
  onAddMinedSentence,
  onDeleteMinedSentence,
  onSendSentenceToSrs,
  onGainXp,
}) => {
  const [tab, setTab] = React.useState<'ear' | '432' | 'mining' | 'verbs'>('ear');

  // ===== 1. Minimal Pairs Ear Trainer State =====
  const [pairIdx, setPairIdx] = React.useState(0);
  const [targetSide, setTargetSide] = React.useState<'A' | 'B'>('A');
  const [pickedSide, setPickedSide] = React.useState<'A' | 'B' | null>(null);
  const [earStats, setEarStats] = React.useState({ correct: 0, total: 0, streak: 0 });

  const activePair = MINIMAL_PAIRS[pairIdx];
  const targetWord = targetSide === 'A' ? activePair.wordA : activePair.wordB;

  const nextEarRound = () => {
    const nextIdx = (pairIdx + 1) % MINIMAL_PAIRS.length;
    const nextSide: 'A' | 'B' = Math.random() < 0.5 ? 'A' : 'B';
    setPairIdx(nextIdx);
    setTargetSide(nextSide);
    setPickedSide(null);
    const nextW = nextSide === 'A' ? MINIMAL_PAIRS[nextIdx].wordA : MINIMAL_PAIRS[nextIdx].wordB;
    speakText(nextW, audioSettings);
  };

  const handleEarGuess = (side: 'A' | 'B') => {
    if (pickedSide) return;
    setPickedSide(side);
    const ok = side === targetSide;
    setEarStats((prev) => ({
      correct: prev.correct + (ok ? 1 : 0),
      total: prev.total + 1,
      streak: ok ? prev.streak + 1 : 0,
    }));
    if (ok) onGainXp(8);
  };

  // ===== 2. Paul Nation 4-3-2 Fluency Timer State =====
  const [topicId, setTopicId] = React.useState(FLUENCY_TOPICS[0].id);
  const [paceMode, setPaceMode] = React.useState<'classic' | 'sprint'>('sprint');
  const rounds = paceMode === 'classic' ? [240, 180, 120] : [90, 60, 45];
  const [roundIdx, setRoundIdx] = React.useState(0);
  const [secLeft, setSecLeft] = React.useState(rounds[0]);
  const [running432, setRunning432] = React.useState(false);
  const [recording432, setRecording432] = React.useState(false);
  const [transcript432, setTranscript432] = React.useState('');
  const stopRec432Ref = React.useRef<(() => void) | null>(null);
  const micOk = React.useMemo(() => isSpeechRecognitionSupported(), []);

  React.useEffect(() => {
    setRoundIdx(0);
    setSecLeft(paceMode === 'classic' ? 240 : 90);
    setRunning432(false);
  }, [paceMode, topicId]);

  React.useEffect(() => {
    if (!running432) return;
    if (secLeft <= 0) {
      setRunning432(false);
      onGainXp(25, `Ronde ${roundIdx + 1} teknik 4-3-2 tuntas! (+25 XP)`);
      return;
    }
    const id = window.setInterval(() => setSecLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running432, secLeft, roundIdx, onGainXp]);

  React.useEffect(() => {
    return () => stopRec432Ref.current?.();
  }, []);

  const currentTopic = FLUENCY_TOPICS.find((t) => t.id === topicId) || FLUENCY_TOPICS[0];

  const handleToggleMic432 = () => {
    if (recording432) {
      stopRec432Ref.current?.();
      setRecording432(false);
      return;
    }
    setRecording432(true);
    const stop = startSpeechRecognition(audioSettings.accent, {
      onResult: ({ transcript }) =>
        setTranscript432((prev) => (prev ? `${prev} ${transcript}` : transcript)),
      onError: () => setRecording432(false),
      onEnd: () => setRecording432(false),
    });
    stopRec432Ref.current = stop;
  };

  const elapsed432 = Math.max(1, rounds[roundIdx] - secLeft);
  const words432 = (transcript432.match(/[A-Za-z0-9'-]+/g) || []).length;
  const wpm432 = words432 > 0 ? Math.round((words432 / elapsed432) * 60) : 0;

  // ===== 3. Sentence Mining State =====
  const [mineEn, setMineEn] = React.useState('');
  const [mineId, setMineId] = React.useState('');
  const [mineTag, setMineTag] = React.useState('YouTube / Podcast');

  const handleSaveMined = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mineEn.trim() || !mineId.trim()) return;
    onAddMinedSentence({
      id: `mine-${Date.now()}`,
      en: mineEn.trim(),
      idNote: mineId.trim(),
      sourceTag: mineTag,
      createdAt: new Date().toISOString().slice(0, 10),
    });
    setMineEn('');
    setMineId('');
    onGainXp(10, 'Kalimat berhasil ditambang ke koleksi Anda (+10 XP)!');
  };

  // ===== 4. Irregular Verbs Rapid-Fire Drill State =====
  const [verbIdx, setVerbIdx] = React.useState(0);
  const [v2Input, setV2Input] = React.useState('');
  const [v3Input, setV3Input] = React.useState('');
  const [verbStatus, setVerbStatus] = React.useState<'idle' | 'correct' | 'wrong'>('idle');
  const [verbScore, setVerbScore] = React.useState({ ok: 0, total: 0 });

  const currentVerb = IRREGULAR_VERBS[verbIdx];

  const matchVerbForm = (expected: string, actual: string) => {
    const cleanActual = normalizeCompareText(actual);
    if (!cleanActual) return false;
    const cleanedExpected = expected.replace(/\([^)]*\)/g, '');
    const variants = cleanedExpected
      .split('/')
      .map((s) => normalizeCompareText(s))
      .filter(Boolean);
    return variants.includes(cleanActual);
  };

  const handleCheckVerb = (e: React.FormEvent) => {
    e.preventDefault();
    const ok2 = matchVerbForm(currentVerb.v2, v2Input);
    const ok3 = matchVerbForm(currentVerb.v3, v3Input);
    const ok = ok2 && ok3;
    setVerbStatus(ok ? 'correct' : 'wrong');
    setVerbScore((prev) => ({ ok: prev.ok + (ok ? 1 : 0), total: prev.total + 1 }));
    if (ok) onGainXp(10);
  };

  const nextVerb = () => {
    setVerbIdx((i) => (i + 7) % IRREGULAR_VERBS.length);
    setV2Input('');
    setV3Input('');
    setVerbStatus('idle');
  };

  const formatMmSs = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
          Gym Kefasihan &amp; Refleks Penutur Asli
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[#4B5A53]">
          Empat latihan berbasis sains pemerolehan bahasa untuk melampaui belajar pasif: melatih telinga pada pasangan bunyi mematikan (<em>Minimal Pairs</em>), teknik <strong>4-3-2 Paul Nation</strong> anti-gagap, tambang kalimat nyata (<em>Sentence Mining</em>), dan refleks cepat Irregular Verbs.
        </p>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Latihan Gym Kefasihan"
        className="flex flex-wrap gap-1.5 rounded-xl border border-[#DFD9CB] bg-white p-2"
      >
        {[
          { id: 'ear', label: '1. Pelatih Telinga Minimal Pairs', icon: Ear },
          { id: '432', label: '2. Teknik Bicara 4-3-2 (Anti-Gagap)', icon: Timer },
          { id: 'mining', label: `3. Tambang Kalimat (${minedSentences.length})`, icon: BookmarkPlus },
          { id: 'verbs', label: '4. Refleks Cepat Irregular Verbs', icon: Zap },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#0F3D2E] text-white'
                  : 'bg-[#F7F5EF] text-[#32423B] hover:bg-[#EAE5D9]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: MINIMAL PAIRS EAR TRAINER */}
      {tab === 'ear' && (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE7DC] pb-4">
            <div>
              <span className="rounded bg-[#0F3D2E] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                Kontras {pairIdx + 1}/{MINIMAL_PAIRS.length} · {activePair.contrastLabel}
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#17211D]">
                Dengarkan Audio — Kata Mana yang Baru Saja Diucapkan?
              </h2>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
              <div className="rounded-lg bg-[#FAF9F5] px-3 py-2 text-[#4B5A53]">
                Akurasi:{' '}
                <strong className="text-[#17211D]">
                  {earStats.total === 0
                    ? '—'
                    : `${Math.round((earStats.correct / earStats.total) * 100)}%`}
                </strong>
              </div>
              <div className="inline-flex items-center gap-1 rounded-lg bg-[#FAEDE2] px-3 py-2 font-semibold text-[#8F3F0C]">
                <Flame className="h-3.5 w-3.5" /> Streak {earStats.streak}
              </div>
            </div>
          </div>

          <div className="my-7 flex flex-col items-center">
            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => speakText(targetWord, audioSettings)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F3D2E] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#17523F]"
              >
                <Volume2 className="h-5 w-5" />
                Putar Kata Rahasia ({audioSettings.accent})
              </button>
              <button
                type="button"
                onClick={() => speakText(targetWord, audioSettings, { rateOverride: 0.72 })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] px-4 py-3.5 text-xs font-semibold text-[#17211D] hover:border-[#0F3D2E]"
              >
                Putar Pelan (0.72x)
              </button>
            </div>

            {/* Two Big Contrast Choices */}
            <div className="mt-7 grid w-full max-w-2xl gap-4 sm:grid-cols-2">
              {(['A', 'B'] as const).map((side) => {
                const w = side === 'A' ? activePair.wordA : activePair.wordB;
                const ipa = side === 'A' ? activePair.ipaA : activePair.ipaB;
                const meaning = side === 'A' ? activePair.meaningA : activePair.meaningB;

                let borderCls = 'border-[#DFD9CB] bg-[#FAF9F5] hover:border-[#0F3D2E] hover:bg-white';
                if (pickedSide) {
                  if (side === targetSide) {
                    borderCls = 'border-[#1C6B4E] bg-[#E4F2EC]';
                  } else if (side === pickedSide && side !== targetSide) {
                    borderCls = 'border-[#B53227] bg-[#FAE8E6]';
                  }
                }

                return (
                  <button
                    key={side}
                    type="button"
                    onClick={() => handleEarGuess(side)}
                    className={`rounded-xl border-2 p-6 text-center transition-colors ${borderCls}`}
                  >
                    <div className="font-serif text-3xl font-bold text-[#17211D]">{w}</div>
                    <div className="mt-1 font-mono text-sm text-[#C8641E]">{ipa}</div>
                    <div className="mt-2 text-xs text-[#4B5A53]">{meaning}</div>
                  </button>
                );
              })}
            </div>

            {pickedSide && (
              <div className="animate-panel mt-6 w-full max-w-2xl rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div
                      className={`text-sm font-bold ${
                        pickedSide === targetSide ? 'text-[#1C6B4E]' : 'text-[#B53227]'
                      }`}
                    >
                      {pickedSide === targetSide
                        ? `Tepat! Audio mengucapkan "${targetWord}".`
                        : `Hampir! Audio tadi mengucapkan "${targetWord}". Bandingkan keduanya:`}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5A53]">
                      <strong>Tips Lidah &amp; Telinga:</strong> {activePair.tipId}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        speakText(`${activePair.wordA} ... ${activePair.wordB}`, audioSettings, {
                          rateOverride: 0.85,
                        })
                      }
                      className="rounded-lg border border-[#0F3D2E] bg-white px-3 py-2 text-xs font-semibold text-[#0F3D2E]"
                    >
                      Bandingkan A vs B
                    </button>
                    <button
                      type="button"
                      onClick={nextEarRound}
                      className="rounded-lg bg-[#C8641E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#AE5415]"
                    >
                      Pasangan Berikutnya →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 2: PAUL NATION 4-3-2 FLUENCY TIMER */}
      {tab === '432' && (
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
                Teknik 4-3-2 Fluency Drill (Prof. Paul Nation)
              </h2>
              <div className="inline-flex rounded-lg border border-[#DFD9CB] bg-[#F7F5EF] p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setPaceMode('sprint')}
                  className={`rounded-md px-2.5 py-1 font-semibold ${
                    paceMode === 'sprint' ? 'bg-[#0F3D2E] text-white' : 'text-[#4B5A53]'
                  }`}
                >
                  Sprint (90s→60s→45s)
                </button>
                <button
                  type="button"
                  onClick={() => setPaceMode('classic')}
                  className={`rounded-md px-2.5 py-1 font-semibold ${
                    paceMode === 'classic' ? 'bg-[#0F3D2E] text-white' : 'text-[#4B5A53]'
                  }`}
                >
                  Klasik (4m→3m→2m)
                </button>
              </div>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#4B5A53]">
              <strong>Cara kerja ilmiah:</strong> Anda membicarakan <strong>TOPIK YANG SAMA</strong> sebanyak 3 ronde berturut-turut dengan waktu yang makin pendek. Di ronde ke-2 dan ke-3, otak Anda berhenti menerjemahkan dari bahasa Indonesia dan mulai mengakses frasa Inggris secara otomatis!
            </p>

            {/* Topic Picker */}
            <div className="mt-4">
              <label htmlFor="topic-select" className="text-xs font-semibold text-[#4B5A53]">
                Pilih Topik Bicara:
              </label>
              <select
                id="topic-select"
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] px-3.5 py-2.5 text-sm font-medium text-[#17211D]"
              >
                {FLUENCY_TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    [{t.category}] {t.titleEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 rounded-xl bg-[#FAF9F5] p-4">
              <div className="font-serif text-lg font-semibold text-[#17211D]">
                {currentTopic.titleEn}
              </div>
              <div className="text-xs text-[#4B5A53]">{currentTopic.titleId}</div>
              <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-[#32423B]">
                {currentTopic.guidingPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            {/* 3 Round Stepper */}
            <div className="mt-5 grid grid-cols-3 gap-2">
              {rounds.map((sec, i) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    setRoundIdx(i);
                    setSecLeft(sec);
                    setRunning432(false);
                  }}
                  className={`rounded-lg border p-3 text-center transition-colors ${
                    roundIdx === i
                      ? 'border-[#0F3D2E] bg-[#0F3D2E] text-white'
                      : 'border-[#DFD9CB] bg-[#FAF9F5] text-[#4B5A53] hover:border-[#0F3D2E]'
                  }`}
                >
                  <div className="text-[11px] font-semibold">Ronde {i + 1}</div>
                  <div className="font-mono text-lg font-bold tabular-nums">
                    {formatMmSs(sec)}
                  </div>
                </button>
              ))}
            </div>

            {/* Live Big Countdown + Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DFD9CB] bg-[#EFECE3] p-5">
              <div>
                <div className="text-xs text-[#4B5A53]">Sisa Waktu Ronde {roundIdx + 1}</div>
                <div className="font-mono text-4xl font-bold tabular-nums text-[#0F3D2E]">
                  {formatMmSs(secLeft)}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRunning432((r) => !r)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C8641E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
                >
                  <Play className="h-4 w-4" />
                  {running432 ? 'Jeda Timer' : 'Mulai Bicara'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning432(false);
                    setSecLeft(rounds[roundIdx]);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8C0AE] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#17211D]"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              </div>
            </div>
          </section>

          {/* Optional Speech Speed (WPM) Monitor */}
          <aside className="rounded-xl border border-[#DFD9CB] bg-white p-5">
            <h3 className="font-serif text-lg font-semibold text-[#17211D]">
              Pengukur Kecepatan Bicara (WPM)
            </h3>
            <p className="mt-1 text-xs text-[#4B5A53]">
              Penutur fasih nyaman bicara di <strong>110–150 kata/menit</strong>. Nyalakan mikrofon saat Ronde 1 vs Ronde 3 untuk melihat kelancaran Anda melonjak!
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[#FAF9F5] p-3">
                <div className="text-[11px] text-[#697871]">Kata Terucap</div>
                <div className="font-mono text-2xl font-bold tabular-nums text-[#17211D]">
                  {words432}
                </div>
              </div>
              <div className="rounded-lg bg-[#E4F2EC] p-3">
                <div className="text-[11px] text-[#144B37]">Kecepatan (WPM)</div>
                <div className="font-mono text-2xl font-bold tabular-nums text-[#0F3D2E]">
                  {wpm432}
                </div>
              </div>
            </div>

            {micOk && (
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={handleToggleMic432}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold text-white ${
                    recording432 ? 'bg-[#B53227]' : 'bg-[#0F3D2E] hover:bg-[#17523F]'
                  }`}
                >
                  {recording432 ? (
                    <>
                      <MicOff className="h-4 w-4" /> Stop Mikrofon
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" /> Rekam Transkrip Live
                    </>
                  )}
                </button>
                {transcript432 && (
                  <button
                    type="button"
                    onClick={() => setTranscript432('')}
                    className="rounded-lg border border-[#DFD9CB] px-3 py-2 text-xs text-[#4B5A53]"
                  >
                    Hapus
                  </button>
                )}
              </div>
            )}

            <div className="mt-3 min-h-36 rounded-lg border border-[#ECE7DC] bg-[#FAF9F5] p-3.5 font-serif text-sm leading-relaxed text-[#32423B]">
              {transcript432 ||
                'Transkrip live muncul di sini saat Anda merekam. Jangan takut salah grammar di teknik 4-3-2 — prioritas utama latihan ini adalah ALIRAN BICARA tanpa berhenti terlalu lama!'}
            </div>
          </aside>
        </div>
      )}

      {/* TAB 3: SENTENCE MINING NOTEBOOK */}
      {tab === 'mining' && (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          <form
            onSubmit={handleSaveMined}
            className="space-y-4 rounded-xl border border-[#DFD9CB] bg-white p-6"
          >
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#17211D]">
                Tambang Kalimat Nyata (Sentence Mining)
              </h2>
              <p className="mt-1 text-xs text-[#4B5A53]">
                Rahasia para poliglot dunia: tiap kali Anda menemukan kalimat keren di YouTube, BBC, buku, atau film, simpan satu kalimat utuhnya di sini lalu kirim ke SRS!
              </p>
            </div>

            <div>
              <label htmlFor="mine-en" className="text-xs font-semibold text-[#17211D]">
                Kalimat Bahasa Inggris Asli
              </label>
              <textarea
                id="mine-en"
                rows={3}
                required
                value={mineEn}
                onChange={(e) => setMineEn(e.target.value)}
                placeholder='Contoh: "That sounds too good to be true, let me double-check the numbers."'
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] p-3 font-serif text-sm text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="mine-id" className="text-xs font-semibold text-[#17211D]">
                Arti &amp; Catatan Nuansa (Bahasa Indonesia)
              </label>
              <textarea
                id="mine-id"
                rows={2}
                required
                value={mineId}
                onChange={(e) => setMineId(e.target.value)}
                placeholder='Contoh: "Kedengarannya terlalu bagus untuk jadi kenyataan — biar aku cek ulang angkanya."'
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] p-3 text-xs text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="mine-tag" className="text-xs font-semibold text-[#17211D]">
                Sumber Imersi
              </label>
              <select
                id="mine-tag"
                value={mineTag}
                onChange={(e) => setMineTag(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] px-3 py-2 text-xs text-[#17211D]"
              >
                <option>YouTube / Podcast</option>
                <option>BBC / VOA / Artikel</option>
                <option>Film / Series</option>
                <option>Rapat Kerja / Slack</option>
                <option>Buku / Novel</option>
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F]"
            >
              <Plus className="h-4 w-4" />
              Simpan ke Bank Kalimat Saya
            </button>
          </form>

          <section className="space-y-3">
            {minedSentences.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#C8C0AE] bg-white p-8 text-center">
                <p className="font-serif text-lg font-semibold text-[#17211D]">
                  Belum ada kalimat yang ditambang
                </p>
                <p className="mt-1 text-xs text-[#697871]">
                  Mulai kumpulkan 3 kalimat alami setiap hari dari konten Inggris yang Anda tonton atau baca!
                </p>
              </div>
            ) : (
              minedSentences.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#DFD9CB] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4B5A53]">
                        {item.sourceTag} · {item.createdAt}
                      </span>
                      <p className="mt-2 font-serif text-base font-medium text-[#17211D]">
                        “{item.en}”
                      </p>
                      <p className="mt-1 text-xs text-[#4B5A53]">{item.idNote}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(item.en, audioSettings)}
                        aria-label="Putar kalimat"
                        className="rounded-md bg-[#0F3D2E] p-2 text-white hover:bg-[#17523F]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onSendSentenceToSrs({
                            id: item.id,
                            word: item.en,
                            ipa: item.sourceTag,
                            pos: 'mined sentence',
                            meaningId: item.idNote,
                            exampleEn: item.en,
                            exampleId: item.idNote,
                            level: 'B1',
                            unitId: 'sentence-mining',
                          })
                        }
                        aria-label="Kirim ke SRS"
                        title="Kirim ke dek Kartu Memori SRS"
                        className="rounded-md bg-[#FAEDE2] p-2 text-[#8F3F0C] hover:bg-[#F3D9C2]"
                      >
                        <BookmarkPlus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteMinedSentence(item.id)}
                        aria-label="Hapus kalimat"
                        className="rounded-md p-2 text-[#697871] hover:bg-[#FAE8E6] hover:text-[#B53227]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      )}

      {/* TAB 4: IRREGULAR VERBS RAPID-FIRE DRILL */}
      {tab === 'verbs' && (
        <section className="mx-auto max-w-2xl rounded-xl border border-[#DFD9CB] bg-white p-6 md:p-8">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded bg-[#0F3D2E] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
              Level {currentVerb.cefr} · Refleks V1 → V2 → V3
            </span>
            <span className="font-mono text-xs tabular-nums text-[#4B5A53]">
              Skor sesi: <strong className="text-[#1C6B4E]">{verbScore.ok}</strong>/{verbScore.total}
            </span>
          </div>

          <div className="mt-6 text-center">
            <div className="text-xs text-[#697871]">Bentuk Dasar (V1)</div>
            <div className="mt-1 font-serif text-4xl font-bold text-[#17211D]">
              {currentVerb.v1}
            </div>
            <div className="mt-1 text-sm font-medium text-[#0F3D2E]">
              ({currentVerb.meaningId})
            </div>
          </div>

          <form onSubmit={handleCheckVerb} className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="v2-in" className="text-xs font-semibold text-[#4B5A53]">
                V2 (Simple Past)
              </label>
              <input
                id="v2-in"
                type="text"
                disabled={verbStatus !== 'idle'}
                value={v2Input}
                onChange={(e) => setV2Input(e.target.value)}
                placeholder="Ketik V2..."
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] px-3.5 py-2.5 font-mono text-sm text-[#17211D]"
              />
            </div>

            <div>
              <label htmlFor="v3-in" className="text-xs font-semibold text-[#4B5A53]">
                V3 (Past Participle)
              </label>
              <input
                id="v3-in"
                type="text"
                disabled={verbStatus !== 'idle'}
                value={v3Input}
                onChange={(e) => setV3Input(e.target.value)}
                placeholder="Ketik V3..."
                className="mt-1 w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] px-3.5 py-2.5 font-mono text-sm text-[#17211D]"
              />
            </div>

            <div className="sm:col-span-2 flex justify-center gap-2 pt-2">
              {verbStatus === 'idle' ? (
                <button
                  type="submit"
                  className="rounded-lg bg-[#0F3D2E] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F]"
                >
                  Periksa Jawaban
                </button>
              ) : (
                <button
                  type="button"
                  onClick={nextVerb}
                  className="rounded-lg bg-[#C8641E] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
                >
                  Kata Kerja Berikutnya →
                </button>
              )}
            </div>
          </form>

          {verbStatus !== 'idle' && (
            <div
              className={`animate-panel mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
                verbStatus === 'correct'
                  ? 'border-[#1C6B4E] bg-[#E4F2EC] text-[#144B37]'
                  : 'border-[#B53227] bg-[#FAE8E6] text-[#8F241B]'
              }`}
            >
              <div className="text-xs">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  {verbStatus === 'correct' ? 'Sempurna! (+10 XP)' : 'Kunci yang benar:'}
                </div>
                <div className="mt-1 font-mono text-sm font-semibold">
                  {currentVerb.v1} → {currentVerb.v2} → {currentVerb.v3}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    `${currentVerb.v1}, ${currentVerb.v2.replace(/\([^)]*\)/g, '')}, ${currentVerb.v3.replace(/\([^)]*\)/g, '')}`,
                    audioSettings
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-2 text-xs font-semibold text-white"
              >
                <Volume2 className="h-3.5 w-3.5" /> Dengar V1–V2–V3
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
