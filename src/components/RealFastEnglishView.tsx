import React from 'react';
import {
  BookmarkPlus,
  Check,
  Ear,
  Flame,
  Search,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  CONNECTED_SPEECH_RULES,
  PHRASAL_VERBS_50,
  type ConnectedSpeechRule,
  type PhrasalVerbEntry,
} from '../data/realFastEnglish';
import type { AudioSettings, VocabItem } from '../types/curriculum';
import { speakText } from '../utils/speech';

interface RealFastEnglishViewProps {
  audioSettings: AudioSettings;
  savedVocabIds: Set<string>;
  onAddToSrs: (item: VocabItem) => void;
  onGainXp: (xp: number, message?: string) => void;
}

export const RealFastEnglishView: React.FC<RealFastEnglishViewProps> = ({
  audioSettings,
  savedVocabIds,
  onAddToSrs,
  onGainXp,
}) => {
  const [subTab, setSubTab] = React.useState<'connected' | 'decoder' | 'phrasal'>('connected');
  const [csCategory, setCsCategory] = React.useState<string>('Semua');
  const [pvCategory, setPvCategory] = React.useState<string>('Semua');
  const [pvQuery, setPvQuery] = React.useState('');

  // Fast-Speech Ear Decoder Mini-Game
  const [decIdx, setDecIdx] = React.useState(0);
  const [decPicked, setDecPicked] = React.useState<string | null>(null);
  const [decStats, setDecStats] = React.useState({ ok: 0, total: 0 });

  const currentDec = CONNECTED_SPEECH_RULES[decIdx];
  const decoderOptions = React.useMemo(() => {
    const others = CONNECTED_SPEECH_RULES.filter((r) => r.id !== currentDec.id)
      .slice((decIdx * 3) % 14, ((decIdx * 3) % 14) + 3)
      .map((r) => r.textbook);
    const all = [currentDec.textbook, ...others.slice(0, 3)];
    return all.sort((a, b) => a.localeCompare(b));
  }, [currentDec, decIdx]);

  const handleDecodeGuess = (opt: string) => {
    if (decPicked) return;
    setDecPicked(opt);
    const ok = opt === currentDec.textbook;
    setDecStats((p) => ({ ok: p.ok + (ok ? 1 : 0), total: p.total + 1 }));
    if (ok) onGainXp(10);
  };

  const csCategories: ConnectedSpeechRule['category'][] = [
    'Want / Going / Got',
    'Modal Lampau (-a)',
    'Tanya Cepat & Linking',
    'Elision Harian',
  ];

  const pvCategories: PhrasalVerbEntry['category'][] = [
    'Kerja & Teknologi',
    'Kehidupan Harian',
    'Sosial & Emosi',
    'Belajar & Berpikir',
  ];

  const filteredCs = CONNECTED_SPEECH_RULES.filter(
    (c) => csCategory === 'Semua' || c.category === csCategory
  );

  const filteredPv = PHRASAL_VERBS_50.filter((p) => {
    const catOk = pvCategory === 'Semua' || p.category === pvCategory;
    const q = pvQuery.trim().toLowerCase();
    const qOk =
      !q ||
      p.verb.toLowerCase().includes(q) ||
      p.meaningId.toLowerCase().includes(q) ||
      p.formalSynonym.toLowerCase().includes(q);
    return catOk && qOk;
  });

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
          Real Fast English: Connected Speech &amp; 50 Phrasal Verbs Wajib
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[#4B5A53]">
          Jembatan rahasia dari “bahasa buku teks” menuju <strong>telinga film, podcast, dan rapat penutur asli</strong>. Pelajari kenapa <em>“What are you going to do?”</em> terdengar seperti <em>“Whatcha gonna do?”</em> serta 50 <em>phrasal verbs</em> yang dipakai setiap hari.
        </p>
      </div>

      {/* Sub-tab selector */}
      <div
        role="tablist"
        aria-label="Modul Real Fast English"
        className="flex flex-wrap gap-1.5 rounded-xl border border-[#DFD9CB] bg-white p-2"
      >
        {[
          { id: 'connected', label: '1. 20 Pola Bicara Cepat (Gonna, Didja, Woulda)', icon: Zap },
          { id: 'decoder', label: '2. Kuis Dekoder Telinga Cepat', icon: Ear },
          { id: 'phrasal', label: '3. 50 Phrasal Verbs Wajib Penutur Asli', icon: Sparkles },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(t.id as typeof subTab)}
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

      {/* TAB 1: CONNECTED SPEECH */}
      {subTab === 'connected' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCsCategory('Semua')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                csCategory === 'Semua' ? 'bg-[#0F3D2E] text-white' : 'border border-[#DFD9CB] bg-white text-[#32423B]'
              }`}
            >
              Semua (20)
            </button>
            {csCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCsCategory(c)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  csCategory === c ? 'bg-[#0F3D2E] text-white' : 'border border-[#DFD9CB] bg-white text-[#32423B]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredCs.map((rule) => (
              <article
                key={rule.id}
                className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4B5A53]">
                      {rule.category}
                    </span>
                    <span className="font-mono text-xs text-[#C8641E]">{rule.ipa}</span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                    <span className="font-serif text-lg text-[#697871] line-through">
                      {rule.textbook}
                    </span>
                    <span className="font-mono text-xs text-[#697871]">→</span>
                    <span className="font-serif text-2xl font-bold text-[#0F3D2E]">
                      “{rule.fastSpoken}”
                    </span>
                  </div>

                  <div className="mt-1 text-xs font-semibold text-[#17211D]">
                    Arti: {rule.meaningId}
                  </div>

                  <div className="mt-3 rounded-lg bg-[#FAF9F5] p-3.5">
                    <div className="font-serif text-sm font-medium text-[#17211D]">
                      “{rule.exampleTextbook}”
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[#C8641E]">
                      Terdengar: {rule.exampleFastHint}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          speakText(rule.exampleTextbook, audioSettings, { rateOverride: 0.78 })
                        }
                        className="inline-flex items-center gap-1 rounded-md border border-[#DFD9CB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#17211D]"
                      >
                        <Volume2 className="h-3 w-3" /> Pelan (Buku)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakText(rule.exampleTextbook, audioSettings, { rateOverride: 1.18 })
                        }
                        className="inline-flex items-center gap-1 rounded-md bg-[#0F3D2E] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#17523F]"
                      >
                        <Volume2 className="h-3 w-3" /> Cepat Asli (1.18x)
                      </button>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#4B5A53]">
                  <strong className="text-[#0F3D2E]">Catatan: </strong>
                  {rule.tipId}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: FAST-SPEECH EAR DECODER */}
      {subTab === 'decoder' && (
        <section className="mx-auto max-w-2xl rounded-xl border border-[#DFD9CB] bg-white p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE7DC] pb-4">
            <span className="rounded bg-[#0F3D2E] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
              Dekoder {decIdx + 1}/{CONNECTED_SPEECH_RULES.length}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold tabular-nums text-[#8F3F0C]">
              <Flame className="h-3.5 w-3.5" /> Benar: {decStats.ok}/{decStats.total}
            </span>
          </div>

          <div className="my-6 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
              Putar Kalimat Cepat — Frasa Buku Apa yang Disamarkan?
            </h2>
            <p className="mt-1 text-xs text-[#4B5A53]">
              Dengarkan pada kecepatan penutur asli (1.18x) lalu pilih bentuk baku yang diucapkan dalam kalimat!
            </p>

            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  speakText(currentDec.exampleTextbook, audioSettings, { rateOverride: 1.18 })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F3D2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#17523F]"
              >
                <Volume2 className="h-4 w-4" /> Putar Cepat (1.18x)
              </button>
              <button
                type="button"
                onClick={() =>
                  speakText(currentDec.exampleTextbook, audioSettings, { rateOverride: 0.78 })
                }
                className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] px-4 py-3 text-xs font-semibold text-[#17211D]"
              >
                Putar Pelan
              </button>
            </div>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {decoderOptions.map((opt) => {
                let cls = 'border-[#DFD9CB] bg-[#FAF9F5] text-[#17211D] hover:border-[#0F3D2E]';
                if (decPicked) {
                  if (opt === currentDec.textbook) {
                    cls = 'border-[#1C6B4E] bg-[#E4F2EC] text-[#144B37] font-bold';
                  } else if (opt === decPicked) {
                    cls = 'border-[#B53227] bg-[#FAE8E6] text-[#8F241B]';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleDecodeGuess(opt)}
                    className={`rounded-xl border-2 px-4 py-3.5 font-serif text-lg transition-colors ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {decPicked && (
              <div className="animate-panel mt-5 rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-4 text-left text-xs">
                <div className="font-serif text-base font-semibold text-[#17211D]">
                  “{currentDec.exampleTextbook}”
                </div>
                <div className="mt-1 font-mono text-[#C8641E]">
                  {currentDec.textbook} → “{currentDec.fastSpoken}” ({currentDec.ipa})
                </div>
                <p className="mt-1.5 text-[#4B5A53]">{currentDec.tipId}</p>
                <button
                  type="button"
                  onClick={() => {
                    const next = (decIdx + 1) % CONNECTED_SPEECH_RULES.length;
                    setDecIdx(next);
                    setDecPicked(null);
                    speakText(CONNECTED_SPEECH_RULES[next].exampleTextbook, audioSettings, {
                      rateOverride: 1.18,
                    });
                  }}
                  className="mt-3 rounded-lg bg-[#C8641E] px-4 py-2 font-semibold text-white hover:bg-[#AE5415]"
                >
                  Soal Dekoder Berikutnya →
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 3: 50 ESSENTIAL PHRASAL VERBS */}
      {subTab === 'phrasal' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-4">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setPvCategory('Semua')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  pvCategory === 'Semua' ? 'bg-[#0F3D2E] text-white' : 'bg-[#F7F5EF] text-[#32423B]'
                }`}
              >
                Semua (50)
              </button>
              {pvCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setPvCategory(c)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    pvCategory === c ? 'bg-[#0F3D2E] text-white' : 'bg-[#F7F5EF] text-[#32423B]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-[#697871]" />
              <input
                type="text"
                value={pvQuery}
                onChange={(e) => setPvQuery(e.target.value)}
                placeholder="Cari phrasal verb (figure out, menunda...)"
                className="w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] py-2 pr-3 pl-8 text-xs text-[#17211D]"
              />
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredPv.map((pv) => {
              const saved = savedVocabIds.has(pv.id);
              return (
                <article
                  key={pv.id}
                  className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="rounded bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4B5A53]">
                          {pv.category} · Formal: {pv.formalSynonym}
                        </span>
                        <h3 className="mt-1.5 font-serif text-xl font-bold text-[#0F3D2E]">
                          {pv.verb}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speakText(pv.exampleEn, audioSettings)}
                          aria-label={`Putar contoh ${pv.verb}`}
                          className="rounded-md bg-[#0F3D2E] p-2 text-white hover:bg-[#17523F]"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={saved}
                          onClick={() =>
                            onAddToSrs({
                              id: pv.id,
                              word: pv.verb,
                              ipa: `formal: ${pv.formalSynonym}`,
                              pos: 'phrasal verb',
                              meaningId: pv.meaningId,
                              exampleEn: pv.exampleEn,
                              exampleId: pv.exampleId,
                              level: 'B1',
                              unitId: 'phrasal-50',
                            })
                          }
                          aria-label={`Simpan ${pv.verb} ke SRS`}
                          className={`rounded-md p-2 ${
                            saved
                              ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                              : 'bg-[#FAEDE2] text-[#8F3F0C] hover:bg-[#F3D9C2]'
                          }`}
                        >
                          {saved ? <Check className="h-3.5 w-3.5" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>

                    <div className="mt-1 text-xs font-semibold text-[#17211D]">
                      {pv.meaningId}
                    </div>
                    <div className="mt-2.5 rounded-lg bg-[#FAF9F5] p-3">
                      <div className="font-serif text-sm text-[#17211D]">“{pv.exampleEn}”</div>
                      <div className="mt-0.5 text-xs text-[#697871]">{pv.exampleId}</div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
