import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Save,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { AudioSettings, WritingPrompt } from '../types/curriculum';
import { analyzeWriting } from '../utils/writingAnalyzer';
import { speakText } from '../utils/speech';

interface WritingLabProps {
  unitId: string;
  prompt: WritingPrompt;
  audioSettings: AudioSettings;
  isCompleted: boolean;
  onSaveWriting: () => void;
}

export const WritingLab: React.FC<WritingLabProps> = ({
  unitId,
  prompt,
  audioSettings,
  isCompleted,
  onSaveWriting,
}) => {
  const draftKey = `verbapath_draft_${unitId}`;
  const [text, setText] = React.useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return window.localStorage.getItem(draftKey) || '';
  });
  const [showModel, setShowModel] = React.useState(false);
  const [savedToast, setSavedToast] = React.useState(false);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      setText(window.localStorage.getItem(draftKey) || '');
      setShowModel(false);
      setSavedToast(false);
    }
  }, [draftKey]);

  const handleChange = (val: string) => {
    setText(val);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(draftKey, val);
    }
  };

  const analysis = React.useMemo(() => analyzeWriting(text), [text]);
  const meetsWordTarget = analysis.wordCount >= prompt.targetWordsMin;

  const handleMarkDone = () => {
    onSaveWriting();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2600);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
      {/* Left: Editor & Prompt */}
      <div className="space-y-4">
        <div className="rounded-xl border border-[#DFD9CB] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-semibold text-[#17211D]">
              {prompt.title}
            </h2>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F2EC] px-2.5 py-0.5 text-xs font-semibold text-[#1C6B4E]">
                <CheckCircle2 className="h-3.5 w-3.5" /> Latihan Tuntas
              </span>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5A53]">
            {prompt.scenarioId}
          </p>

          {/* Useful Starter Phrases */}
          <div className="mt-4">
            <div className="text-xs font-semibold text-[#4B5A53]">
              Frasa kunci (klik untuk menyisipkan ke tulisan Anda):
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {prompt.keyPhrases.map((phrase) => (
                <button
                  key={phrase}
                  type="button"
                  onClick={() =>
                    handleChange(text ? `${text.trimEnd()} ${phrase} ` : `${phrase} `)
                  }
                  className="rounded-md border border-[#DFD9CB] bg-[#FAF9F5] px-2.5 py-1 font-mono text-xs text-[#0F3D2E] hover:border-[#C8641E] hover:bg-[#FAEDE2]"
                >
                  + {phrase}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea */}
          <div className="mt-4">
            <label htmlFor={`writing-${unitId}`} className="sr-only">
              Area Menulis Bahasa Inggris
            </label>
            <textarea
              id={`writing-${unitId}`}
              rows={9}
              value={text}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Tulis paragraf bahasa Inggris Anda di sini... Penganalisis otomatis akan mendeteksi jumlah kata, kata hubung wacana, dan jebakan umum penutur Indonesia secara real-time."
              className="w-full rounded-xl border border-[#C8C0AE] bg-[#FAF9F5] p-4 font-serif text-base leading-relaxed text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
            />
          </div>

          {/* Footer Action Row */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs tabular-nums text-[#4B5A53]">
              Target minimal:{' '}
              <strong className={meetsWordTarget ? 'text-[#1C6B4E]' : 'text-[#C8641E]'}>
                {analysis.wordCount} / {prompt.targetWordsMin} kata
              </strong>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowModel((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3.5 py-2 text-xs font-semibold text-[#17211D] hover:border-[#0F3D2E]"
              >
                {showModel ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" /> Sembunyikan Contoh Jawaban
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Bandingkan Contoh Jawaban
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={!meetsWordTarget}
                onClick={handleMarkDone}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  meetsWordTarget
                    ? 'bg-[#0F3D2E] text-white hover:bg-[#17523F]'
                    : 'cursor-not-allowed bg-[#DFD9CB] text-[#697871]'
                }`}
              >
                <Save className="h-3.5 w-3.5" />
                {savedToast ? 'Tersimpan (+25 XP)!' : 'Simpan & Selesaikan Menulis'}
              </button>
            </div>
          </div>
        </div>

        {/* Model Answer Reveal */}
        {showModel && (
          <div className="animate-panel rounded-xl border border-[#0F3D2E] bg-[#FAF9F5] p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold uppercase tracking-wide text-[#0F3D2E]">
                Contoh Jawaban Standar Unit Ini
              </div>
              <button
                type="button"
                onClick={() => speakText(prompt.modelAnswerEn, audioSettings)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#17523F]"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Dengar Contoh
              </button>
            </div>
            <p className="mt-3 whitespace-pre-line font-serif text-[16px] leading-relaxed text-[#17211D]">
              {prompt.modelAnswerEn}
            </p>
          </div>
        )}
      </div>

      {/* Right: Real-Time Analyzer & Checklist */}
      <aside className="space-y-4">
        <div className="rounded-xl border border-[#DFD9CB] bg-white p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#17211D]">
            <Sparkles className="h-4 w-4 text-[#C8641E]" />
            Analisis Tulisan Real-Time
          </h3>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-[#F7F5EF] p-2.5">
              <div className="text-[11px] text-[#697871]">Kata</div>
              <div className="font-mono text-lg font-bold tabular-nums text-[#17211D]">
                {analysis.wordCount}
              </div>
            </div>
            <div className="rounded-lg bg-[#F7F5EF] p-2.5">
              <div className="text-[11px] text-[#697871]">Kalimat</div>
              <div className="font-mono text-lg font-bold tabular-nums text-[#17211D]">
                {analysis.sentenceCount}
              </div>
            </div>
            <div className="rounded-lg bg-[#F7F5EF] p-2.5">
              <div className="text-[11px] text-[#697871]">Variasi Kata</div>
              <div className="font-mono text-lg font-bold tabular-nums text-[#17211D]">
                {analysis.uniqueWordRatio}%
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-[#EFECE3] p-3 text-xs text-[#17211D]">
            <span className="font-semibold text-[#0F3D2E]">Indikasi Level: </span>
            {analysis.estimatedBandHint}
          </div>

          {/* Detected Connectors */}
          <div className="mt-4">
            <div className="text-xs font-semibold text-[#4B5A53]">
              Penanda Wacana Terdeteksi ({analysis.detectedConnectors.length}):
            </div>
            {analysis.detectedConnectors.length > 0 ? (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {analysis.detectedConnectors.map((c) => (
                  <span
                    key={c}
                    className="rounded bg-[#E4F2EC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#144B37]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-xs text-[#697871]">
                Belum terdeteksi kata hubung (because, however, although, therefore, dll.).
              </p>
            )}
          </div>

          {/* Indonesian Interference Detector */}
          <div className="mt-4 border-t border-[#ECE7DC] pt-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#17211D]">
              <AlertTriangle className="h-3.5 w-3.5 text-[#C8641E]" />
              Detektor Jebakan Bahasa Indonesia
            </div>

            {analysis.issues.length === 0 ? (
              <p className="mt-1.5 text-xs text-[#1C6B4E]">
                {analysis.wordCount > 0
                  ? 'Bersih! Tidak terdeteksi kesalahan klasik terjemahan Indonesia (seperti "I am agree", "discuss about", "more better").'
                  : 'Mulai mengetik untuk pemeriksaan otomatis.'}
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {analysis.issues.map((iss, idx) => (
                  <li
                    key={`${iss.matched}-${idx}`}
                    className="rounded-lg border border-[#B53227] bg-[#FAE8E6] p-2.5 text-xs"
                  >
                    <div className="font-mono font-semibold text-[#8F241B]">
                      “{iss.matched}” → {iss.suggestion}
                    </div>
                    <div className="mt-1 text-[#5E211C]">{iss.reasonId}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Unit Writing Rubric Checklist */}
        <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0F3D2E]">
            Daftar Cek Rubrik Unit Ini
          </h3>
          <ul className="mt-2.5 space-y-2 text-xs text-[#32423B]">
            {prompt.checklistId.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8641E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
};
