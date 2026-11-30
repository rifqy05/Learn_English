import React from 'react';
import { BookmarkPlus, Check, Loader2, Volume2, X } from 'lucide-react';
import { findLocalWordEntry } from '../data';
import type { AudioSettings, CefrLevelId, VocabItem } from '../types/curriculum';
import { speakText } from '../utils/speech';
import {
  fetchIndonesianTranslation,
  getInstantIndonesianMeaning,
} from '../utils/translateId';

interface WordLookupPopoverProps {
  word: string;
  unitGlossary?: Record<string, { ipa?: string; pos: string; id: string; note?: string }>;
  level: CefrLevelId;
  unitId: string;
  audioSettings: AudioSettings;
  isSavedInSrs: boolean;
  onAddToSrs: (item: VocabItem) => void;
  onClose: () => void;
}

interface OnlineDictInfo {
  ipa?: string;
  pos?: string;
  definitionEn?: string;
  exampleEn?: string;
}

export const WordLookupPopover: React.FC<WordLookupPopoverProps> = ({
  word,
  unitGlossary,
  level,
  unitId,
  audioSettings,
  isSavedInSrs,
  onAddToSrs,
  onClose,
}) => {
  const cleanWord = word.toLowerCase().replace(/[^a-z'-]/g, '');
  const glossaryHit = unitGlossary?.[cleanWord];
  const localHit = React.useMemo(() => findLocalWordEntry(cleanWord), [cleanWord]);
  const instantIndo = React.useMemo(
    () => glossaryHit?.id || localHit?.meaningId || getInstantIndonesianMeaning(cleanWord),
    [glossaryHit, localHit, cleanWord]
  );

  const [autoIndo, setAutoIndo] = React.useState<string | null>(instantIndo);
  const [onlineInfo, setOnlineInfo] = React.useState<OnlineDictInfo | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    setOnlineInfo(null);
    setAutoIndo(instantIndo);
    if (!cleanWord || cleanWord.length < 2) return;

    setLoading(true);

    const dictPromise = fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`
    )
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);

    const indoPromise = instantIndo
      ? Promise.resolve(instantIndo)
      : fetchIndonesianTranslation(cleanWord);

    Promise.all([dictPromise, indoPromise])
      .then(([data, indoMeaning]) => {
        if (cancelled) return;
        if (indoMeaning) setAutoIndo(indoMeaning);
        if (Array.isArray(data) && data[0]) {
          const entry = data[0];
          const ipa =
            entry.phonetic ||
            entry.phonetics?.find((p: { text?: string }) => p.text)?.text;
          const firstMeaning = entry.meanings?.[0];
          const firstDef = firstMeaning?.definitions?.[0];
          setOnlineInfo({
            ipa,
            pos: firstMeaning?.partOfSpeech,
            definitionEn: firstDef?.definition,
            exampleEn: firstDef?.example,
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [cleanWord, instantIndo]);

  const displayIpa = glossaryHit?.ipa || localHit?.ipa || onlineInfo?.ipa || '';
  const displayPos = glossaryHit?.pos || localHit?.pos || onlineInfo?.pos || 'word';
  const finalIndonesianMeaning = autoIndo || glossaryHit?.id || localHit?.meaningId || '';

  const handleSave = () => {
    const vocabObj: VocabItem = localHit?.vocabItem || {
      id: `custom-${cleanWord}`,
      word: cleanWord,
      ipa: displayIpa || `/${cleanWord}/`,
      pos: displayPos,
      meaningId:
        finalIndonesianMeaning ||
        (onlineInfo?.definitionEn ? onlineInfo.definitionEn : 'Kata tersimpan dari bacaan'),
      exampleEn:
        localHit?.exampleEn ||
        onlineInfo?.exampleEn ||
        `I learned the word "${cleanWord}" in context.`,
      exampleId: localHit?.exampleId || 'Kata disimpan langsung dari kamus kilat.',
      level,
      unitId,
    };
    onAddToSrs(vocabObj);
  };

  return (
    <div className="animate-panel rounded-xl border border-[#0F3D2E] bg-[#FAF9F5] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-serif text-xl font-bold text-[#17211D]">
              {cleanWord}
            </span>
            {displayIpa && (
              <span className="font-mono text-xs text-[#C8641E]">{displayIpa}</span>
            )}
            <span className="rounded bg-[#E7E2D6] px-1.5 py-0.5 font-mono text-[11px] text-[#4B5A53]">
              {displayPos}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup kamus kilat"
          className="rounded p-1 text-[#697871] hover:bg-[#E7E2D6] hover:text-[#17211D]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-2.5 space-y-2 text-sm">
        {finalIndonesianMeaning ? (
          <div className="rounded-lg bg-[#E4F2EC] px-3 py-2 font-semibold text-[#0F3D2E]">
            Arti Indonesia: {finalIndonesianMeaning}
          </div>
        ) : null}

        {loading && (
          <div className="flex items-center gap-1.5 text-xs text-[#697871]">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Mencari terjemahan Indonesia &amp; kamus...
          </div>
        )}

        {onlineInfo?.definitionEn && (
          <div className="text-xs leading-relaxed text-[#4B5A53]">
            <strong className="text-[#17211D]">English Note: </strong>
            {onlineInfo.definitionEn}
          </div>
        )}

        {!loading && !finalIndonesianMeaning && !onlineInfo && (
          <div className="text-xs text-[#697871]">
            Definisi luring belum tersedia untuk kata ini. Anda tetap bisa mendengarkan pelafalannya atau menyimpannya ke SRS.
          </div>
        )}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => speakText(cleanWord, audioSettings)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#17523F]"
        >
          <Volume2 className="h-3.5 w-3.5" />
          Normal
        </button>

        <button
          type="button"
          onClick={() => speakText(cleanWord, audioSettings, { rateOverride: 0.7 })}
          className="inline-flex items-center gap-1 rounded-lg border border-[#DFD9CB] bg-white px-2.5 py-1.5 text-xs font-medium text-[#17211D]"
        >
          Pelan
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={isSavedInSrs}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            isSavedInSrs
              ? 'bg-[#E4F2EC] text-[#1C6B4E]'
              : 'border border-[#C8641E] bg-[#FAEDE2] text-[#8F3F0C] hover:bg-[#F3D7BE]'
          }`}
        >
          {isSavedInSrs ? (
            <>
              <Check className="h-3.5 w-3.5" /> Di SRS
            </>
          ) : (
            <>
              <BookmarkPlus className="h-3.5 w-3.5" /> + Simpan SRS
            </>
          )}
        </button>
      </div>
    </div>
  );
};
