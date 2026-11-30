import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  MessageCircle,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  ROLEPLAY_SCENARIOS,
  type RoleplayOption,
  type RoleplayScenario,
} from '../data/roleplayScenarios';
import type { AudioSettings } from '../types/curriculum';
import {
  isSpeechRecognitionSupported,
  scoreSpokenOrTyped,
  speakText,
  startSpeechRecognition,
} from '../utils/speech';

interface RoleplayViewProps {
  audioSettings: AudioSettings;
  completedScenarioIds: string[];
  onCompleteScenario: (scenarioId: string) => void;
}

interface ChatLogEntry {
  sender: 'npc' | 'user';
  name: string;
  en: string;
  idHint?: string;
  quality?: RoleplayOption['quality'];
  feedbackId?: string;
}

export const RoleplayView: React.FC<RoleplayViewProps> = ({
  audioSettings,
  completedScenarioIds,
  onCompleteScenario,
}) => {
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [turnIdx, setTurnIdx] = React.useState(0);
  const [chatLog, setChatLog] = React.useState<ChatLogEntry[]>([]);
  const [showNpcId, setShowNpcId] = React.useState(true);
  const [finished, setFinished] = React.useState(false);

  // Optional microphone practice on user's chosen option
  const [practicingOpt, setPracticingOpt] = React.useState<RoleplayOption | null>(null);
  const [recording, setRecording] = React.useState(false);
  const [micScore, setMicScore] = React.useState<{
    transcript: string;
    accuracy: number;
  } | null>(null);
  const stopMicRef = React.useRef<(() => void) | null>(null);
  const micOk = React.useMemo(() => isSpeechRecognitionSupported(), []);

  const scenario: RoleplayScenario | null = React.useMemo(
    () => ROLEPLAY_SCENARIOS.find((s) => s.id === activeId) || null,
    [activeId]
  );

  React.useEffect(() => {
    return () => stopMicRef.current?.();
  }, []);

  const startScenario = (s: RoleplayScenario) => {
    setActiveId(s.id);
    setTurnIdx(0);
    setFinished(false);
    setPracticingOpt(null);
    setMicScore(null);
    const firstTurn = s.turns[0];
    setChatLog([
      {
        sender: 'npc',
        name: firstTurn.npcName,
        en: firstTurn.npcEn,
        idHint: firstTurn.npcId,
      },
    ]);
    speakText(firstTurn.npcEn, audioSettings);
  };

  const commitReply = (opt: RoleplayOption) => {
    if (!scenario) return;
    setPracticingOpt(null);
    setMicScore(null);

    const nextLog: ChatLogEntry[] = [
      ...chatLog,
      {
        sender: 'user',
        name: 'Anda',
        en: opt.en,
        idHint: opt.idHint,
        quality: opt.quality,
        feedbackId: opt.feedbackId,
      },
    ];

    const nextTurnIdx = turnIdx + 1;
    if (nextTurnIdx < scenario.turns.length) {
      const nextNpc = scenario.turns[nextTurnIdx];
      nextLog.push({
        sender: 'npc',
        name: nextNpc.npcName,
        en: nextNpc.npcEn,
        idHint: nextNpc.npcId,
      });
      setChatLog(nextLog);
      setTurnIdx(nextTurnIdx);
      window.setTimeout(() => speakText(nextNpc.npcEn, audioSettings), 450);
    } else {
      setChatLog(nextLog);
      setFinished(true);
      onCompleteScenario(scenario.id);
    }
  };

  const handleRecordOption = (opt: RoleplayOption) => {
    setPracticingOpt(opt);
    setMicScore(null);
    if (recording) {
      stopMicRef.current?.();
      setRecording(false);
      return;
    }
    setRecording(true);
    const stop = startSpeechRecognition(audioSettings.accent, {
      onResult: ({ transcript }) => {
        const scored = scoreSpokenOrTyped(opt.en, transcript);
        setMicScore({ transcript, accuracy: scored.accuracyPercent });
      },
      onError: () => setRecording(false),
      onEnd: () => setRecording(false),
    });
    stopMicRef.current = stop;
  };

  if (scenario) {
    const currentTurn = scenario.turns[turnIdx];

    return (
      <div className="animate-panel mx-auto max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-5">
          <div>
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D2E] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Daftar Skenario
            </button>
            <h1 className="mt-1.5 font-serif text-2xl font-semibold text-[#17211D]">
              {scenario.title}
            </h1>
            <p className="text-xs text-[#4B5A53]">
              Lawan bicara: <strong>{scenario.partnerRole}</strong> · {scenario.settingId}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowNpcId((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3 py-2 text-xs font-semibold text-[#17211D]"
            >
              {showNpcId ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showNpcId ? 'Sembunyikan Arti' : 'Tampilkan Arti ID'}
            </button>
            <button
              type="button"
              onClick={() => startScenario(scenario)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#DFD9CB] bg-white px-3 py-2 text-xs font-semibold text-[#4B5A53] hover:text-[#17211D]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Ulangi
            </button>
          </div>
        </div>

        {/* Conversation Thread */}
        <section className="space-y-3 rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-5">
          {chatLog.map((entry, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${
                entry.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[88%] rounded-xl border p-4 ${
                  entry.sender === 'user'
                    ? 'border-[#0F3D2E] bg-[#0F3D2E] text-[#FAF8F2]'
                    : 'border-[#DFD9CB] bg-white text-[#17211D]'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase ${
                      entry.sender === 'user' ? 'text-[#F4B47B]' : 'text-[#0F3D2E]'
                    }`}
                  >
                    {entry.name}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => speakText(entry.en, audioSettings)}
                      aria-label="Putar audio dialog"
                      className={`rounded p-1 ${
                        entry.sender === 'user'
                          ? 'bg-[#17523F] text-white'
                          : 'bg-[#EFECE3] text-[#0F3D2E]'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    {entry.sender === 'npc' && (
                      <button
                        type="button"
                        onClick={() =>
                          speakText(entry.en, audioSettings, { rateOverride: 0.72 })
                        }
                        className="rounded bg-[#EFECE3] px-1.5 py-0.5 text-[10px] font-semibold text-[#4B5A53]"
                      >
                        Pelan
                      </button>
                    )}
                  </div>
                </div>
                <p className="mt-1.5 font-serif text-base leading-relaxed">
                  {entry.en}
                </p>
                {showNpcId && entry.idHint && (
                  <p
                    className={`mt-1 text-xs ${
                      entry.sender === 'user' ? 'text-[#C8DDD4]' : 'text-[#4B5A53]'
                    }`}
                  >
                    {entry.idHint}
                  </p>
                )}
              </div>

              {entry.feedbackId && (
                <div
                  className={`mt-1.5 max-w-[88%] rounded-lg px-3 py-2 text-xs ${
                    entry.quality === 'best'
                      ? 'bg-[#E4F2EC] text-[#144B37]'
                      : entry.quality === 'ok'
                      ? 'bg-[#EFECE3] text-[#32423B]'
                      : 'bg-[#FAE8E6] text-[#8F241B]'
                  }`}
                >
                  <strong>
                    {entry.quality === 'best'
                      ? 'Sangat Alami! '
                      : entry.quality === 'ok'
                      ? 'Bagus: '
                      : 'Catatan Perbaikan: '}
                  </strong>
                  {entry.feedbackId}
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Reply Choices OR Completion Card */}
        {!finished ? (
          <section className="rounded-xl border border-[#DFD9CB] bg-white p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#17211D]">
                Pilih Balasan Anda (atau dengarkan &amp; ucapkan dulu lewat mikrofon!):
              </h2>
              <span className="font-mono text-xs text-[#697871]">
                Giliran {turnIdx + 1} / {scenario.turns.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {currentTurn.options.map((opt, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4 transition-colors hover:border-[#0F3D2E]"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <div className="font-serif text-base font-semibold text-[#17211D]">
                        “{opt.en}”
                      </div>
                      {showNpcId && (
                        <div className="mt-0.5 text-xs text-[#4B5A53]">
                          {opt.idHint}
                        </div>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(opt.en, audioSettings)}
                        className="rounded-lg border border-[#DFD9CB] bg-white p-2 text-[#0F3D2E] hover:border-[#0F3D2E]"
                        title="Dengar cara pengucapannya dulu"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      {micOk && (
                        <button
                          type="button"
                          onClick={() => handleRecordOption(opt)}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-white ${
                            recording && practicingOpt?.en === opt.en
                              ? 'bg-[#B53227]'
                              : 'bg-[#C8641E] hover:bg-[#AE5415]'
                          }`}
                        >
                          {recording && practicingOpt?.en === opt.en ? (
                            <>
                              <MicOff className="h-3.5 w-3.5" /> Stop
                            </>
                          ) : (
                            <>
                              <Mic className="h-3.5 w-3.5" /> Ucapkan
                            </>
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => commitReply(opt)}
                        className="rounded-lg bg-[#0F3D2E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                      >
                        Kirim Balasan
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {micScore && practicingOpt && (
              <div className="animate-panel flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#1C6B4E] bg-[#E4F2EC] p-3.5 text-xs text-[#144B37]">
                <div>
                  <strong>Terdeteksi:</strong> “{micScore.transcript}” ·{' '}
                  <strong className="font-mono">Akurasi {micScore.accuracy}%</strong>
                </div>
                <button
                  type="button"
                  onClick={() => commitReply(practicingOpt)}
                  className="rounded-md bg-[#0F3D2E] px-3 py-1.5 font-semibold text-white"
                >
                  Lanjut dengan Balasan Ini →
                </button>
              </div>
            )}
          </section>
        ) : (
          <section className="animate-panel rounded-xl border border-[#1C6B4E] bg-[#E4F2EC] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-[#144B37]">
                  <Sparkles className="h-4 w-4" /> Roleplay Selesai (+35 XP)
                </div>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#17211D]">
                  Hebat! Anda berhasil menyelesaikan percakapan nyata ini.
                </h2>
                <p className="mt-1 text-xs text-[#32423B]">
                  Coba ulangi dengan tombol “Sembunyikan Arti” dan ucapkan langsung lewat mikrofon untuk melatih refleks tanpa teks Indonesia!
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => startScenario(scenario)}
                  className="rounded-lg border border-[#0F3D2E] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F3D2E]"
                >
                  Ulangi Tanpa Arti ID
                </button>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  Pilih Skenario Lain
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
          Simulator Roleplay Ngobrol 2 Arah (Anti-Malu)
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[#4B5A53]">
          Latih keberanian merespons percakapan nyata sebelum bertemu orang asing sungguhan! Lawan bicara akan berbicara lewat audio, Anda membalas (klik atau langsung lewat mikrofon) dan langsung mendapat umpan balik kesopanan &amp; jebakan bahasa Indonesia.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {ROLEPLAY_SCENARIOS.map((s) => {
          const done = completedScenarioIds.includes(s.id);
          return (
            <article
              key={s.id}
              className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5 transition-colors hover:border-[#0F3D2E]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#0F3D2E] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    {s.level} · {s.turns.length} giliran
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F2EC] px-2.5 py-0.5 text-xs font-semibold text-[#1C6B4E]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Tuntas
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-serif text-xl font-semibold text-[#17211D]">
                  {s.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5A53]">
                  {s.settingId}
                </p>
                <div className="mt-2.5 text-xs font-medium text-[#0F3D2E]">
                  Lawan bicara: {s.partnerRole}
                </div>
              </div>

              <button
                type="button"
                onClick={() => startScenario(s)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F]"
              >
                <MessageCircle className="h-4 w-4" />
                {done ? 'Latih Ulang Skenario' : 'Mulai Ngobrol Sekarang'}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
