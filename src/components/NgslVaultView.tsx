import React from 'react';
import {
  BookmarkPlus,
  Check,
  CheckCircle2,
  Database,
  FileSearch,
  Gauge,
  PlusCircle,
  Search,
  Volume2,
} from 'lucide-react';
import type { AudioSettings, VocabItem } from '../types/curriculum';
import {
  getCorpusEntries,
  profileEnglishText,
  type CorpusBand,
  type CorpusWordEntry,
} from '../utils/ngslProfiler';
import { speakText } from '../utils/speech';
import { getInstantIndonesianMeaning } from '../utils/translateId';
import { WordLookupPopover } from './WordLookupPopover';

interface NgslVaultViewProps {
  audioSettings: AudioSettings;
  savedVocabIds: Set<string>;
  knownNgslWords: string[];
  onToggleKnownNgsl: (headword: string) => void;
  onAddToSrs: (item: VocabItem) => void;
  onBulkAddToSrs: (items: VocabItem[]) => void;
}

const BAND_META: Record<
  CorpusBand,
  { label: string; desc: string; color: string; bg: string }
> = {
  'NGSL-1': {
    label: 'NGSL Band 1 (#1–1000)',
    desc: '1.000 kata paling sering — mencakup ~75% percakapan & teks harian (A1)',
    color: '#2D7A4D',
    bg: '#E6F4EC',
  },
  'NGSL-2': {
    label: 'NGSL Band 2 (#1001–2000)',
    desc: '1.000 kata inti lanjutan — menaikkan cakupan ke ~86% (A2)',
    color: '#5C7C29',
    bg: '#EEF4E3',
  },
  'NGSL-3': {
    label: 'NGSL Band 3 (#2001–2801)',
    desc: '801 kata penutup NGSL — mencapai ~92% teks umum & berita (B1)',
    color: '#B87414',
    bg: '#FBF2E1',
  },
  NAWL: {
    label: 'NAWL Academic (963 kata)',
    desc: 'Kosakata akademik IELTS, TOEFL, jurnal ilmiah & bisnis (B2–C1)',
    color: '#7A2E52',
    bg: '#F6E8EF',
  },
};

const SAMPLE_TEXTS = [
  {
    label: 'Artikel Berita (B1)',
    text: 'Every morning, thousands of commuters rely on electric trains to reach the city center quickly and affordably. City planners argue that expanding reliable public transport reduces pollution while helping local businesses grow steadily over the next decade.',
  },
  {
    label: 'Artikel IELTS Akademik (B2–C1)',
    text: 'Empirical research in cognitive psychology demonstrates that spaced retrieval significantly mitigates memory decay compared to passive rereading. Although learners initially perceive active recall as more strenuous, longitudinal assessments corroborate its superior durability across complex academic domains.',
  },
  {
    label: 'Dokumentasi Teknologi (B2)',
    text: 'Before deploying a database migration to production, engineers should verify rollback scripts, benchmark query latency under realistic loads, and monitor error thresholds continuously to prevent unexpected service outages.',
  },
];

function corpusEntryToVocab(entry: CorpusWordEntry): VocabItem {
  return {
    id: `ngsl-${entry.headword}`,
    word: entry.headword,
    ipa: `/${entry.headword}/`,
    pos: entry.band === 'NAWL' ? 'academic' : 'core word',
    meaningId: `Kata inti ${entry.band} (peringkat #${entry.rank}). Klik audio & cek kamus untuk nuansa pemakaian.`,
    exampleEn:
      entry.forms.length > 0
        ? `Key word forms: ${entry.headword}, ${entry.forms.slice(0, 4).join(', ')}.`
        : `High-frequency ${entry.band} headword: "${entry.headword}".`,
    exampleId: `Termasuk korpus open-source ${entry.band} (Browne, Culligan & Phillips).`,
    level:
      entry.band === 'NGSL-1'
        ? 'A1'
        : entry.band === 'NGSL-2'
        ? 'A2'
        : entry.band === 'NGSL-3'
        ? 'B1'
        : 'B2',
    unitId: 'ngsl-vault',
    ngslBand: `${entry.band} #${entry.rank}`,
  };
}

export const NgslVaultView: React.FC<NgslVaultViewProps> = ({
  audioSettings,
  savedVocabIds,
  knownNgslWords,
  onToggleKnownNgsl,
  onAddToSrs,
  onBulkAddToSrs,
}) => {
  const [subTab, setSubTab] = React.useState<'vault' | 'profiler' | 'estimator'>('vault');
  const [selectedBand, setSelectedBand] = React.useState<CorpusBand>('NGSL-1');
  const [query, setQuery] = React.useState('');
  const [page, setPage] = React.useState(0);
  const [hideKnown, setHideKnown] = React.useState(false);
  const [inspectWord, setInspectWord] = React.useState<string | null>(null);

  // Profiler state
  const [profilerInput, setProfilerInput] = React.useState(SAMPLE_TEXTS[1].text);

  // Quick Vocabulary Size Estimator state (24 stratified sample words)
  const [estimatorChecked, setEstimatorChecked] = React.useState<string[]>([]);

  const allEntries = React.useMemo(() => getCorpusEntries(), []);
  const knownSet = React.useMemo(() => new Set(knownNgslWords), [knownNgslWords]);

  const filteredEntries = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((e) => {
      if (e.band !== selectedBand) return false;
      if (hideKnown && knownSet.has(e.headword)) return false;
      if (!q) return true;
      return (
        e.headword.includes(q) ||
        e.forms.some((f) => f.includes(q)) ||
        String(e.rank) === q
      );
    });
  }, [allEntries, selectedBand, query, hideKnown, knownSet]);

  React.useEffect(() => {
    setPage(0);
  }, [selectedBand, query, hideKnown]);

  const PAGE_SIZE = 48;
  const pageCount = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const visiblePageItems = filteredEntries.slice(
    page * PAGE_SIZE,
    (page + 1) * PAGE_SIZE
  );

  const ngslOnlyCount = allEntries.filter((e) => e.band !== 'NAWL').length;
  const knownNgslCount = allEntries.filter(
    (e) => e.band !== 'NAWL' && knownSet.has(e.headword)
  ).length;
  const knownNawlCount = allEntries.filter(
    (e) => e.band === 'NAWL' && knownSet.has(e.headword)
  ).length;

  const handleEnrollNextBatch = () => {
    const candidates = allEntries
      .filter(
        (e) =>
          e.band === selectedBand &&
          !knownSet.has(e.headword) &&
          !savedVocabIds.has(`ngsl-${e.headword}`)
      )
      .slice(0, 15)
      .map(corpusEntryToVocab);
    if (candidates.length > 0) {
      onBulkAddToSrs(candidates);
    }
  };

  const profileResult = React.useMemo(
    () => profileEnglishText(profilerInput),
    [profilerInput]
  );

  // Stratified 24-word sample for quick vocabulary size estimation
  const estimatorSample = React.useMemo(() => {
    const pick = (band: CorpusBand, step: number, count: number) => {
      const subset = allEntries.filter((e) => e.band === band);
      const out: CorpusWordEntry[] = [];
      for (let i = 0; i < count; i++) {
        const idx = Math.min(subset.length - 1, Math.floor((i + 0.5) * step));
        if (subset[idx]) out.push(subset[idx]);
      }
      return out;
    };
    return [
      ...pick('NGSL-1', 150, 6),
      ...pick('NGSL-2', 155, 6),
      ...pick('NGSL-3', 125, 6),
      ...pick('NAWL', 150, 6),
    ];
  }, [allEntries]);

  const estimatedCoverage = React.useMemo(() => {
    const scoreBand = (band: CorpusBand) => {
      const items = estimatorSample.filter((s) => s.band === band);
      const hits = items.filter((s) => estimatorChecked.includes(s.headword)).length;
      return items.length === 0 ? 0 : hits / items.length;
    };
    const b1 = scoreBand('NGSL-1');
    const b2 = scoreBand('NGSL-2');
    const b3 = scoreBand('NGSL-3');
    const nawl = scoreBand('NAWL');
    const estWords = Math.round(b1 * 1000 + b2 * 1000 + b3 * 801 + nawl * 963);
    const estTextCov = Math.min(
      96,
      Math.round(b1 * 75 + b2 * 11 + b3 * 6 + nawl * 4)
    );
    let recommendation = 'Mulai fokus di NGSL Band 1 (#1–1000) & Level Pre-A1/A1.';
    if (estWords >= 3000) {
      recommendation = 'Kosakata inti & akademik Anda sangat kuat (B2–C1)! Fokus kolokasi, idiom, dan bacaan autentik.';
    } else if (estWords >= 2100) {
      recommendation = 'Pondasi NGSL Anda sudah mantap (B1–B2)! Tuntaskan NGSL Band 3 dan mulai serap NAWL Academic.';
    } else if (estWords >= 1200) {
      recommendation = 'Fondasi A2 bagus! Fokus menuntaskan NGSL Band 2 (#1001–2000) sambil membaca artikel B1.';
    }
    return { estWords, estTextCov, recommendation };
  }, [estimatorSample, estimatorChecked]);

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
            Brankas Korpus NGSL 2.801 + NAWL 963
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-[#4B5A53]">
            Database lengkap <strong>3.764 kata inti paling penting bahasa Inggris</strong> hasil riset Korpus Cambridge (lisensi open-source CC BY-SA 4.0 — Browne, Culligan &amp; Phillips). Menguasai 2.801 kata NGSL saja sudah membuka <strong>±92% teks umum &amp; percakapan</strong>, ditambah 963 kata NAWL untuk IELTS/TOEFL &amp; dunia akademik!
          </p>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-xs tabular-nums">
          <div className="rounded-lg border border-[#DFD9CB] bg-white px-3.5 py-2">
            <span className="text-[#697871]">NGSL Hafal: </span>
            <strong className="text-[#1C6B4E]">
              {knownNgslCount}/{ngslOnlyCount}
            </strong>
          </div>
          <div className="rounded-lg border border-[#DFD9CB] bg-white px-3.5 py-2">
            <span className="text-[#697871]">NAWL Hafal: </span>
            <strong className="text-[#7A2E52]">{knownNawlCount}/963</strong>
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Alat Korpus NGSL"
        className="flex flex-wrap gap-1.5 rounded-xl border border-[#DFD9CB] bg-white p-2"
      >
        {[
          { id: 'vault', label: '1. Jelajah 3.764 Kata NGSL & NAWL', icon: Database },
          { id: 'profiler', label: '2. Penganalisis Cakupan Teks (Text Profiler)', icon: FileSearch },
          { id: 'estimator', label: '3. Cek Cepat Estimasi Kosakata (2 Menit)', icon: Gauge },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(t.id as 'vault' | 'profiler' | 'estimator')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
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

      {/* SUBTAB 1: FULL 3,764 WORD VAULT */}
      {subTab === 'vault' && (
        <div className="space-y-4">
          {/* Band Selector */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(BAND_META) as CorpusBand[]).map((bKey) => {
              const meta = BAND_META[bKey];
              const isSel = selectedBand === bKey;
              const bandTotal = allEntries.filter((e) => e.band === bKey).length;
              const bandKnown = allEntries.filter(
                (e) => e.band === bKey && knownSet.has(e.headword)
              ).length;
              return (
                <button
                  key={bKey}
                  type="button"
                  onClick={() => setSelectedBand(bKey)}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    isSel
                      ? 'border-[#0F3D2E] bg-white'
                      : 'border-[#DFD9CB] bg-[#FAF9F5] hover:border-[#0F3D2E]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded px-2 py-0.5 font-mono text-[11px] font-bold text-white"
                      style={{ backgroundColor: meta.color }}
                    >
                      {bKey}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#4B5A53]">
                      {bandKnown}/{bandTotal}
                    </span>
                  </div>
                  <div className="mt-2 text-xs font-semibold text-[#17211D]">
                    {meta.label}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#697871]">
                    {meta.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Search, Filter & Batch SRS Enroll Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-4">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <div className="relative min-w-56 flex-1 max-w-sm">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#697871]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari kata, bentuk turunan, atau peringkat..."
                  className="w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] py-2 pr-3 pl-9 text-xs text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
                />
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#4B5A53]">
                <input
                  type="checkbox"
                  checked={hideKnown}
                  onChange={(e) => setHideKnown(e.target.checked)}
                  className="h-4 w-4 accent-[#0F3D2E]"
                />
                Sembunyikan yang sudah hafal
              </label>
            </div>

            <button
              type="button"
              onClick={handleEnrollNextBatch}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C8641E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#AE5415]"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Muat 15 Kata Berikutnya ke Dek SRS
            </button>
          </div>

          {/* Optional Live Dictionary Drawer when user clicks a word */}
          {inspectWord && (
            <WordLookupPopover
              word={inspectWord}
              level="B1"
              unitId="ngsl-vault"
              audioSettings={audioSettings}
              isSavedInSrs={savedVocabIds.has(`ngsl-${inspectWord}`) || savedVocabIds.has(`custom-${inspectWord}`)}
              onAddToSrs={onAddToSrs}
              onClose={() => setInspectWord(null)}
            />
          )}

          {/* Word Grid */}
          <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visiblePageItems.map((entry) => {
              const isKnown = knownSet.has(entry.headword);
              const inSrs = savedVocabIds.has(`ngsl-${entry.headword}`);
              const instantId = getInstantIndonesianMeaning(entry.headword);
              return (
                <div
                  key={`${entry.band}-${entry.headword}`}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 transition-colors ${
                    isKnown
                      ? 'border-[#B9DBC9] bg-[#F2FAF6]'
                      : 'border-[#DFD9CB] bg-white hover:border-[#0F3D2E]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] text-[#697871]">
                          #{entry.rank} · {entry.cefrHint}
                        </span>
                        <button
                          type="button"
                          onClick={() => setInspectWord(entry.headword)}
                          className="block font-serif text-lg font-bold text-[#17211D] hover:text-[#C8641E]"
                          title="Klik untuk terjemahan Indonesia & kamus live"
                        >
                          {entry.headword}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => speakText(entry.headword, audioSettings)}
                        aria-label={`Dengar ${entry.headword}`}
                        className="rounded-md bg-[#EFECE3] p-1.5 text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {instantId ? (
                      <div className="mt-1 truncate text-xs font-medium text-[#0F3D2E]">
                        {instantId}
                      </div>
                    ) : entry.forms.length > 0 ? (
                      <div className="mt-1 truncate font-mono text-[10px] text-[#697871]">
                        {entry.forms.slice(0, 4).join(', ')}
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-[#EFECE3] pt-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleKnownNgsl(entry.headword)}
                      className={`inline-flex flex-1 items-center justify-center gap-1 rounded-md py-1 text-[11px] font-semibold transition-colors ${
                        isKnown
                          ? 'bg-[#1C6B4E] text-white'
                          : 'bg-[#F7F5EF] text-[#4B5A53] hover:bg-[#E4F2EC] hover:text-[#1C6B4E]'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {isKnown ? 'Hafal' : 'Tandai Hafal'}
                    </button>

                    <button
                      type="button"
                      disabled={inSrs}
                      onClick={() => onAddToSrs(corpusEntryToVocab(entry))}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                        inSrs
                          ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                          : 'bg-[#FAEDE2] text-[#8F3F0C] hover:bg-[#F3D9C2]'
                      }`}
                      title="Tambahkan ke dek SRS"
                    >
                      {inSrs ? <Check className="h-3 w-3" /> : <BookmarkPlus className="h-3 w-3" />}
                      SRS
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white px-4 py-3 text-xs">
            <span className="font-mono tabular-nums text-[#4B5A53]">
              Menampilkan {filteredEntries.length === 0 ? 0 : page * PAGE_SIZE + 1}–
              {Math.min((page + 1) * PAGE_SIZE, filteredEntries.length)} dari{' '}
              {filteredEntries.length} kata
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                className="rounded-md border border-[#DFD9CB] bg-[#FAF9F5] px-3 py-1.5 font-semibold text-[#17211D] disabled:opacity-40"
              >
                Sebelumnya
              </button>
              <span className="font-mono tabular-nums">
                Hal {page + 1} / {pageCount}
              </span>
              <button
                type="button"
                disabled={page + 1 >= pageCount}
                onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                className="rounded-md border border-[#DFD9CB] bg-[#FAF9F5] px-3 py-1.5 font-semibold text-[#17211D] disabled:opacity-40"
              >
                Berikutnya
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: LIVE NGSL/NAWL TEXT COVERAGE PROFILER */}
      {subTab === 'profiler' && (
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-4">
            <div className="rounded-xl border border-[#DFD9CB] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-semibold text-[#17211D]">
                  Tempel Teks Bahasa Inggris Apa Saja
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLE_TEXTS.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setProfilerInput(s.text)}
                      className="rounded-md border border-[#DFD9CB] bg-[#FAF9F5] px-2.5 py-1 text-[11px] font-semibold text-[#0F3D2E] hover:border-[#0F3D2E]"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={6}
                value={profilerInput}
                onChange={(e) => setProfilerInput(e.target.value)}
                placeholder="Tempel artikel berita, email kerja, transkrip YouTube, atau lirik lagu berbahasa Inggris di sini..."
                className="mt-3 w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] p-3.5 font-serif text-sm leading-relaxed text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
              />
            </div>

            {/* Color-Coded Annotated Output */}
            <div className="rounded-xl border border-[#DFD9CB] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE7DC] pb-3">
                <h3 className="text-sm font-semibold text-[#17211D]">
                  Hasil Pemetaan Kata (Klik kata mana pun untuk kamus &amp; SRS)
                </h3>
                <div className="flex flex-wrap gap-2 text-[10px] font-semibold">
                  <span className="rounded bg-[#E6F4EC] px-2 py-0.5 text-[#1C6B4E]">NGSL 1–2</span>
                  <span className="rounded bg-[#FBF2E1] px-2 py-0.5 text-[#8F580A]">NGSL 3</span>
                  <span className="rounded bg-[#F6E8EF] px-2 py-0.5 text-[#7A2E52]">NAWL Akademik</span>
                  <span className="rounded bg-[#FAE8E6] px-2 py-0.5 text-[#8F241B]">Di Luar Daftar (C1–C2)</span>
                </div>
              </div>

              <div className="mt-4 font-serif text-base leading-[1.95] text-[#17211D]">
                {profileResult.tokens.map((tok, i) => {
                  if (tok.band === 'PUNCT') {
                    return <React.Fragment key={i}>{tok.raw}</React.Fragment>;
                  }
                  const cls =
                    tok.band === 'NAWL'
                      ? 'bg-[#F6E8EF] text-[#7A2E52] font-medium'
                      : tok.band === 'OFF-LIST'
                      ? 'bg-[#FAE8E6] text-[#8F241B] font-semibold underline decoration-dotted'
                      : tok.band === 'NGSL-3'
                      ? 'bg-[#FBF2E1] text-[#7D4B06]'
                      : 'hover:bg-[#E6F4EC]';
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setInspectWord(tok.headword || tok.clean)}
                      className={`rounded px-0.5 transition-colors ${cls}`}
                      title={`Band: ${tok.band}${tok.headword ? ` (kata dasar: ${tok.headword})` : ''}`}
                    >
                      {tok.raw}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel: Metrics & Extracted Rare/Academic Words */}
          <aside className="space-y-4">
            <div className="rounded-xl border border-[#DFD9CB] bg-white p-5">
              <h3 className="font-serif text-lg font-semibold text-[#17211D]">
                Statistik Cakupan Korpus
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-lg bg-[#E4F2EC] p-3">
                  <div className="text-[11px] text-[#144B37]">Cakupan NGSL</div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#0F3D2E]">
                    {profileResult.ngslPercent}%
                  </div>
                </div>
                <div className="rounded-lg bg-[#F6E8EF] p-3">
                  <div className="text-[11px] text-[#7A2E52]">NGSL + NAWL</div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#7A2E52]">
                    {profileResult.ngslPlusNawlPercent}%
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-xs">
                {(
                  [
                    ['NGSL Band 1 (Top 1.000)', profileResult.counts['NGSL-1'], '#2D7A4D'],
                    ['NGSL Band 2 (1.001–2.000)', profileResult.counts['NGSL-2'], '#5C7C29'],
                    ['NGSL Band 3 (2.001–2.801)', profileResult.counts['NGSL-3'], '#B87414'],
                    ['NAWL (Akademik)', profileResult.counts.NAWL, '#7A2E52'],
                    ['Di Luar Daftar / Spesialis', profileResult.counts['OFF-LIST'], '#B53227'],
                  ] as const
                ).map(([label, count, color]) => {
                  const pct =
                    profileResult.totalWords === 0
                      ? 0
                      : Math.round((count / profileResult.totalWords) * 100);
                  return (
                    <div key={label}>
                      <div className="flex justify-between">
                        <span className="text-[#4B5A53]">{label}</span>
                        <span className="font-mono font-semibold tabular-nums text-[#17211D]">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#EFECE3]">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {inspectWord && (
              <WordLookupPopover
                word={inspectWord}
                level="B2"
                unitId="ngsl-profiler"
                audioSettings={audioSettings}
                isSavedInSrs={savedVocabIds.has(`custom-${inspectWord}`) || savedVocabIds.has(`ngsl-${inspectWord}`)}
                onAddToSrs={onAddToSrs}
                onClose={() => setInspectWord(null)}
              />
            )}

            {profileResult.offListUnique.length > 0 && (
              <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4">
                <div className="text-xs font-semibold text-[#8F241B]">
                  Kata Langka / C1–C2 untuk Dipelajari ({profileResult.offListUnique.length}):
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {profileResult.offListUnique.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setInspectWord(w)}
                      className="rounded-md border border-[#E5BFB9] bg-white px-2.5 py-1 font-mono text-xs text-[#8F241B] hover:bg-[#FAE8E6]"
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* SUBTAB 3: 2-MINUTE VOCABULARY SIZE ESTIMATOR */}
      {subTab === 'estimator' && (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ECE7DC] pb-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
                Cek Cepat Ukuran Kosakata Inti (24 Sampel Berjenjang)
              </h2>
              <p className="mt-1 text-sm text-[#4B5A53]">
                Centang HANYA kata-kata yang Anda benar-benar tahu artinya tanpa kamus. Estimasi jumlah kata inti &amp; persentase cakupan bacaan langsung dihitung otomatis.
              </p>
            </div>
            <div className="rounded-xl bg-[#0F3D2E] px-5 py-3 text-right text-white">
              <div className="text-[11px] text-[#A9C5B9]">Estimasi Kosakata Inti</div>
              <div className="font-mono text-2xl font-bold tabular-nums">
                ~{estimatedCoverage.estWords.toLocaleString('id-ID')} kata
              </div>
              <div className="font-mono text-[11px] text-[#F4B47B]">
                ≈ {estimatedCoverage.estTextCov}% cakupan teks harian
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {estimatorSample.map((entry) => {
              const checked = estimatorChecked.includes(entry.headword);
              return (
                <button
                  key={entry.headword}
                  type="button"
                  onClick={() =>
                    setEstimatorChecked((prev) =>
                      prev.includes(entry.headword)
                        ? prev.filter((x) => x !== entry.headword)
                        : [...prev, entry.headword]
                    )
                  }
                  className={`flex items-center justify-between rounded-lg border px-3.5 py-3 text-left transition-colors ${
                    checked
                      ? 'border-[#1C6B4E] bg-[#E4F2EC] text-[#144B37]'
                      : 'border-[#DFD9CB] bg-[#FAF9F5] text-[#17211D] hover:border-[#0F3D2E]'
                  }`}
                >
                  <div>
                    <div className="font-serif text-base font-semibold">
                      {entry.headword}
                    </div>
                    <div className="font-mono text-[10px] text-[#697871]">
                      {entry.band}
                    </div>
                  </div>
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      checked ? 'text-[#1C6B4E]' : 'text-[#C8C0AE]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl bg-[#EFECE3] p-4 text-sm text-[#17211D]">
            <strong className="text-[#0F3D2E]">Rekomendasi Strategi: </strong>
            {estimatedCoverage.recommendation}
          </div>
        </section>
      )}
    </div>
  );
};
