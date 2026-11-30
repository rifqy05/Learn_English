import React from 'react';
import {
  AlertCircle,
  BookMarked,
  Clock,
  ExternalLink,
  Globe,
  Loader2,
  Search,
  Table,
  Volume2,
} from 'lucide-react';
import {
  IPA_SOUNDS,
  IRODORI_EQUIVALENT_SOURCES,
  IRREGULAR_VERBS,
  TENSES_MATRIX,
} from '../data';
import type { AudioSettings } from '../types/curriculum';
import { speakText } from '../utils/speech';

export type RefTab = 'ipa' | 'tenses' | 'verbs' | 'dictionary' | 'sources';

interface ReferenceLabViewProps {
  audioSettings: AudioSettings;
  initialTab?: RefTab;
}

interface LiveDictResult {
  word: string;
  phonetic?: string;
  meanings: {
    partOfSpeech: string;
    definitions: { definition: string; example?: string }[];
  }[];
  synonyms: string[];
}

export const ReferenceLabView: React.FC<ReferenceLabViewProps> = ({
  audioSettings,
  initialTab = 'sources',
}) => {
  const [tab, setTab] = React.useState<RefTab>(initialTab);

  React.useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);
  const [ipaOnlyTraps, setIpaOnlyTraps] = React.useState(false);
  const [tenseFamily, setTenseFamily] = React.useState<string>('All');
  const [verbQuery, setVerbQuery] = React.useState('');

  // Live Dictionary state
  const [dictQuery, setDictQuery] = React.useState('resilient');
  const [dictResult, setDictResult] = React.useState<LiveDictResult | null>(null);
  const [dictLoading, setDictLoading] = React.useState(false);
  const [dictError, setDictError] = React.useState<string | null>(null);

  const handleDictSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const term = dictQuery.trim().toLowerCase();
    if (!term) return;
    setDictLoading(true);
    setDictError(null);
    setDictResult(null);

    try {
      const [dictRes, synRes] = await Promise.all([
        fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(term)}`),
        fetch(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(term)}&max=8`).catch(
          () => null
        ),
      ]);

      if (!dictRes.ok) {
        throw new Error(`Kata "${term}" tidak ditemukan di Free Dictionary API.`);
      }
      const data = await dictRes.json();
      const first = data[0];
      let synonyms: string[] = [];
      if (synRes && synRes.ok) {
        const synJson = (await synRes.json()) as { word: string }[];
        synonyms = synJson.map((s) => s.word);
      }

      setDictResult({
        word: first.word,
        phonetic:
          first.phonetic ||
          first.phonetics?.find((p: { text?: string }) => p.text)?.text,
        meanings: (first.meanings || []).slice(0, 3),
        synonyms,
      });
    } catch (err) {
      setDictError(
        err instanceof Error
          ? err.message
          : 'Gagal terhubung ke kamus daring. Cek koneksi internet Anda.'
      );
    } finally {
      setDictLoading(false);
    }
  };

  const filteredIpa = ipaOnlyTraps
    ? IPA_SOUNDS.filter((s) => s.trap)
    : IPA_SOUNDS;

  const filteredTenses =
    tenseFamily === 'All'
      ? TENSES_MATRIX
      : TENSES_MATRIX.filter((t) => t.family === tenseFamily);

  const filteredVerbs = IRREGULAR_VERBS.filter((v) => {
    const q = verbQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      v.v1.includes(q) ||
      v.v2.includes(q) ||
      v.v3.includes(q) ||
      v.meaningId.toLowerCase().includes(q)
    );
  });

  const tabs: {
    id: RefTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'sources', label: 'Referensi Setara Irodori', icon: Globe },
    { id: 'ipa', label: 'Peta 44 Bunyi IPA', icon: Volume2 },
    { id: 'tenses', label: 'Matriks 16 Tenses', icon: Clock },
    { id: 'verbs', label: '60 Irregular Verbs', icon: Table },
    { id: 'dictionary', label: 'Kamus & Sinonim Live', icon: BookMarked },
  ];

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
          Laboratorium Referensi, Fonetik &amp; Direktori Sumber
        </h1>
        <p className="mt-1 text-sm text-[#4B5A53]">
          Alat rujukan inti pendamping belajar: peta sumber gratis resmi setara Irodori, papan 44 bunyi IPA ber-audio, matriks lengkap 16 tenses, tabel irregular verbs, dan kamus daring langsung.
        </p>
      </div>

      {/* Tab Strip */}
      <div
        role="tablist"
        aria-label="Alat Referensi"
        className="flex flex-wrap gap-1.5 rounded-xl border border-[#DFD9CB] bg-white p-2"
      >
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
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

      {/* TAB 1: OFFICIAL IRODORI-EQUIVALENT SOURCES */}
      {tab === 'sources' && (
        <section className="space-y-4">
          <div className="rounded-xl border border-[#DFD9CB] bg-[#EFECE3] p-5">
            <h2 className="font-serif text-xl font-semibold text-[#17211D]">
              Apa Padanan Resmi “Irodori (Japan Foundation)” untuk Bahasa Inggris?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#32423B]">
              <strong>Irodori</strong> hebat untuk bahasa Jepang karena ia gratis, berjenjang CEFR (A1–A2), berbasis <em>Can-Do</em>, dan punya PDF + audio MP3 terstruktur. Untuk bahasa Inggris hingga <strong>C2 (100% tuntas)</strong>, tidak cukup satu buku saja—kombinasi <strong>8 sumber resmi &amp; open-source</strong> di bawah inilah yang menjadi tulang punggung kurikulum VerbaPath dan dapat Anda gunakan untuk imersi lanjutan tanpa batas.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {IRODORI_EQUIVALENT_SOURCES.map((src) => (
              <article
                key={src.englishEquivalent}
                className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-[#0F3D2E] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {src.levels}
                    </span>
                    <span className="rounded bg-[#E4F2EC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1C6B4E]">
                      {src.cost}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#17211D]">
                    {src.englishEquivalent}
                  </h3>
                  <div className="mt-0.5 text-xs font-semibold text-[#C8641E]">
                    {src.role}
                  </div>
                  <div className="mt-2 rounded-md bg-[#FAF9F5] px-3 py-2 text-xs text-[#4B5A53]">
                    <strong className="text-[#17211D]">Fungsi di Irodori: </strong>
                    {src.irodoriFeature}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#32423B]">
                    {src.whyBestId}
                  </p>
                </div>

                <a
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D2E] hover:text-[#C8641E]"
                >
                  <span>Kunjungi Sumber Resmi</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: 44 IPA SOUNDS CHART */}
      {tab === 'ipa' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-4">
            <div className="text-sm text-[#4B5A53]">
              Klik kartu bunyi mana pun untuk mendengar contoh katanya ({audioSettings.accent}). Bunyi bertanda <strong className="text-[#C8641E]">Jebakan ID</strong> adalah bunyi yang paling sering keliru diucapkan penutur Indonesia.
            </div>
            <button
              type="button"
              onClick={() => setIpaOnlyTraps((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                ipaOnlyTraps
                  ? 'border-[#C8641E] bg-[#C8641E] text-white'
                  : 'border-[#DFD9CB] bg-[#FAF9F5] text-[#17211D] hover:border-[#C8641E]'
              }`}
            >
              <AlertCircle className="h-3.5 w-3.5" />
              {ipaOnlyTraps ? 'Menampilkan Jebakan ID Saja' : 'Filter Khusus Jebakan ID'}
            </button>
          </div>

          {(['Short Vowels', 'Long Vowels', 'Diphthongs', 'Consonants'] as const).map(
            (cat) => {
              const items = filteredIpa.filter((s) => s.category === cat);
              if (items.length === 0) return null;
              return (
                <div key={cat} className="space-y-2.5">
                  <h2 className="font-serif text-lg font-semibold text-[#17211D]">
                    {cat} ({items.length})
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((sound) => (
                      <button
                        key={sound.symbol + sound.example}
                        type="button"
                        onClick={() => speakText(sound.example, audioSettings)}
                        className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                          sound.trap
                            ? 'border-[#DFB592] bg-[#FFFDF9] hover:border-[#C8641E]'
                            : 'border-[#DFD9CB] bg-white hover:border-[#0F3D2E]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-2xl font-bold text-[#0F3D2E]">
                              /{sound.symbol}/
                            </span>
                            {sound.trap ? (
                              <span className="rounded bg-[#FAEDE2] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#8F3F0C]">
                                Jebakan ID
                              </span>
                            ) : (
                              <Volume2 className="h-3.5 w-3.5 text-[#697871]" />
                            )}
                          </div>
                          <div className="mt-1.5 flex items-baseline gap-2">
                            <span className="font-serif text-base font-semibold text-[#17211D]">
                              {sound.example}
                            </span>
                            <span className="font-mono text-xs text-[#C8641E]">
                              {sound.ipaWord}
                            </span>
                          </div>
                        </div>
                        <p className="mt-2 text-[11px] leading-relaxed text-[#4B5A53]">
                          {sound.tipId}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              );
            }
          )}
        </section>
      )}

      {/* TAB 3: 16 TENSES MATRIX */}
      {tab === 'tenses' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Present', 'Past', 'Future', 'Past Future'].map((fam) => (
              <button
                key={fam}
                type="button"
                onClick={() => setTenseFamily(fam)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  tenseFamily === fam
                    ? 'bg-[#0F3D2E] text-white'
                    : 'border border-[#DFD9CB] bg-white text-[#32423B] hover:border-[#0F3D2E]'
                }`}
              >
                {fam === 'All' ? 'Semua 16 Tenses' : fam}
              </button>
            ))}
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {filteredTenses.map((t) => (
              <article
                key={t.name}
                className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-[#17211D]">
                      {t.name}
                    </h3>
                    <span className="rounded bg-[#EFECE3] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F3D2E]">
                      {t.cefr}
                    </span>
                  </div>
                  <div className="mt-2 rounded-md bg-[#0F3D2E] px-3 py-1.5 font-mono text-xs text-[#FAF8F2]">
                    {t.formula}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4B5A53]">
                    {t.useId}
                  </p>
                </div>

                <div className="mt-3.5 flex items-start justify-between gap-2 rounded-lg bg-[#FAF9F5] p-3">
                  <div>
                    <div className="font-serif text-sm font-medium text-[#17211D]">
                      “{t.exampleEn}”
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#697871]">
                      {t.exampleId}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(t.exampleEn, audioSettings)}
                    aria-label={`Putar contoh ${t.name}`}
                    className="shrink-0 rounded-md bg-[#0F3D2E] p-1.5 text-white hover:bg-[#17523F]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: 60 ESSENTIAL IRREGULAR VERBS */}
      {tab === 'verbs' && (
        <section className="space-y-4 rounded-xl border border-[#DFD9CB] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#17211D]">
                60 Irregular Verbs Paling Vital (V1 · V2 · V3)
              </h2>
              <p className="mt-0.5 text-xs text-[#4B5A53]">
                Klik tombol audio di setiap baris untuk mendengar perubahan V1 → V2 → V3 secara berurutan.
              </p>
            </div>
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#697871]" />
              <input
                type="text"
                value={verbQuery}
                onChange={(e) => setVerbQuery(e.target.value)}
                placeholder="Cari verb (go, write, membeli...)"
                className="w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] py-2 pr-3 pl-9 text-xs text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#DFD9CB]">
            <table className="w-full border-collapse text-left text-xs md:text-sm">
              <thead>
                <tr className="bg-[#EFECE3] text-[#17211D]">
                  <th className="border-b border-[#DFD9CB] px-3 py-2.5 font-semibold">V1 (Base)</th>
                  <th className="border-b border-[#DFD9CB] px-3 py-2.5 font-semibold">V2 (Past)</th>
                  <th className="border-b border-[#DFD9CB] px-3 py-2.5 font-semibold">V3 (Participle)</th>
                  <th className="border-b border-[#DFD9CB] px-3 py-2.5 font-semibold">Arti Indonesia</th>
                  <th className="border-b border-[#DFD9CB] px-3 py-2.5 font-semibold">CEFR</th>
                  <th className="border-b border-[#DFD9CB] px-3 py-2.5 text-right font-semibold">Audio</th>
                </tr>
              </thead>
              <tbody>
                {filteredVerbs.map((v) => (
                  <tr
                    key={v.v1}
                    className="border-b border-[#EFECE3] last:border-b-0 odd:bg-white even:bg-[#FAF9F5]"
                  >
                    <td className="px-3 py-2 font-mono font-semibold text-[#17211D]">{v.v1}</td>
                    <td className="px-3 py-2 font-mono text-[#0F3D2E]">{v.v2}</td>
                    <td className="px-3 py-2 font-mono text-[#C8641E]">{v.v3}</td>
                    <td className="px-3 py-2 text-[#4B5A53]">{v.meaningId}</td>
                    <td className="px-3 py-2 font-mono text-xs text-[#697871]">{v.cefr}</td>
                    <td className="px-3 py-2 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          speakText(
                            `${v.v1}, ${v.v2.replace(/\([^)]*\)/g, '')}, ${v.v3.replace(/\([^)]*\)/g, '')}`,
                            audioSettings
                          )
                        }
                        aria-label={`Putar ${v.v1}`}
                        className="inline-flex rounded-md bg-[#0F3D2E] p-1.5 text-white hover:bg-[#17523F]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 5: LIVE ONLINE DICTIONARY & SYNONYM EXPLORER */}
      {tab === 'dictionary' && (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
          <h2 className="font-serif text-xl font-semibold text-[#17211D]">
            Kamus Inggris Langsung &amp; Pencari Sinonim (Free Dictionary + Datamuse API)
          </h2>
          <p className="mt-1 text-xs text-[#4B5A53]">
            Ketik kata bahasa Inggris apa saja untuk mengambil definisi kamus autentik, transkrip IPA, contoh kalimat, dan sinonim langsung dari API terbuka tanpa biaya.
          </p>

          <form onSubmit={handleDictSearch} className="mt-4 flex flex-wrap gap-2">
            <input
              type="text"
              value={dictQuery}
              onChange={(e) => setDictQuery(e.target.value)}
              placeholder="Contoh: resilient, scrutinize, ubiquitous..."
              className="flex-1 rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] px-4 py-2.5 text-sm text-[#17211D] focus:border-[#0F3D2E] focus:bg-white"
            />
            <button
              type="submit"
              disabled={dictLoading}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#17523F]"
            >
              {dictLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Cari Kata
            </button>
          </form>

          {dictError && (
            <div className="mt-4 rounded-lg border border-[#B53227] bg-[#FAE8E6] p-3.5 text-xs text-[#8F241B]">
              {dictError}
            </div>
          )}

          {dictResult && (
            <div className="animate-panel mt-5 space-y-4 rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl font-bold text-[#17211D]">
                    {dictResult.word}
                  </span>
                  {dictResult.phonetic && (
                    <span className="font-mono text-sm text-[#C8641E]">
                      {dictResult.phonetic}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speakText(dictResult.word, audioSettings)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Putar Audio
                </button>
              </div>

              {dictResult.synonyms.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-[#4B5A53]">Sinonim:</span>
                  {dictResult.synonyms.map((syn) => (
                    <button
                      key={syn}
                      type="button"
                      onClick={() => {
                        setDictQuery(syn);
                      }}
                      className="rounded-md border border-[#DFD9CB] bg-white px-2 py-0.5 font-mono text-xs text-[#0F3D2E] hover:border-[#C8641E]"
                    >
                      {syn}
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-3">
                {dictResult.meanings.map((m, idx) => (
                  <div
                    key={`${m.partOfSpeech}-${idx}`}
                    className="rounded-lg border border-[#E6E0D3] bg-white p-4"
                  >
                    <div className="font-mono text-xs font-bold uppercase text-[#0F3D2E]">
                      {m.partOfSpeech}
                    </div>
                    <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-[#17211D]">
                      {m.definitions.slice(0, 3).map((d, dIdx) => (
                        <li key={dIdx}>
                          <div>{d.definition}</div>
                          {d.example && (
                            <div className="mt-0.5 font-serif text-xs italic text-[#4B5A53]">
                              “{d.example}”
                            </div>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
