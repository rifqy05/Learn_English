import React from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import type { AudioSettings, CefrLevelId, ReadingPassage, VocabItem } from '../types/curriculum';
import { speakText, stopSpeaking } from '../utils/speech';
import { WordLookupPopover } from './WordLookupPopover';
import { QuizEngine } from './QuizEngine';

interface InteractiveReaderProps {
  passage: ReadingPassage;
  level: CefrLevelId;
  unitId: string;
  audioSettings: AudioSettings;
  savedVocabIds: Set<string>;
  isCompleted: boolean;
  onAddToSrs: (item: VocabItem) => void;
  onCompleteReading: () => void;
  onRecordMistakes?: (wrong: ReadingPassage['comprehension'], sourceLabel: string) => void;
}

export const InteractiveReader: React.FC<InteractiveReaderProps> = ({
  passage,
  level,
  unitId,
  audioSettings,
  savedVocabIds,
  isCompleted,
  onAddToSrs,
  onCompleteReading,
  onRecordMistakes,
}) => {
  const hasReadHints = passage.sentences.some((s) => Boolean(s.readHint));
  const [showTranslation, setShowTranslation] = React.useState(false);
  const [showReadHints, setShowReadHints] = React.useState(true);
  const [activeSentenceIdx, setActiveSentenceIdx] = React.useState<number | null>(null);
  const [isPlayingAll, setIsPlayingAll] = React.useState(false);
  const [selectedWord, setSelectedWord] = React.useState<string | null>(null);
  const playingRef = React.useRef(false);

  React.useEffect(() => {
    return () => {
      playingRef.current = false;
      stopSpeaking();
    };
  }, [passage.id]);

  const playFromIndex = (startIdx: number) => {
    if (startIdx >= passage.sentences.length) {
      playingRef.current = false;
      setIsPlayingAll(false);
      setActiveSentenceIdx(null);
      return;
    }
    playingRef.current = true;
    setIsPlayingAll(true);
    setActiveSentenceIdx(startIdx);

    speakText(passage.sentences[startIdx].en, audioSettings, {
      onEnd: () => {
        if (playingRef.current) {
          playFromIndex(startIdx + 1);
        }
      },
      onError: () => {
        playingRef.current = false;
        setIsPlayingAll(false);
        setActiveSentenceIdx(null);
      },
    });
  };

  const handleStop = () => {
    playingRef.current = false;
    setIsPlayingAll(false);
    setActiveSentenceIdx(null);
    stopSpeaking();
  };

  const playSingleSentence = (idx: number, slow = false) => {
    playingRef.current = false;
    setIsPlayingAll(false);
    setActiveSentenceIdx(idx);
    speakText(
      passage.sentences[idx].en,
      slow ? { ...audioSettings, rate: 0.68 } : audioSettings,
      {
        onEnd: () => setActiveSentenceIdx(null),
        onError: () => setActiveSentenceIdx(null),
      }
    );
  };

  const renderClickableText = (text: string) => {
    const tokens = text.split(/(\s+)/);
    return tokens.map((tok, i) => {
      if (/^\s+$/.test(tok)) return <React.Fragment key={i}>{tok}</React.Fragment>;
      const clean = tok.toLowerCase().replace(/[^a-z'-]/g, '');
      const hasGlossary = Boolean(clean && passage.glossary[clean]);
      return (
        <span
          key={i}
          role="button"
          tabIndex={0}
          onClick={() => clean && setSelectedWord(clean)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && clean) {
              e.preventDefault();
              setSelectedWord(clean);
            }
          }}
          className={`clickable-word ${hasGlossary ? 'clickable-word-known' : ''}`}
          title="Klik untuk melihat arti, IPA & dengar audio"
        >
          {tok}
        </span>
      );
    });
  };

  const isSelectedSaved = selectedWord
    ? savedVocabIds.has(`custom-${selectedWord}`) ||
      Array.from(savedVocabIds).some((id) => id.endsWith(selectedWord))
    : false;

  return (
    <div className="space-y-6">
      {/* Reader Frame & Control Bar */}
      <div className="rounded-xl border border-[#DFD9CB] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ECE7DC] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#697871]">
              <span className="rounded bg-[#EFECE3] px-2 py-0.5 text-[#17211D]">
                {passage.genre}
              </span>
              <span>· ±{passage.estimatedMinutes} menit baca &amp; simak</span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded bg-[#E4F2EC] px-2 py-0.5 font-semibold text-[#1C6B4E]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Tuntas
                </span>
              )}
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#17211D]">
              {passage.title}
            </h2>
            <p className="mt-1 text-sm text-[#4B5A53]">{passage.contextId}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isPlayingAll ? (
              <button
                type="button"
                onClick={() => playFromIndex(0)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
              >
                <Play className="h-3.5 w-3.5" />
                Putar Semua Audio
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStop}
                className="inline-flex items-center gap-2 rounded-lg bg-[#B53227] px-4 py-2 text-xs font-semibold text-white hover:bg-[#96261D]"
              >
                <Square className="h-3.5 w-3.5" />
                Hentikan Audio
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-3.5 py-2 text-xs font-semibold text-[#17211D] hover:border-[#0F3D2E]"
            >
              {showTranslation ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> Sembunyikan Terjemahan
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" /> Tampilkan Terjemahan ID
                </>
              )}
            </button>

            {hasReadHints && (
              <button
                type="button"
                onClick={() => setShowReadHints((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD9CB] bg-[#FAEDE2] px-3.5 py-2 text-xs font-semibold text-[#8F3F0C] hover:border-[#C8641E]"
              >
                {showReadHints ? 'Sembunyikan Cara Baca' : 'Tampilkan Cara Baca'}
              </button>
            )}
          </div>
        </div>

        {/* Instruction Strip */}
        <div className="mt-4 rounded-lg bg-[#F7F5EF] px-3.5 py-2.5 text-xs text-[#4B5A53]">
          <strong className="text-[#0F3D2E]">Kamus Kilat Interaktif:</strong> Klik{' '}
          <strong className="text-[#17211D]">kata bahasa Inggris mana saja</strong> di bawah untuk melihat definisi, IPA, memutar pelafalan, atau menyimpannya langsung ke dek SRS Anda. Kata bergaris titik memiliki catatan glosarium khusus.
        </div>

        {/* Reading Column + Optional Lookup Drawer */}
        <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="space-y-3">
            {passage.sentences.map((sent, idx) => {
              const isCurrent = activeSentenceIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-lg border p-3.5 transition-colors ${
                    isCurrent
                      ? 'border-[#C8641E] bg-[#FAEDE2]/55'
                      : 'border-transparent bg-[#FAF9F5] hover:border-[#DFD9CB]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex shrink-0 flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => playSingleSentence(idx, false)}
                        aria-label={`Putar kalimat ${idx + 1}`}
                        title="Putar normal"
                        className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                          isCurrent
                            ? 'bg-[#C8641E] text-white'
                            : 'bg-[#E9E4D8] text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white'
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => playSingleSentence(idx, true)}
                        aria-label={`Putar pelan kalimat ${idx + 1}`}
                        title="Putar pelan (0.7x)"
                        className="rounded bg-[#EFECE3] px-1 py-0.5 font-mono text-[10px] font-bold text-[#8F3F0C] hover:bg-[#FAEDE2]"
                      >
                        0.7x
                      </button>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="reading-prose text-[17px] leading-[1.78]">
                        {sent.speaker && (
                          <span className="mr-2 font-sans text-xs font-bold text-[#0F3D2E]">
                            {sent.speaker}:
                          </span>
                        )}
                        {renderClickableText(sent.en)}
                      </p>
                      {showReadHints && sent.readHint && (
                        <p className="mt-1 font-mono text-xs text-[#8F3F0C]">
                          Baca: {sent.readHint}
                        </p>
                      )}
                      {showTranslation && (
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5A53]">
                          {sent.id}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Margin: Interactive Word Lookup OR Unit Glossary */}
          <aside className="space-y-4">
            {selectedWord ? (
              <WordLookupPopover
                word={selectedWord}
                unitGlossary={passage.glossary}
                level={level}
                unitId={unitId}
                audioSettings={audioSettings}
                isSavedInSrs={isSelectedSaved}
                onAddToSrs={onAddToSrs}
                onClose={() => setSelectedWord(null)}
              />
            ) : (
              <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0F3D2E]">
                  Glosarium Bacaan ({Object.keys(passage.glossary).length} istilah)
                </h3>
                <p className="mt-1 text-xs text-[#697871]">
                  Klik kata mana pun di teks atau di daftar bawah untuk kamus &amp; audio.
                </p>
                <ul className="mt-3 space-y-2.5">
                  {Object.entries(passage.glossary).map(([term, info]) => (
                    <li
                      key={term}
                      className="rounded-lg border border-[#E6E0D3] bg-white p-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedWord(term)}
                          className="font-serif text-sm font-semibold text-[#17211D] hover:text-[#C8641E]"
                        >
                          {term}
                        </button>
                        <button
                          type="button"
                          onClick={() => speakText(term, audioSettings)}
                          aria-label={`Dengar kata ${term}`}
                          className="rounded p-1 text-[#0F3D2E] hover:bg-[#EFECE3]"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {info.ipa && (
                        <div className="font-mono text-[11px] text-[#C8641E]">
                          {info.ipa} · {info.pos}
                        </div>
                      )}
                      <div className="mt-0.5 text-xs text-[#4B5A53]">{info.id}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>

      {/* Reading Comprehension Questions */}
      <div className="rounded-xl border border-[#DFD9CB] bg-white p-6">
        <QuizEngine
          questions={passage.comprehension}
          audioSettings={audioSettings}
          title="Uji Pemahaman Bacaan (Reading Comprehension)"
          submitLabel="Periksa Pemahaman Bacaan"
          onComplete={(res) => {
            onCompleteReading();
            if (res.wrongQuestions.length > 0) {
              onRecordMistakes?.(res.wrongQuestions, `Bacaan: ${passage.title}`);
            }
          }}
        />
      </div>
    </div>
  );
};
