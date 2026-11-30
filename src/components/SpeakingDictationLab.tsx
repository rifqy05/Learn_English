import React from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Keyboard,
  Mic,
  MicOff,
  Volume2,
} from 'lucide-react';
import type { AudioSettings, SpeakingDrill } from '../types/curriculum';
import {
  isSpeechRecognitionSupported,
  scoreSpokenOrTyped,
  speakText,
  startSpeechRecognition,
} from '../utils/speech';

interface SpeakingDictationLabProps {
  drills: SpeakingDrill[];
  audioSettings: AudioSettings;
  completedIds: string[];
  onCompleteDrill: (drillId: string) => void;
}

export const SpeakingDictationLab: React.FC<SpeakingDictationLabProps> = ({
  drills,
  audioSettings,
  completedIds,
  onCompleteDrill,
}) => {
  const [mode, setMode] = React.useState<'shadowing' | 'dictation'>('shadowing');
  const [listeningId, setListeningId] = React.useState<string | null>(null);
  const [micError, setMicError] = React.useState<string | null>(null);
  const [spokenResults, setSpokenResults] = React.useState<
    Record<
      string,
      {
        transcript: string;
        accuracyPercent: number;
        wordResults: { word: string; matched: boolean }[];
      }
    >
  >({});
  const [dictationInputs, setDictationInputs] = React.useState<Record<string, string>>({});
  const [revealedDictation, setRevealedDictation] = React.useState<Record<string, boolean>>({});
  const stopRecRef = React.useRef<(() => void) | null>(null);
  const micSupported = React.useMemo(() => isSpeechRecognitionSupported(), []);

  React.useEffect(() => {
    return () => {
      stopRecRef.current?.();
    };
  }, []);

  const handleRecord = (drill: SpeakingDrill) => {
    setMicError(null);
    if (listeningId === drill.id) {
      stopRecRef.current?.();
      setListeningId(null);
      return;
    }
    stopRecRef.current?.();
    setListeningId(drill.id);

    const stopFn = startSpeechRecognition(audioSettings.accent, {
      onResult: ({ transcript }) => {
        const scored = scoreSpokenOrTyped(drill.targetEn, transcript);
        setSpokenResults((prev) => ({
          ...prev,
          [drill.id]: { transcript, ...scored },
        }));
        if (scored.accuracyPercent >= 70) {
          onCompleteDrill(drill.id);
        }
      },
      onError: (msg) => {
        setMicError(msg);
      },
      onEnd: () => {
        setListeningId(null);
      },
    });
    stopRecRef.current = stopFn;
  };

  const handleCheckDictation = (drill: SpeakingDrill) => {
    const attempt = dictationInputs[drill.id] || '';
    const scored = scoreSpokenOrTyped(drill.targetEn, attempt);
    setSpokenResults((prev) => ({
      ...prev,
      [drill.id]: { transcript: attempt, ...scored },
    }));
    if (scored.accuracyPercent >= 75) {
      onCompleteDrill(drill.id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#17211D]">
            Lab Bicara (Shadowing) &amp; Dikte Audio
          </h2>
          <p className="mt-0.5 text-xs text-[#4B5A53]">
            Latih otot mulut dengan menirukan intonasi asli (Shadowing) atau uji ketajaman telinga dengan mengetik kalimat yang didengar (Dictation).
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-[#DFD9CB] bg-[#F7F5EF] p-1">
          <button
            type="button"
            onClick={() => setMode('shadowing')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'shadowing'
                ? 'bg-[#0F3D2E] text-white'
                : 'text-[#4B5A53] hover:text-[#17211D]'
            }`}
          >
            <Mic className="h-3.5 w-3.5" />
            Mode Shadowing (Bicara)
          </button>
          <button
            type="button"
            onClick={() => setMode('dictation')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'dictation'
                ? 'bg-[#0F3D2E] text-white'
                : 'text-[#4B5A53] hover:text-[#17211D]'
            }`}
          >
            <Keyboard className="h-3.5 w-3.5" />
            Mode Dikte (Ketik Audio)
          </button>
        </div>
      </div>

      {mode === 'shadowing' && !micSupported && (
        <div className="rounded-xl border border-[#C8641E] bg-[#FAEDE2] p-4 text-xs text-[#7D360A]">
          Browser Anda tidak menyediakan Web Speech Recognition bawaan. Anda tetap dapat mendengarkan audio dan menirukannya keras-keras, atau beralih ke <strong>Mode Dikte</strong> untuk pemeriksaan skor otomatis.
        </div>
      )}

      {micError && (
        <div className="rounded-xl border border-[#B53227] bg-[#FAE8E6] p-3.5 text-xs text-[#8F241B]">
          {micError}
        </div>
      )}

      <div className="space-y-4">
        {drills.map((drill, idx) => {
          const done = completedIds.includes(drill.id);
          const result = spokenResults[drill.id];
          const isRecording = listeningId === drill.id;
          const isRevealed = Boolean(revealedDictation[drill.id]);

          return (
            <div
              key={drill.id}
              className="rounded-xl border border-[#DFD9CB] bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#0F3D2E]">
                  Latihan {idx + 1} · {drill.promptId}
                </span>
                {done && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F2EC] px-2.5 py-0.5 text-xs font-semibold text-[#1C6B4E]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Tercapai
                  </span>
                )}
              </div>

              {/* Target Sentence (visible in Shadowing, hidden by default in Dictation) */}
              {mode === 'shadowing' || isRevealed ? (
                <div className="mt-3 rounded-lg bg-[#FAF9F5] p-4">
                  <div className="font-serif text-lg font-semibold text-[#17211D]">
                    “{drill.targetEn}”
                  </div>
                  <div className="mt-1 font-mono text-xs text-[#C8641E]">
                    {drill.ipaHint}
                  </div>
                  <div className="mt-2 text-xs text-[#4B5A53]">
                    <strong className="text-[#0F3D2E]">Tips Pelafalan: </strong>
                    {drill.pronunciationTipId}
                  </div>
                </div>
              ) : (
                <div className="mt-3 rounded-lg border border-dashed border-[#C8C0AE] bg-[#FAF9F5] p-4 text-xs text-[#4B5A53]">
                  Teks disembunyikan dalam Mode Dikte. Putar audio lalu ketik kalimat yang Anda dengar persis di bawah ini.
                </div>
              )}

              {/* Audio Controls */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakText(drill.targetEn, audioSettings)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Putar Normal
                </button>
                <button
                  type="button"
                  onClick={() =>
                    speakText(drill.targetEn, audioSettings, { rateOverride: 0.72 })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3 py-2 text-xs font-medium text-[#17211D] hover:border-[#0F3D2E]"
                >
                  Putar Pelan (0.72x)
                </button>

                {mode === 'shadowing' ? (
                  <>
                    {micSupported && (
                      <button
                        type="button"
                        onClick={() => handleRecord(drill)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          isRecording
                            ? 'bg-[#B53227] text-white'
                            : 'bg-[#C8641E] text-white hover:bg-[#AE5415]'
                        }`}
                      >
                        {isRecording ? (
                          <>
                            <MicOff className="h-3.5 w-3.5" /> Hentikan &amp; Nilai...
                          </>
                        ) : (
                          <>
                            <Mic className="h-3.5 w-3.5" /> Ucapkan Lewat Mikrofon
                          </>
                        )}
                      </button>
                    )}
                    {!done && (
                      <button
                        type="button"
                        onClick={() => onCompleteDrill(drill.id)}
                        className="ml-auto rounded-lg border border-[#1C6B4E] bg-[#E4F2EC] px-3 py-2 text-xs font-semibold text-[#1C6B4E] hover:bg-[#D5ECE1]"
                      >
                        Tandai Sudah Dilatih Keras
                      </button>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedDictation((prev) => ({
                        ...prev,
                        [drill.id]: !prev[drill.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-white px-3 py-2 text-xs font-medium text-[#4B5A53] hover:text-[#17211D]"
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Sembunyikan Kunci
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Intip Kunci Teks
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Dictation Input */}
              {mode === 'dictation' && (
                <div className="mt-3.5 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={dictationInputs[drill.id] || ''}
                    onChange={(e) =>
                      setDictationInputs((prev) => ({
                        ...prev,
                        [drill.id]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCheckDictation(drill);
                    }}
                    placeholder="Ketik persis kalimat bahasa Inggris yang Anda dengar..."
                    className="flex-1 rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] px-3.5 py-2.5 text-sm text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleCheckDictation(drill)}
                    className="rounded-lg bg-[#C8641E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
                  >
                    Periksa Dikte
                  </button>
                </div>
              )}

              {/* Accuracy Breakdown */}
              {result && (
                <div className="mt-4 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#17211D]">
                      {mode === 'shadowing' ? 'Terdeteksi dari suara:' : 'Ketikan Anda:'}{' '}
                      <span className="font-normal italic text-[#4B5A53]">
                        “{result.transcript || '(kosong)'}”
                      </span>
                    </span>
                    <span
                      className={`font-mono font-bold tabular-nums ${
                        result.accuracyPercent >= 75
                          ? 'text-[#1C6B4E]'
                          : 'text-[#C8641E]'
                      }`}
                    >
                      Akurasi {result.accuracyPercent}%
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {result.wordResults.map((wr, wIdx) => (
                      <span
                        key={`${wr.word}-${wIdx}`}
                        className={`rounded px-2 py-0.5 font-mono text-xs ${
                          wr.matched
                            ? 'bg-[#E4F2EC] text-[#144B37]'
                            : 'bg-[#FAE8E6] text-[#8F241B] line-through'
                        }`}
                      >
                        {wr.word}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
