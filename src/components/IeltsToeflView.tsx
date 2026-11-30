import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Mic,
  MicOff,
  PenTool,
  Play,
  Square,
  Volume2,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  IELTS_LISTENING,
  IELTS_READING,
  IELTS_SPEAKING_PACK,
  IELTS_WRITING_TASK2,
  TOEFL_ITP_EXAM,
} from '../data/ieltsToeflExams';
import type { AudioSettings, QuizQuestion } from '../types/curriculum';
import {
  isSpeechRecognitionSupported,
  speakText,
  startSpeechRecognition,
  stopSpeaking,
} from '../utils/speech';
import { analyzeWriting } from '../utils/writingAnalyzer';
import { profileEnglishText } from '../utils/ngslProfiler';
import { QuizEngine } from './QuizEngine';

interface IeltsToeflViewProps {
  audioSettings: AudioSettings;
  onGainXp: (xp: number, message?: string) => void;
  onRecordMistakes?: (wrong: QuizQuestion[], sourceLabel: string) => void;
}

function estimateIeltsWritingBand(text: string): {
  overall: number;
  taskResponse: number;
  coherence: number;
  lexical: number;
  grammar: number;
  feedbackId: string[];
} {
  const analysis = analyzeWriting(text);
  const profile = profileEnglishText(text);
  const wc = analysis.wordCount;

  if (wc < 30) {
    return {
      overall: 4.0,
      taskResponse: 4.0,
      coherence: 4.0,
      lexical: 4.0,
      grammar: 4.0,
      feedbackId: ['Tulisan masih terlalu pendek. Target minimal IELTS Writing Task 2 adalah 250 kata.'],
    };
  }

  // Task Response (length + paragraph structure)
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean).length;
  let tr = 5.0;
  if (wc >= 250 && paragraphs >= 4) tr = 7.5;
  else if (wc >= 220 && paragraphs >= 3) tr = 6.5;
  else if (wc >= 150) tr = 6.0;
  if (wc >= 270 && paragraphs >= 4 && analysis.detectedConnectors.length >= 4) tr = 8.0;

  // Coherence & Cohesion
  let cc = 5.0;
  if (analysis.detectedConnectors.length >= 6 && paragraphs >= 4) cc = 8.0;
  else if (analysis.detectedConnectors.length >= 4 && paragraphs >= 3) cc = 7.0;
  else if (analysis.detectedConnectors.length >= 2) cc = 6.0;

  // Lexical Resource (uses real NAWL academic + Off-list sophistication + unique ratio!)
  const academicWords = profile.counts.NAWL + profile.offListUnique.length;
  let lr = 5.0;
  if (academicWords >= 16 && analysis.uniqueWordRatio >= 56) lr = 8.0;
  else if (academicWords >= 10 && analysis.uniqueWordRatio >= 50) lr = 7.0;
  else if (academicWords >= 5) lr = 6.0;

  // Grammatical Range & Accuracy
  let gra = 7.5;
  if (analysis.avgWordsPerSentence < 12) gra -= 1.0;
  if (analysis.avgWordsPerSentence >= 17 && analysis.issues.length === 0) gra = 8.0;
  gra -= Math.min(2.5, analysis.issues.length * 0.75);
  gra = Math.max(4.5, Math.min(8.5, Math.round(gra * 2) / 2));

  const rawAvg = (tr + cc + lr + gra) / 4;
  const overall = Math.round(rawAvg * 2) / 2;

  const feedbackId: string[] = [];
  if (wc < 250) {
    feedbackId.push(`Baru ${wc} kata — penuhi minimal 250 kata agar tidak kena penalti Task Response.`);
  }
  if (paragraphs < 4) {
    feedbackId.push('Bagi esai menjadi 4 paragraf rapi (Pendahuluan · Pandangan A · Pandangan B + Opini · Kesimpulan).');
  }
  if (analysis.detectedConnectors.length < 4) {
    feedbackId.push('Perkaya transisi wacana (Admittedly, Nevertheless, Furthermore, Consequently, In conclusion).');
  }
  if (academicWords < 10) {
    feedbackId.push('Sisipkan lebih banyak kosakata akademik NAWL/B2–C1 agar skor Lexical Resource menembus Band 7.0+.');
  }
  if (analysis.issues.length > 0) {
    feedbackId.push(`Ditemukan ${analysis.issues.length} jebakan tata bahasa Indonesia — perbaiki di panel kanan.`);
  }
  if (feedbackId.length === 0) {
    feedbackId.push('Struktur, kohesi, dan diksi akademik Anda sudah melampaui standar Band 7.5+!');
  }

  return { overall, taskResponse: tr, coherence: cc, lexical: lr, grammar: gra, feedbackId };
}

function calculateToeflItpScore(breakdown: Record<string, { correct: number; total: number }>): {
  total: number;
  listeningScaled: number;
  structureScaled: number;
  readingScaled: number;
} {
  const scaleSection = (key: string) => {
    const stat = breakdown[key];
    if (!stat || stat.total === 0) return 31;
    const ratio = stat.correct / stat.total;
    return Math.round(31 + ratio * 37); // TOEFL ITP section scale 31..68
  };
  const l = scaleSection('listening');
  const s = scaleSection('grammar');
  // Reading + vocabulary combined for Section 3
  const rStat = breakdown.reading || { correct: 0, total: 0 };
  const vStat = breakdown.vocabulary || { correct: 0, total: 0 };
  const rTotal = rStat.total + vStat.total;
  const rCorrect = rStat.correct + vStat.correct;
  const r = rTotal === 0 ? 31 : Math.round(31 + (rCorrect / rTotal) * 37);

  const total = Math.round(((l + s + r) * 10) / 3);
  return { total, listeningScaled: l, structureScaled: s, readingScaled: r };
}

export const IeltsToeflView: React.FC<IeltsToeflViewProps> = ({
  audioSettings,
  onGainXp,
  onRecordMistakes,
}) => {
  const [suite, setSuite] = React.useState<'ielts' | 'toefl'>('ielts');
  const [ieltsTab, setIeltsTab] = React.useState<'listening' | 'reading' | 'writing' | 'speaking'>('listening');

  // IELTS Listening playback
  const [playingTrack, setPlayingTrack] = React.useState(false);
  const [activeLineIdx, setActiveLineIdx] = React.useState<number | null>(null);
  const [showListeningScript, setShowListeningScript] = React.useState(false);
  const playTrackRef = React.useRef(false);

  // IELTS Writing state
  const [essay, setEssay] = React.useState(() => {
    if (typeof window === 'undefined') return '';
    return window.localStorage.getItem('verbapath_ielts_essay_v1') || '';
  });
  const [showModelEssay, setShowModelEssay] = React.useState(false);

  // IELTS Speaking Cue Card timer + Speech Recognition
  const [cueTimerSec, setCueTimerSec] = React.useState(0);
  const [cuePhase, setCuePhase] = React.useState<'idle' | 'prep' | 'speak'>('idle');
  const [recordingSpk, setRecordingSpk] = React.useState(false);
  const [spokenTranscript, setSpokenTranscript] = React.useState('');
  const [spokenErr, setSpokenErr] = React.useState<string | null>(null);
  const stopSpkRef = React.useRef<(() => void) | null>(null);
  const micOk = React.useMemo(() => isSpeechRecognitionSupported(), []);

  // TOEFL result state
  const [toeflScore, setToeflScore] = React.useState<ReturnType<typeof calculateToeflItpScore> | null>(null);

  React.useEffect(() => {
    return () => {
      playTrackRef.current = false;
      stopSpeaking();
      stopSpkRef.current?.();
    };
  }, []);

  React.useEffect(() => {
    if (cuePhase === 'idle' || cueTimerSec <= 0) return;
    const id = window.setInterval(() => {
      setCueTimerSec((s) => {
        if (s <= 1) {
          setCuePhase('idle');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [cuePhase, cueTimerSec]);

  const playListeningLine = (idx: number) => {
    if (idx >= IELTS_LISTENING.scriptLines.length) {
      playTrackRef.current = false;
      setPlayingTrack(false);
      setActiveLineIdx(null);
      return;
    }
    playTrackRef.current = true;
    setPlayingTrack(true);
    setActiveLineIdx(idx);
    speakText(IELTS_LISTENING.scriptLines[idx].text, audioSettings, {
      onEnd: () => {
        if (playTrackRef.current) playListeningLine(idx + 1);
      },
      onError: () => {
        playTrackRef.current = false;
        setPlayingTrack(false);
        setActiveLineIdx(null);
      },
    });
  };

  const stopListeningTrack = () => {
    playTrackRef.current = false;
    setPlayingTrack(false);
    setActiveLineIdx(null);
    stopSpeaking();
  };

  const handleEssayChange = (val: string) => {
    setEssay(val);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('verbapath_ielts_essay_v1', val);
    }
  };

  const essayBand = React.useMemo(() => estimateIeltsWritingBand(essay), [essay]);
  const essayAnalysis = React.useMemo(() => analyzeWriting(essay), [essay]);

  const handleToggleSpeakingMic = () => {
    setSpokenErr(null);
    if (recordingSpk) {
      stopSpkRef.current?.();
      setRecordingSpk(false);
      return;
    }
    setRecordingSpk(true);
    const stop = startSpeechRecognition(audioSettings.accent, {
      onResult: ({ transcript }) => {
        setSpokenTranscript((prev) => (prev ? `${prev} ${transcript}` : transcript));
      },
      onError: (msg) => setSpokenErr(msg),
      onEnd: () => setRecordingSpk(false),
    });
    stopSpkRef.current = stop;
  };

  const spokenWordsCount = (spokenTranscript.match(/[A-Za-z0-9'-]+/g) || []).length;

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
            Simulator Ujian Internasional: IELTS &amp; TOEFL ITP
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-[#4B5A53]">
            Uji kesiapan Anda menghadapi sertifikasi resmi dunia — lengkap dengan estimasi <strong>IELTS Band 4.0–9.0</strong> untuk esai Task 2, Cue Card Speaking 2 menit, serta kalkulator skor resmi <strong>TOEFL ITP (310–677)</strong>.
          </p>
        </div>

        {/* Suite Toggle: IELTS vs TOEFL */}
        <div className="inline-flex rounded-xl border border-[#DFD9CB] bg-white p-1.5">
          <button
            type="button"
            onClick={() => setSuite('ielts')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              suite === 'ielts'
                ? 'bg-[#0F3D2E] text-white'
                : 'text-[#4B5A53] hover:text-[#17211D]'
            }`}
          >
            IELTS Academic (4 Skill)
          </button>
          <button
            type="button"
            onClick={() => setSuite('toefl')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              suite === 'toefl'
                ? 'bg-[#C8641E] text-white'
                : 'text-[#4B5A53] hover:text-[#17211D]'
            }`}
          >
            TOEFL ITP (Skala 310–677)
          </button>
        </div>
      </div>

      {/* ================= IELTS SUITE ================= */}
      {suite === 'ielts' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#DFD9CB] bg-white p-2">
            {(
              [
                { id: 'listening', label: '1. IELTS Listening', icon: Headphones },
                { id: 'reading', label: '2. IELTS Reading (T/F/NG)', icon: BookOpen },
                { id: 'writing', label: '3. IELTS Writing Task 2 (Band Scorer)', icon: PenTool },
                { id: 'speaking', label: '4. IELTS Speaking (Part 1–3)', icon: Mic },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = ieltsTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIeltsTab(t.id)}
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

          {/* IELTS LISTENING */}
          {ieltsTab === 'listening' && (
            <div className="space-y-5">
              <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="rounded bg-[#0F3D2E] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {IELTS_LISTENING.sectionLabel}
                    </span>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-[#17211D]">
                      {IELTS_LISTENING.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#4B5A53]">
                      {IELTS_LISTENING.contextId}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {!playingTrack ? (
                      <button
                        type="button"
                        onClick={() => playListeningLine(0)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F]"
                      >
                        <Play className="h-4 w-4" />
                        Putar Rekaman Ujian Lengkap
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopListeningTrack}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#B53227] px-4 py-2.5 text-xs font-semibold text-white"
                      >
                        <Square className="h-4 w-4" />
                        Hentikan ({(activeLineIdx ?? 0) + 1}/{IELTS_LISTENING.scriptLines.length})
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowListeningScript((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3.5 py-2.5 text-xs font-semibold text-[#17211D]"
                    >
                      {showListeningScript ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {showListeningScript ? 'Sembunyikan Transkrip' : 'Cek Transkrip (Setelah Jawab)'}
                    </button>
                  </div>
                </div>

                {showListeningScript && (
                  <div className="mt-4 space-y-2 rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4">
                    {IELTS_LISTENING.scriptLines.map((line, idx) => (
                      <div
                        key={idx}
                        className={`rounded-md p-2 text-sm ${
                          activeLineIdx === idx ? 'bg-[#FAEDE2]' : ''
                        }`}
                      >
                        <strong className="font-mono text-xs uppercase text-[#0F3D2E]">
                          {line.speaker}:{' '}
                        </strong>
                        <span className="font-serif text-[#17211D]">{line.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
                <QuizEngine
                  questions={IELTS_LISTENING.questions}
                  audioSettings={audioSettings}
                  title="Pertanyaan IELTS Listening (Waspada Distraktor!)"
                  submitLabel="Nilai IELTS Listening"
                  onComplete={(res) => {
                    const estBand = (4.5 + (res.scorePercent / 100) * 4.5).toFixed(1);
                    onGainXp(50, `IELTS Listening selesai! Estimasi Band ~${estBand} (+50 XP)`);
                    if (res.wrongQuestions.length > 0) {
                      onRecordMistakes?.(res.wrongQuestions, 'IELTS Listening');
                    }
                  }}
                />
              </section>
            </div>
          )}

          {/* IELTS READING */}
          {ieltsTab === 'reading' && (
            <div className="space-y-5">
              <section className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-6">
                <span className="font-mono text-xs font-semibold text-[#0F3D2E]">
                  {IELTS_READING.subtitle}
                </span>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#17211D]">
                  {IELTS_READING.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {IELTS_READING.paragraphs.map((p) => (
                    <div key={p.label} className="flex gap-3">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0F3D2E] font-mono text-xs font-bold text-white">
                        {p.label}
                      </span>
                      <p className="reading-prose text-[16px] leading-relaxed">{p.text}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
                <QuizEngine
                  questions={IELTS_READING.questions}
                  audioSettings={audioSettings}
                  title="Pertanyaan True / False / Not Given & Inference"
                  submitLabel="Nilai IELTS Reading"
                  onComplete={(res) => {
                    const estBand = (4.5 + (res.scorePercent / 100) * 4.5).toFixed(1);
                    onGainXp(60, `IELTS Reading selesai! Estimasi Band ~${estBand} (+60 XP)`);
                    if (res.wrongQuestions.length > 0) {
                      onRecordMistakes?.(res.wrongQuestions, 'IELTS Reading');
                    }
                  }}
                />
              </section>
            </div>
          )}

          {/* IELTS WRITING TASK 2 WITH 4-CRITERION BAND SCORER */}
          {ieltsTab === 'writing' && (
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-4">
                <div className="rounded-xl border border-[#DFD9CB] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-[#0F3D2E] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                      {IELTS_WRITING_TASK2.taskLabel}
                    </span>
                    <span className="font-mono text-xs text-[#697871]">
                      Target: ≥{IELTS_WRITING_TASK2.minWords} kata · {IELTS_WRITING_TASK2.timeMinutes} mnt
                    </span>
                  </div>

                  <p className="mt-3 font-serif text-lg font-semibold leading-snug text-[#17211D]">
                    {IELTS_WRITING_TASK2.promptEn}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5A53]">
                    {IELTS_WRITING_TASK2.promptId}
                  </p>

                  <textarea
                    rows={13}
                    value={essay}
                    onChange={(e) => handleEssayChange(e.target.value)}
                    placeholder="Tulis esai IELTS Task 2 Anda (4 paragraf: Intro, Pandangan 1, Pandangan 2 + Opini Anda, Kesimpulan)..."
                    className="mt-4 w-full rounded-xl border border-[#C8C0AE] bg-[#FAF9F5] p-4 font-serif text-base leading-relaxed text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
                  />

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#4B5A53]">
                      Jumlah kata:{' '}
                      <strong
                        className={
                          essayAnalysis.wordCount >= 250 ? 'text-[#1C6B4E]' : 'text-[#C8641E]'
                        }
                      >
                        {essayAnalysis.wordCount} / 250
                      </strong>
                    </span>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setShowModelEssay((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3.5 py-2 text-xs font-semibold text-[#17211D]"
                      >
                        {showModelEssay ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {showModelEssay ? 'Sembunyikan Model Band 8.5' : 'Lihat Esai Model Band 8.5'}
                      </button>

                      <button
                        type="button"
                        disabled={essayAnalysis.wordCount < 120}
                        onClick={() =>
                          onGainXp(
                            75,
                            `Esai Task 2 dicatat! Estimasi Band ${essayBand.overall.toFixed(1)} (+75 XP)`
                          )
                        }
                        className="rounded-lg bg-[#0F3D2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17523F] disabled:opacity-45"
                      >
                        Klaim XP Latihan Esai
                      </button>
                    </div>
                  </div>
                </div>

                {showModelEssay && (
                  <div className="animate-panel rounded-xl border border-[#0F3D2E] bg-[#FAF9F5] p-6">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-mono text-xs font-bold uppercase text-[#0F3D2E]">
                        Contoh Esai Model IELTS Band 8.5 (C1–C2)
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(IELTS_WRITING_TASK2.modelBand85, audioSettings)}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Dengar Esai
                      </button>
                    </div>
                    <p className="mt-3 whitespace-pre-line font-serif text-[15px] leading-relaxed text-[#17211D]">
                      {IELTS_WRITING_TASK2.modelBand85}
                    </p>
                  </div>
                )}
              </div>

              {/* Right: Automated 4-Criterion Band Estimator */}
              <aside className="space-y-4">
                <div className="rounded-xl border border-[#0F3D2E] bg-[#0F3D2E] p-5 text-white">
                  <div className="text-xs text-[#A9C5B9]">
                    Estimasi Otomatis IELTS Writing Band
                  </div>
                  <div className="mt-1 font-mono text-4xl font-bold tabular-nums text-[#F4B47B]">
                    Band {essayBand.overall.toFixed(1)}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                    {[
                      ['Task Response', essayBand.taskResponse],
                      ['Coherence', essayBand.coherence],
                      ['Lexical (NAWL)', essayBand.lexical],
                      ['Grammar', essayBand.grammar],
                    ].map(([lbl, val]) => (
                      <div key={String(lbl)} className="rounded-lg bg-[#0A2B20] p-2.5">
                        <div className="text-[11px] text-[#A9C5B9]">{lbl}</div>
                        <div className="font-mono text-base font-bold tabular-nums">
                          {Number(val).toFixed(1)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#DFD9CB] bg-white p-5">
                  <h3 className="text-sm font-semibold text-[#17211D]">
                    Saran Peningkatan Band
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#32423B]">
                    {essayBand.feedbackId.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8641E]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {essayAnalysis.issues.length > 0 && (
                    <div className="mt-4 space-y-2 border-t border-[#ECE7DC] pt-3">
                      <div className="text-xs font-semibold text-[#8F241B]">
                        Jebakan Indonesia Terdeteksi:
                      </div>
                      {essayAnalysis.issues.map((iss, idx) => (
                        <div
                          key={idx}
                          className="rounded-md bg-[#FAE8E6] p-2.5 text-xs text-[#8F241B]"
                        >
                          <div className="font-mono font-semibold">
                            “{iss.matched}” → {iss.suggestion}
                          </div>
                          <div className="mt-0.5">{iss.reasonId}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </aside>
            </div>
          )}

          {/* IELTS SPEAKING PART 1, 2, 3 */}
          {ieltsTab === 'speaking' && (
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <div className="space-y-4">
                {/* Part 1 */}
                <section className="rounded-xl border border-[#DFD9CB] bg-white p-5">
                  <h2 className="font-serif text-xl font-semibold text-[#17211D]">
                    Part 1 — Wawancara Singkat (4–5 Menit)
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {IELTS_SPEAKING_PACK.part1.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between gap-3 rounded-lg bg-[#FAF9F5] p-3.5"
                      >
                        <div>
                          <div className="font-serif text-base font-medium text-[#17211D]">
                            {i + 1}. {item.question}
                          </div>
                          <div className="mt-1 text-xs text-[#4B5A53]">
                            Tips: {item.tipId}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(item.question, audioSettings)}
                          aria-label="Putar pertanyaan penguji"
                          className="shrink-0 rounded-md bg-[#0F3D2E] p-2 text-white hover:bg-[#17523F]"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Part 2 Cue Card */}
                <section className="rounded-xl border border-[#0F3D2E] bg-[#FAF9F5] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-[#0F3D2E] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                      Part 2 · Cue Card (1 mnt Persiapan + 2 mnt Bicara)
                    </span>
                    {cuePhase !== 'idle' && (
                      <span className="inline-flex items-center gap-1 rounded bg-[#C8641E] px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-white">
                        <Clock className="h-3.5 w-3.5" />
                        {cuePhase === 'prep' ? 'Persiapan' : 'Bicara'}: {cueTimerSec}s
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#17211D]">
                    {IELTS_SPEAKING_PACK.part2CueCard.topic}
                  </h3>
                  <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm text-[#32423B]">
                    {IELTS_SPEAKING_PACK.part2CueCard.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCuePhase('prep');
                        setCueTimerSec(60);
                      }}
                      className="rounded-lg border border-[#0F3D2E] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F3D2E]"
                    >
                      Mulai Timer Persiapan (60 dtk)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCuePhase('speak');
                        setCueTimerSec(120);
                      }}
                      className="rounded-lg bg-[#0F3D2E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                    >
                      Mulai Timer Bicara (2 Menit)
                    </button>
                  </div>
                </section>

                {/* Part 3 */}
                <section className="rounded-xl border border-[#DFD9CB] bg-white p-5">
                  <h2 className="font-serif text-xl font-semibold text-[#17211D]">
                    Part 3 — Diskusi Abstrak (B2–C2)
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {IELTS_SPEAKING_PACK.part3.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between gap-3 rounded-lg bg-[#FAF9F5] p-3.5"
                      >
                        <div>
                          <div className="font-serif text-base font-medium text-[#17211D]">
                            {item.question}
                          </div>
                          <div className="mt-1 text-xs text-[#4B5A53]">
                            Tips: {item.tipId}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(item.question, audioSettings)}
                          aria-label="Putar pertanyaan Part 3"
                          className="shrink-0 rounded-md bg-[#0F3D2E] p-2 text-white"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right: Live Speech Transcript & Fluency Capture */}
              <aside className="rounded-xl border border-[#DFD9CB] bg-white p-5">
                <h3 className="font-serif text-lg font-semibold text-[#17211D]">
                  Perekam Transkrip &amp; Cek Kelancaran
                </h3>
                <p className="mt-1 text-xs text-[#4B5A53]">
                  Rekam jawaban Anda untuk melihat jumlah kata yang terucap dan memeriksa struktur kalimat secara langsung.
                </p>

                {spokenErr && (
                  <div className="mt-3 rounded-lg bg-[#FAE8E6] p-2.5 text-xs text-[#8F241B]">
                    {spokenErr}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {micOk ? (
                    <button
                      type="button"
                      onClick={handleToggleSpeakingMic}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold text-white ${
                        recordingSpk ? 'bg-[#B53227]' : 'bg-[#C8641E] hover:bg-[#AE5415]'
                      }`}
                    >
                      {recordingSpk ? (
                        <>
                          <MicOff className="h-4 w-4" /> Berhenti Merekam
                        </>
                      ) : (
                        <>
                          <Mic className="h-4 w-4" /> Mulai Rekam Jawaban
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="text-xs text-[#8F3F0C]">
                      Mikrofon Web Speech tidak aktif di browser ini — latih bicara keras dengan timer 2 menit!
                    </span>
                  )}

                  {spokenTranscript && (
                    <button
                      type="button"
                      onClick={() => setSpokenTranscript('')}
                      className="rounded-lg border border-[#DFD9CB] px-3 py-2 text-xs text-[#4B5A53]"
                    >
                      Bersihkan
                    </button>
                  )}
                </div>

                <div className="mt-4 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] p-3.5">
                  <div className="flex items-center justify-between text-xs text-[#697871]">
                    <span>Transkrip Ucapan Anda</span>
                    <span className="font-mono font-semibold tabular-nums text-[#0F3D2E]">
                      {spokenWordsCount} kata
                    </span>
                  </div>
                  <p className="mt-2 min-h-32 font-serif text-sm leading-relaxed text-[#17211D]">
                    {spokenTranscript ||
                      'Hasil ucapan Anda akan muncul otomatis di sini. Target sehat untuk Part 2 (2 menit) adalah 220–280 kata dengan tempo tenang & jernih.'}
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      )}

      {/* ================= TOEFL ITP SUITE ================= */}
      {suite === 'toefl' && (
        <div className="space-y-5">
          {toeflScore && (
            <section className="animate-panel rounded-xl border border-[#0F3D2E] bg-[#0F3D2E] p-6 text-white">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-[#F4B47B]">
                    <Award className="h-4 w-4" />
                    Laporan Skor Estimasi TOEFL ITP
                  </div>
                  <div className="mt-1 font-serif text-4xl font-bold tabular-nums">
                    Skor: {toeflScore.total} <span className="text-lg font-normal text-[#A9C5B9]">/ 677</span>
                  </div>
                  <p className="mt-1 text-xs text-[#C8DDD4]">
                    {toeflScore.total >= 627
                      ? 'Level C1 (Gold Certificate — Siap S2/S3 & beasiswa internasional top!)'
                      : toeflScore.total >= 543
                      ? 'Level B2 (Silver Certificate — Memenuhi syarat mayoritas beasiswa LPDP & kampus global!)'
                      : toeflScore.total >= 460
                      ? 'Level B1 (Bronze Certificate — Fondasi kuat, perkuat Structure & Academic Reading!)'
                      : 'Level A2 — Perkuat dasar grammar & NGSL di VerbaPath lalu coba lagi.'}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-center">
                  {[
                    ['Listening', toeflScore.listeningScaled],
                    ['Structure', toeflScore.structureScaled],
                    ['Reading', toeflScore.readingScaled],
                  ].map(([lbl, sc]) => (
                    <div key={String(lbl)} className="rounded-lg bg-[#0A2B20] px-4 py-3">
                      <div className="text-[11px] text-[#A9C5B9]">{lbl}</div>
                      <div className="font-mono text-xl font-bold tabular-nums text-white">
                        {sc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Reading Passage for Section 3 */}
          <section className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-6">
            <div className="font-mono text-xs font-semibold uppercase text-[#0F3D2E]">
              Bacaan Section 3 TOEFL ITP (Gunakan untuk Soal 11–15)
            </div>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#17211D]">
              {TOEFL_ITP_EXAM.readingPassage.title}
            </h2>
            <div className="mt-3 space-y-3">
              {TOEFL_ITP_EXAM.readingPassage.paragraphs.map((p, i) => (
                <p key={i} className="reading-prose text-[16px] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
            <QuizEngine
              questions={TOEFL_ITP_EXAM.questions}
              audioSettings={audioSettings}
              title={TOEFL_ITP_EXAM.title}
              submitLabel="Hitung Estimasi Skor TOEFL ITP (310–677)"
              onComplete={(res) => {
                const scaled = calculateToeflItpScore(res.skillBreakdown);
                setToeflScore(scaled);
                onGainXp(90, `Simulasi TOEFL ITP selesai! Estimasi skor ${scaled.total} (+90 XP)`);
                if (res.wrongQuestions.length > 0) {
                  onRecordMistakes?.(res.wrongQuestions, 'TOEFL ITP Simulator');
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </section>
        </div>
      )}
    </div>
  );
};
