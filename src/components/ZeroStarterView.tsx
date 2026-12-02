import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Blocks,
  BookmarkPlus,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock,
  Hash,
  MessageSquareHeart,
  Puzzle,
  Search,
  Sparkles,
  Type,
  Volume2,
} from 'lucide-react';
import {
  ALPHABET_BOARD,
  CLOCK_PRESETS,
  NUMBER_GROUPS,
  SURVIVAL_PHRASES,
  THIRTY_DAY_PLAN,
  type DayPlanStep,
  type SurvivalPhrase,
} from '../data/beginnerStudio';
import {
  SENTENCE_PATTERNS,
  SENTENCE_PATTERN_CATEGORIES,
  type PatternCategory,
} from '../data/sentencePatterns';
import type { AudioSettings, VocabItem } from '../types/curriculum';
import { speakText } from '../utils/speech';

export type ZeroTab = 'plan30' | 'alphabet' | 'numbers' | 'phrases' | 'patterns' | 'svo';

interface ZeroStarterViewProps {
  audioSettings: AudioSettings;
  completedPlanDays: number[];
  savedVocabIds: Set<string>;
  initialTab?: ZeroTab;
  onTogglePlanDay: (day: number) => void;
  onLaunchPlanAction: (step: DayPlanStep) => void;
  onAddPhraseToSrs: (item: VocabItem) => void;
  onGainXp: (xp: number, message?: string) => void;
}

const SPELLING_QUIZ_TARGETS = [
  { code: 'RAKA', hint: 'Nama panggilan (4 huruf)' },
  { code: 'BIMA', hint: 'Nama panggilan (4 huruf)' },
  { code: 'JAVA', hint: 'Nama pulau (4 huruf — hati-hati J & V!)' },
  { code: 'GATE', hint: 'Gerbang bandara (4 huruf — hati-hati G & A & E!)' },
  { code: 'WIFI', hint: 'Jaringan internet (4 huruf — hati-hati W & I!)' },
  { code: 'HERO', hint: 'Kata dasar (4 huruf — hati-hati H & E & R!)' },
  { code: 'G8H2', hint: 'Kode reservasi (huruf & angka!)' },
  { code: 'J3W9', hint: 'Kode loker (huruf jebakan J & W!)' },
];

const SVO_SUBJECTS = [
  { en: 'I', id: 'Saya', isThirdSingular: false },
  { en: 'You', id: 'Kamu', isThirdSingular: false },
  { en: 'We', id: 'Kami', isThirdSingular: false },
  { en: 'She', id: 'Dia (pr)', isThirdSingular: true },
  { en: 'He', id: 'Dia (lk)', isThirdSingular: true },
];

const SVO_VERBS = [
  { base: 'drink', third: 'drinks', id: 'minum' },
  { base: 'study', third: 'studies', id: 'belajar' },
  { base: 'read', third: 'reads', id: 'membaca' },
  { base: 'buy', third: 'buys', id: 'membeli' },
  { base: 'need', third: 'needs', id: 'butuh' },
];

const SVO_ADJS = [
  { en: 'a hot', id: 'panas' },
  { en: 'a new', id: 'baru' },
  { en: 'a simple', id: 'sederhana' },
  { en: 'an interesting', id: 'menarik' },
  { en: 'a big red', id: 'merah besar' },
];

const SVO_NOUNS = [
  { en: 'coffee', id: 'kopi' },
  { en: 'English book', id: 'buku bahasa Inggris' },
  { en: 'notebook', id: 'buku catatan' },
  { en: 'article', id: 'artikel' },
  { en: 'backpack', id: 'tas ransel' },
];

const SVO_TIMES = [
  { en: 'every morning.', id: 'setiap pagi.' },
  { en: 'at home.', id: 'di rumah.' },
  { en: 'after work.', id: 'sepulang kerja.' },
  { en: 'on weekends.', id: 'pada akhir pekan.' },
];

export const ZeroStarterView: React.FC<ZeroStarterViewProps> = ({
  audioSettings,
  completedPlanDays,
  savedVocabIds,
  initialTab = 'plan30',
  onTogglePlanDay,
  onLaunchPlanAction,
  onAddPhraseToSrs,
  onGainXp,
}) => {
  const [tab, setTab] = React.useState<ZeroTab>(initialTab);
  const [selectedWeek, setSelectedWeek] = React.useState<1 | 2 | 3 | 4>(1);

  // Alphabet & Spelling Quiz
  const [onlyAlphaTraps, setOnlyAlphaTraps] = React.useState(false);
  const [spellIdx, setSpellIdx] = React.useState(0);
  const [spellInput, setSpellInput] = React.useState('');
  const [spellFeedback, setSpellFeedback] = React.useState<'idle' | 'ok' | 'wrong'>('idle');

  // Clock Visual & Quiz
  const [clockIdx, setClockIdx] = React.useState(1);
  const [clockQuizTarget, setClockQuizTarget] = React.useState<number | null>(null);
  const [clockQuizResult, setClockQuizResult] = React.useState<string | null>(null);

  // Survival Phrases Filter
  const [phraseCat, setPhraseCat] = React.useState<string>('Penyelamat Saat Tidak Paham');
  const [phraseQuery, setPhraseQuery] = React.useState('');

  // 30 Sentence Patterns Interactive Slots
  const [patternCat, setPatternCat] = React.useState<PatternCategory>('Keinginan & Kebutuhan');
  const [selectedSlotByPattern, setSelectedSlotByPattern] = React.useState<Record<string, number>>(
    {}
  );

  // SVO Lego Builder
  const [svoS, setSvoS] = React.useState(0);
  const [svoV, setSvoV] = React.useState(1);
  const [svoAdj, setSvoAdj] = React.useState(1);
  const [svoN, setSvoN] = React.useState(1);
  const [svoT, setSvoT] = React.useState(0);

  React.useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const currentSpell = SPELLING_QUIZ_TARGETS[spellIdx];
  const playSpellingLetters = (code: string) => {
    const spaced = code.split('').join(' ... ');
    speakText(spaced, audioSettings, { rateOverride: 0.72 });
  };

  const handleCheckSpelling = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = spellInput.trim().toUpperCase() === currentSpell.code;
    setSpellFeedback(ok ? 'ok' : 'wrong');
    if (ok) onGainXp(10, `Tepat! Ejaan "${currentSpell.code}" benar (+10 XP)`);
  };

  const currentClock = CLOCK_PRESETS[clockIdx];
  const hourAngle = ((currentClock.hour % 12) + currentClock.minute / 60) * 30;
  const minuteAngle = currentClock.minute * 6;

  const startClockQuiz = () => {
    const idx = Math.floor(Math.random() * CLOCK_PRESETS.length);
    setClockQuizTarget(idx);
    setClockQuizResult(null);
    speakText(CLOCK_PRESETS[idx].naturalEn.split('(')[0], audioSettings, {
      rateOverride: 0.82,
    });
  };

  const categories: SurvivalPhrase['category'][] = [
    'Penyelamat Saat Tidak Paham',
    'Salam & Kenalan',
    'Kafe & Restoran',
    'Belanja & Harga',
    'Arah & Transportasi',
    'Hotel & Bandara',
    'Kerja & Kelas Online',
  ];

  const filteredPhrases = SURVIVAL_PHRASES.filter((p) => {
    const matchCat = phraseCat === 'Semua' || p.category === phraseCat;
    const q = phraseQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      p.en.toLowerCase().includes(q) ||
      p.idText.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  // Compute SVO assembled sentence
  const subj = SVO_SUBJECTS[svoS];
  const verb = SVO_VERBS[svoV];
  const adj = SVO_ADJS[svoAdj];
  const noun = SVO_NOUNS[svoN];
  const time = SVO_TIMES[svoT];
  const verbWord = subj.isThirdSingular ? verb.third : verb.base;
  const assembledEn = `${subj.en} ${verbWord} ${adj.en} ${noun.en} ${time.en}`;
  const assembledId = `${subj.id} ${verb.id} ${noun.id} yang ${adj.id} ${time.id}`;

  const nextUnfinishedDay =
    THIRTY_DAY_PLAN.find((d) => !completedPlanDays.includes(d.day)) || THIRTY_DAY_PLAN[0];

  const tabs: {
    id: ZeroTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'plan30', label: `1. Rencana 30 Hari (${completedPlanDays.length}/30)`, icon: CalendarCheck2 },
    { id: 'alphabet', label: '2. Papan A–Z & Ejaan', icon: Type },
    { id: 'numbers', label: '3. Angka & Jam Visual', icon: Clock },
    { id: 'phrases', label: '4. 100 Frasa Survival', icon: MessageSquareHeart },
    { id: 'patterns', label: '5. 30 Pola Kalimat', icon: Blocks },
    { id: 'svo', label: '6. Lego Kalimat SVO', icon: Puzzle },
  ];

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#17211D]">
            Studio Pemula Nol Mutlak (Mulai dari Hari 1)
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-[#4B5A53]">
            Dirancang khusus untuk Anda yang ingin membangun fondasi paling dasar tanpa bingung: ikuti rencana 30 hari terpandu, kuasai bunyi A–Z, baca jam analog, hafalkan 100 frasa survival hari pertama, dan rakit kalimat Inggris pertama Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onLaunchPlanAction(nextUnfinishedDay)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#C8641E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
        >
          <Sparkles className="h-4 w-4" />
          <span>Tugas Hari {nextUnfinishedDay.day}: {nextUnfinishedDay.actionLabel}</span>
        </button>
      </div>

      {/* 5-Tab Zero-Starter Rail */}
      <div
        role="tablist"
        aria-label="Stasiun Pemula Nol"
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

      {/* TAB 1: 30-DAY GUIDED BEGINNER PLAN */}
      {tab === 'plan30' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-4">
            <div className="flex flex-wrap gap-1.5">
              {([1, 2, 3, 4] as const).map((w) => {
                const weekDays = THIRTY_DAY_PLAN.filter((d) => d.week === w);
                const doneInWeek = weekDays.filter((d) =>
                  completedPlanDays.includes(d.day)
                ).length;
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setSelectedWeek(w)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      selectedWeek === w
                        ? 'bg-[#0F3D2E] text-white'
                        : 'bg-[#F7F5EF] text-[#32423B] hover:bg-[#EAE5D9]'
                    }`}
                  >
                    Minggu {w} ({doneInWeek}/{weekDays.length})
                  </button>
                );
              })}
            </div>
            <div className="font-mono text-xs font-semibold tabular-nums text-[#0F3D2E]">
              Total Tuntas: {completedPlanDays.length}/30 hari
            </div>
          </div>

          <div className="space-y-3">
            {THIRTY_DAY_PLAN.filter((d) => d.week === selectedWeek).map((step) => {
              const done = completedPlanDays.includes(step.day);
              const isNext = step.day === nextUnfinishedDay.day;
              return (
                <article
                  key={step.day}
                  className={`rounded-xl border p-5 transition-colors ${
                    done
                      ? 'border-[#1C6B4E] bg-[#F2FAF6]'
                      : isNext
                      ? 'border-[#C8641E] bg-white'
                      : 'border-[#DFD9CB] bg-white'
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div className="flex items-start gap-3.5">
                      <button
                        type="button"
                        onClick={() => onTogglePlanDay(step.day)}
                        aria-label={`Tandai Hari ${step.day} selesai`}
                        className="mt-0.5 shrink-0"
                      >
                        <CheckCircle2
                          className={`h-6 w-6 ${
                            done ? 'text-[#1C6B4E]' : 'text-[#C2B9A5] hover:text-[#0F3D2E]'
                          }`}
                        />
                      </button>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-[#0F3D2E] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                            HARI {step.day}
                          </span>
                          <span className="rounded bg-[#EFECE3] px-2 py-0.5 font-mono text-[11px] text-[#4B5A53]">
                            {step.focus} · ±{step.durationMinutes} mnt
                          </span>
                          {isNext && !done && (
                            <span className="rounded bg-[#FAEDE2] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#8F3F0C]">
                              Target Hari Ini
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#17211D]">
                          {step.title}
                        </h3>
                        <ul className="mt-2 space-y-1 text-xs text-[#4B5A53]">
                          {step.tasks.map((task) => (
                            <li key={task} className="flex items-start gap-1.5">
                              <span className="text-[#C8641E]">•</span>
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (step.targetRoute === 'zero-start' && step.targetZeroTab) {
                            setTab(step.targetZeroTab);
                          } else {
                            onLaunchPlanAction(step);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F]"
                      >
                        <span>{step.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE A-Z ALPHABET SOUNDBOARD & SPELLING QUIZ */}
      {tab === 'alphabet' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-[#DFD9CB] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#17211D]">
                  Papan Suara Alfabet A–Z (Klik Setiap Huruf untuk Mendengar)
                </h2>
                <p className="mt-0.5 text-xs text-[#4B5A53]">
                  Fokus ekstra pada 8 huruf bertanda <strong className="text-[#C8641E]">Jebakan ID</strong> (A, E, I, G, J, H, R, W) karena paling sering tertukar saat mengeja nama atau email!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOnlyAlphaTraps((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                  onlyAlphaTraps
                    ? 'border-[#C8641E] bg-[#C8641E] text-white'
                    : 'border-[#DFD9CB] bg-[#FAF9F5] text-[#17211D]'
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5" />
                {onlyAlphaTraps ? 'Menampilkan 9 Huruf Jebakan' : 'Filter Khusus Huruf Jebakan'}
              </button>
            </div>

            <div className="mt-4 grid gap-2.5 grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7">
              {ALPHABET_BOARD.filter((a) => !onlyAlphaTraps || a.trap).map((a) => (
                <button
                  key={a.letter}
                  type="button"
                  onClick={() =>
                    speakText(`${a.letter}. ${a.exampleWord}`, audioSettings, {
                      rateOverride: 0.82,
                    })
                  }
                  className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-colors ${
                    a.trap
                      ? 'border-[#DFB592] bg-[#FFFDF9] hover:border-[#C8641E]'
                      : 'border-[#DFD9CB] bg-[#FAF9F5] hover:border-[#0F3D2E] hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-3xl font-bold text-[#0F3D2E]">
                      {a.letter}
                    </span>
                    <Volume2 className="h-3.5 w-3.5 text-[#697871]" />
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-[#C8641E]">
                    {a.ipa} · “{a.indoSound}”
                  </div>
                  <div className="mt-1 text-[11px] text-[#32423B]">
                    <strong>{a.exampleWord}</strong> ({a.exampleId})
                  </div>
                  {a.trapNote && (
                    <div className="mt-1.5 rounded bg-[#FAEDE2] px-1.5 py-1 text-[10px] leading-tight text-[#8F3F0C]">
                      {a.trapNote}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Spelling Dictation Mini-Game */}
          <section className="rounded-xl border border-[#0F3D2E] bg-[#FAF9F5] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#17211D]">
                  Kuis Dengar Ejaan (Latihan Check-in &amp; Sebut Kode)
                </h2>
                <p className="mt-0.5 text-xs text-[#4B5A53]">
                  Soal {spellIdx + 1}/{SPELLING_QUIZ_TARGETS.length} · Petunjuk: {currentSpell.hint}
                </p>
              </div>
              <button
                type="button"
                onClick={() => playSpellingLetters(currentSpell.code)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D2E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#17523F]"
              >
                <Volume2 className="h-4 w-4" />
                Putar Ejaan Huruf demi Huruf
              </button>
            </div>

            <form onSubmit={handleCheckSpelling} className="mt-4 flex flex-wrap gap-2">
              <input
                type="text"
                value={spellInput}
                onChange={(e) => setSpellInput(e.target.value.toUpperCase())}
                placeholder="Ketik 4 huruf/angka yang Anda dengar..."
                className="flex-1 min-w-52 rounded-lg border border-[#C8C0AE] bg-white px-4 py-2.5 font-mono text-base font-bold tracking-widest uppercase text-[#17211D]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#C8641E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#AE5415]"
              >
                Periksa Ejaan
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = (spellIdx + 1) % SPELLING_QUIZ_TARGETS.length;
                  setSpellIdx(next);
                  setSpellInput('');
                  setSpellFeedback('idle');
                  playSpellingLetters(SPELLING_QUIZ_TARGETS[next].code);
                }}
                className="rounded-lg border border-[#DFD9CB] bg-white px-4 py-2.5 text-xs font-semibold text-[#17211D]"
              >
                Kode Berikutnya →
              </button>
            </form>

            {spellFeedback !== 'idle' && (
              <div
                className={`mt-3 rounded-lg p-3 text-xs font-semibold ${
                  spellFeedback === 'ok'
                    ? 'bg-[#E4F2EC] text-[#144B37]'
                    : 'bg-[#FAE8E6] text-[#8F241B]'
                }`}
              >
                {spellFeedback === 'ok'
                  ? `Benar sekali! Ejaannya adalah ${currentSpell.code}.`
                  : `Belum tepat — jawaban yang benar adalah ${currentSpell.code}. Coba putar ulang audionya untuk melatih telinga!`}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: NUMBERS, PRICES & VISUAL ANALOG CLOCK */}
      {tab === 'numbers' && (
        <div className="space-y-6">
          {/* Interactive Visual Analog Clock */}
          <section className="rounded-xl border border-[#DFD9CB] bg-white p-6">
            <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
              {/* Crisp Geometric SVG Clock Face */}
              <div className="flex flex-col items-center">
                <svg
                  viewBox="0 0 200 200"
                  className="h-48 w-48"
                  role="img"
                  aria-label={`Jam analog menunjukkan pukul ${currentClock.digital}`}
                >
                  <circle cx="100" cy="100" r="92" fill="#FAF9F5" stroke="#0F3D2E" strokeWidth="5" />
                  {Array.from({ length: 12 }, (_, i) => {
                    const ang = ((i * 30 - 90) * Math.PI) / 180;
                    const x1 = 100 + Math.cos(ang) * 78;
                    const y1 = 100 + Math.sin(ang) * 78;
                    const x2 = 100 + Math.cos(ang) * 86;
                    const y2 = 100 + Math.sin(ang) * 86;
                    const tx = 100 + Math.cos(ang) * 65;
                    const ty = 100 + Math.sin(ang) * 65 + 4;
                    return (
                      <g key={i}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0F3D2E" strokeWidth={i % 3 === 0 ? 3 : 1.5} />
                        <text x={tx} y={ty} textAnchor="middle" fontSize="11" fontWeight="700" fill="#17211D">
                          {i === 0 ? 12 : i}
                        </text>
                      </g>
                    );
                  })}
                  {/* Hour Hand */}
                  <line
                    x1="100"
                    y1="100"
                    x2={100 + Math.sin((hourAngle * Math.PI) / 180) * 46}
                    y2={100 - Math.cos((hourAngle * Math.PI) / 180) * 46}
                    stroke="#0F3D2E"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Minute Hand */}
                  <line
                    x1="100"
                    y1="100"
                    x2={100 + Math.sin((minuteAngle * Math.PI) / 180) * 68}
                    y2={100 - Math.cos((minuteAngle * Math.PI) / 180) * 68}
                    stroke="#C8641E"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="100" cy="100" r="5" fill="#0F3D2E" />
                </svg>
                <span className="mt-2 rounded bg-[#0F3D2E] px-3 py-1 font-mono text-sm font-bold text-white">
                  {currentClock.digital}
                </span>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
                  Belajar Membaca Jam Visual (Past vs. To)
                </h2>
                <p className="mt-1 text-xs text-[#4B5A53]">
                  Menit 01–30 memakai <strong>PAST</strong> (lewat), sedangkan menit 31–59 memakai <strong>TO</strong> (menuju jam berikutnya!). Klik contoh jam di bawah:
                </p>

                <div className="mt-3 rounded-xl bg-[#FAF9F5] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-serif text-lg font-semibold text-[#17211D]">
                        {currentClock.naturalEn}
                      </div>
                      <div className="mt-0.5 text-xs text-[#4B5A53]">
                        {currentClock.idText}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(currentClock.naturalEn.split('(')[0], audioSettings)
                      }
                      className="rounded-lg bg-[#0F3D2E] p-2 text-white hover:bg-[#17523F]"
                      aria-label="Putar pengucapan jam"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {CLOCK_PRESETS.map((c, idx) => (
                    <button
                      key={c.digital}
                      type="button"
                      onClick={() => {
                        setClockIdx(idx);
                        speakText(c.naturalEn.split('(')[0], audioSettings);
                      }}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                        clockIdx === idx
                          ? 'bg-[#C8641E] text-white'
                          : 'border border-[#DFD9CB] bg-white text-[#17211D] hover:border-[#0F3D2E]'
                      }`}
                    >
                      {c.digital}
                    </button>
                  ))}
                </div>

                {/* Quick Audio Clock Quiz */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#ECE7DC] pt-3">
                  <button
                    type="button"
                    onClick={startClockQuiz}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#17523F]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Kuis Tebak Jam dari Audio
                  </button>
                  {clockQuizTarget !== null && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {CLOCK_PRESETS.slice(0, 6).map((c, i) => (
                        <button
                          key={c.digital}
                          type="button"
                          onClick={() => {
                            if (i === clockQuizTarget) {
                              setClockQuizResult(`Benar! Pukul ${c.digital} (${c.naturalEn.split('(')[0]}).`);
                              setClockIdx(i);
                              onGainXp(10);
                            } else {
                              setClockQuizResult(`Belum pas — coba dengarkan lagi kata "past" (lewat) atau "to" (kurang)!`);
                            }
                          }}
                          className="rounded border border-[#C8641E] bg-[#FAEDE2] px-2.5 py-1 font-mono text-xs font-semibold text-[#8F3F0C]"
                        >
                          {c.digital}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {clockQuizResult && (
                  <p className="mt-2 text-xs font-semibold text-[#0F3D2E]">{clockQuizResult}</p>
                )}
              </div>
            </div>
          </section>

          {/* Clickable Number, Price & Year Boards */}
          <div className="space-y-4">
            {NUMBER_GROUPS.map((grp) => (
              <section key={grp.title} className="rounded-xl border border-[#DFD9CB] bg-white p-5">
                <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-[#17211D]">
                  <Hash className="h-4 w-4 text-[#C8641E]" />
                  {grp.title}
                </h3>
                <div className="mt-3 grid gap-2 grid-cols-2 sm:grid-cols-4 md:grid-cols-6">
                  {grp.items.map((it) => (
                    <button
                      key={it.num}
                      type="button"
                      onClick={() => speakText(it.text.split('/')[0], audioSettings)}
                      className="rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] p-2.5 text-left transition-colors hover:border-[#0F3D2E] hover:bg-white"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-base font-bold text-[#0F3D2E]">
                          {it.num}
                        </span>
                        <Volume2 className="h-3 w-3 text-[#697871]" />
                      </div>
                      <div className="mt-0.5 text-xs text-[#4B5A53]">{it.text}</div>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: 100 DAY-1 SURVIVAL PHRASES */}
      {tab === 'phrases' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#DFD9CB] bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setPhraseCat('Semua')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    phraseCat === 'Semua'
                      ? 'bg-[#0F3D2E] text-white'
                      : 'bg-[#F7F5EF] text-[#32423B]'
                  }`}
                >
                  Semua (100)
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setPhraseCat(c)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      phraseCat === c
                        ? 'bg-[#0F3D2E] text-white'
                        : 'bg-[#F7F5EF] text-[#32423B] hover:bg-[#EAE5D9]'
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
                  value={phraseQuery}
                  onChange={(e) => setPhraseQuery(e.target.value)}
                  placeholder="Cari frasa (kopi, toilet, ulangi...)"
                  className="w-full rounded-lg border border-[#C8C0AE] bg-[#FAF9F5] py-2 pr-3 pl-8 text-xs text-[#17211D]"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredPhrases.map((p) => {
              const saved = savedVocabIds.has(p.id);
              return (
                <article
                  key={p.id}
                  className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded bg-[#EFECE3] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#4B5A53]">
                        {p.category}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speakText(p.en, audioSettings)}
                          className="rounded-md bg-[#0F3D2E] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#17523F]"
                        >
                          Normal
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(p.en, audioSettings, { rateOverride: 0.72 })
                          }
                          className="rounded-md border border-[#DFD9CB] bg-[#FAF9F5] px-2 py-1 text-[11px] font-medium text-[#17211D]"
                        >
                          Pelan
                        </button>
                        <button
                          type="button"
                          disabled={saved}
                          onClick={() =>
                            onAddPhraseToSrs({
                              id: p.id,
                              word: p.en,
                              ipa: p.readHint,
                              pos: 'survival phrase',
                              meaningId: p.idText,
                              exampleEn: p.en,
                              exampleId: p.idText,
                              level: 'Pre-A1',
                              unitId: 'survival-100',
                            })
                          }
                          aria-label="Simpan frasa ke SRS"
                          className={`rounded-md p-1.5 ${
                            saved
                              ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                              : 'bg-[#FAEDE2] text-[#8F3F0C] hover:bg-[#F3D9C2]'
                          }`}
                        >
                          {saved ? <Check className="h-3.5 w-3.5" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>

                    <div className="mt-2 font-serif text-base font-semibold text-[#17211D]">
                      “{p.en}”
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#C8641E]">
                      Cara baca: {p.readHint}
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#0F3D2E]">
                      {p.idText}
                    </div>
                    {p.noteId && (
                      <div className="mt-2 rounded bg-[#FAEDE2] px-2.5 py-1.5 text-[11px] text-[#7D360A]">
                        {p.noteId}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: 30 SPOKEN SENTENCE PATTERNS (CHUNKING BUILDER) */}
      {tab === 'patterns' && (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-6 space-y-5">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
              30 Pola Kalimat Siap Pakai (Tinggal Ganti Ujungnya!)
            </h2>
            <p className="mt-1 text-sm text-[#4B5A53]">
              Daripada menghafal ribuan kalimat satu per satu, cukup kuasai 30 pola inti ini lalu klik variasi kata di bawah tiap pola untuk menyusun ratusan kalimat sehari-hari dengan cepat.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SENTENCE_PATTERN_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPatternCat(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  patternCat === cat
                    ? 'bg-[#0F3D2E] text-white'
                    : 'bg-[#FAF9F5] text-[#32423B] hover:bg-[#EAE5D9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {SENTENCE_PATTERNS.filter((p) => p.category === patternCat).map((pattern) => {
              const slotIdx = selectedSlotByPattern[pattern.id] ?? 0;
              const slot = pattern.slots[slotIdx] || pattern.slots[0];
              const fullEn = `${pattern.prefixEn}${slot.en}${pattern.suffixEn || ''}`;
              const fullId = `${pattern.prefixId}${slot.id}${pattern.suffixId || ''}`;
              const srsId = `${pattern.id}-slot-${slotIdx}`;
              const isSaved = savedVocabIds.has(srsId);

              return (
                <div key={pattern.id} className="rounded-xl bg-[#FAF9F5] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="rounded bg-[#0F3D2E] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F4B47B]">
                        {pattern.formulaEn}
                      </span>
                      <div className="mt-1 text-xs font-medium text-[#4B5A53]">
                        Arti pola: {pattern.formulaId}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(fullEn, audioSettings)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#17523F]"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Dengar
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakText(fullEn, { ...audioSettings, rate: 0.68 })
                        }
                        className="rounded-lg bg-white px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#8F3F0C] hover:bg-[#FAEDE2]"
                      >
                        0.7x Pelan
                      </button>
                      <button
                        type="button"
                        disabled={isSaved}
                        onClick={() =>
                          onAddPhraseToSrs({
                            id: srsId,
                            word: fullEn,
                            ipa: slot.readHint,
                            readHint: slot.readHint,
                            pos: 'sentence pattern',
                            meaningId: fullId,
                            exampleEn: fullEn,
                            exampleId: fullId,
                            level: 'Pre-A1',
                            unitId: 'patterns-30',
                          })
                        }
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                          isSaved
                            ? 'bg-[#DDF0E7] text-[#1C6B4E]'
                            : 'bg-white text-[#0F3D2E] hover:bg-[#EFECE3]'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Di SRS
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="h-3.5 w-3.5" /> + SRS
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Live assembled sentence */}
                  <div className="mt-3 rounded-lg bg-white p-3.5">
                    <div className="font-serif text-lg font-semibold text-[#17211D]">
                      <span className="text-[#0F3D2E]">{pattern.prefixEn}</span>
                      <span className="underline decoration-[#C8641E] decoration-2 underline-offset-4">
                        {slot.en}
                      </span>
                      {pattern.suffixEn}
                    </div>
                    <div className="mt-1 font-mono text-xs text-[#8F3F0C]">
                      Baca: {slot.readHint}
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#32423B]">
                      {fullId}
                    </div>
                  </div>

                  {/* Clickable Slot Chips */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {pattern.slots.map((opt, idx) => (
                      <button
                        key={opt.en}
                        type="button"
                        onClick={() =>
                          setSelectedSlotByPattern((prev) => ({
                            ...prev,
                            [pattern.id]: idx,
                          }))
                        }
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          slotIdx === idx
                            ? 'bg-[#C8641E] text-white'
                            : 'bg-white text-[#17211D] hover:bg-[#EFECE3]'
                        }`}
                      >
                        {opt.en}
                      </button>
                    ))}
                  </div>

                  <p className="mt-2.5 text-xs text-[#697871]">
                    Catatan: {pattern.tipId}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 6: VISUAL SVO & ADJECTIVE-ORDER LEGO SENTENCE BUILDER */}
      {tab === 'svo' && (
        <section className="rounded-xl border border-[#DFD9CB] bg-white p-6 space-y-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
              Lego Kalimat SVO &amp; Aturan Kata Sifat Dibalik!
            </h2>
            <p className="mt-1 text-sm text-[#4B5A53]">
              Dua kunci rahasia kalimat bahasa Inggris bagi pemula: (1) Urutan baku selalu <strong>Subjek → Kata Kerja → Objek → Waktu</strong>, dan (2) Kata sifat diletakkan <strong>SEBELUM</strong> benda (Indonesia: <em>"kopi panas"</em> → Inggris: <strong>"hot coffee"</strong>!). Klik balok warna di bawah untuk merakit kalimat Anda:
            </p>
          </div>

          {/* Live Assembled Output */}
          <div className="rounded-xl border border-[#0F3D2E] bg-[#0F3D2E] p-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-[#A9C5B9]">
                  Kalimat Bahasa Inggris Hasil Rakitan Anda:
                </div>
                <div className="mt-1.5 font-serif text-2xl font-bold md:text-3xl">
                  “{assembledEn}”
                </div>
                <div className="mt-1.5 text-sm text-[#C8DDD4]">
                  Arti Indonesia: {assembledId}
                </div>
                {subj.isThirdSingular && (
                  <div className="mt-2 inline-block rounded bg-[#17523F] px-2.5 py-1 font-mono text-[11px] text-[#F4B47B]">
                    Perhatikan: karena subjek “{subj.en}” tunggal, kata kerja otomatis berubah menjadi “{verbWord}”!
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => speakText(assembledEn, audioSettings)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C8641E] px-5 py-3 text-xs font-semibold text-white hover:bg-[#AE5415]"
              >
                <Volume2 className="h-4 w-4" />
                Putar Kalimat Ini
              </button>
            </div>
          </div>

          {/* 5 Interactive Columns */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-3.5">
              <div className="font-mono text-[11px] font-bold text-[#2E6F73]">1. SUBJEK (Siapa)</div>
              <div className="mt-2 space-y-1.5">
                {SVO_SUBJECTS.map((s, i) => (
                  <button
                    key={s.en}
                    type="button"
                    onClick={() => setSvoS(i)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                      svoS === i ? 'bg-[#2E6F73] text-white' : 'bg-white text-[#17211D]'
                    }`}
                  >
                    {s.en} <span className="opacity-75">({s.id})</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-3.5">
              <div className="font-mono text-[11px] font-bold text-[#2D7A4D]">2. KATA KERJA (Aksi)</div>
              <div className="mt-2 space-y-1.5">
                {SVO_VERBS.map((v, i) => (
                  <button
                    key={v.base}
                    type="button"
                    onClick={() => setSvoV(i)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                      svoV === i ? 'bg-[#2D7A4D] text-white' : 'bg-white text-[#17211D]'
                    }`}
                  >
                    {subj.isThirdSingular ? v.third : v.base}{' '}
                    <span className="opacity-75">({v.id})</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-3.5">
              <div className="font-mono text-[11px] font-bold text-[#C8641E]">3. SIFAT (Dulu!)</div>
              <div className="mt-2 space-y-1.5">
                {SVO_ADJS.map((a, i) => (
                  <button
                    key={a.en}
                    type="button"
                    onClick={() => setSvoAdj(i)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                      svoAdj === i ? 'bg-[#C8641E] text-white' : 'bg-white text-[#17211D]'
                    }`}
                  >
                    {a.en} <span className="opacity-75">({a.id})</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-3.5">
              <div className="font-mono text-[11px] font-bold text-[#7A2E52]">4. BENDA (Objek)</div>
              <div className="mt-2 space-y-1.5">
                {SVO_NOUNS.map((n, i) => (
                  <button
                    key={n.en}
                    type="button"
                    onClick={() => setSvoN(i)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                      svoN === i ? 'bg-[#7A2E52] text-white' : 'bg-white text-[#17211D]'
                    }`}
                  >
                    {n.en} <span className="opacity-75">({n.id})</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-3.5">
              <div className="font-mono text-[11px] font-bold text-[#1E3A5F]">5. WAKTU / TEMPAT</div>
              <div className="mt-2 space-y-1.5">
                {SVO_TIMES.map((t, i) => (
                  <button
                    key={t.en}
                    type="button"
                    onClick={() => setSvoT(i)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                      svoT === i ? 'bg-[#1E3A5F] text-white' : 'bg-white text-[#17211D]'
                    }`}
                  >
                    {t.en} <span className="opacity-75">({t.id})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
