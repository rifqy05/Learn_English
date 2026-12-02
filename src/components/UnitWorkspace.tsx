import React from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Layers,
  Lock,
  Mic,
  PenTool,
  Star,
  Volume2,
} from 'lucide-react';
import { ALL_UNITS, getLevelMeta } from '../data';
import type { LearningUnit, QuizQuestion, UserProgress, VocabItem } from '../types/curriculum';
import { speakText } from '../utils/speech';
import { buildCampaignNodes, computeUnitStars } from '../utils/gameEngine';
import { computeUnitCompletion } from './DashboardView';
import { InteractiveReader } from './InteractiveReader';
import { SpeakingDictationLab } from './SpeakingDictationLab';
import { WritingLab } from './WritingLab';
import { QuizEngine } from './QuizEngine';

export type UnitTab = 'grammar' | 'vocab' | 'reading' | 'speaking' | 'writing' | 'quiz';

interface UnitWorkspaceProps {
  unit: LearningUnit;
  progress: UserProgress;
  savedVocabIds: Set<string>;
  initialTab?: UnitTab;
  onTabChange?: (tab: UnitTab) => void;
  onBackToCurriculum: () => void;
  onOpenUnit: (unitId: string) => void;
  onOpenBossExam?: (examId: string) => void;
  onToggleCanDo: (canDoId: string) => void;
  onAddToSrs: (item: VocabItem) => void;
  onAddAllUnitVocabToSrs: (items: VocabItem[]) => void;
  onCompleteReading: (readingId: string) => void;
  onCompleteSpeaking: (drillId: string) => void;
  onCompleteWriting: (unitId: string) => void;
  onCompleteUnitQuiz: (unitId: string, scorePercent: number) => void;
  onRecordMistakes?: (wrong: QuizQuestion[], sourceLabel: string) => void;
}

export const UnitWorkspace: React.FC<UnitWorkspaceProps> = ({
  unit,
  progress,
  savedVocabIds,
  initialTab = 'grammar',
  onTabChange,
  onBackToCurriculum,
  onOpenUnit,
  onOpenBossExam,
  onToggleCanDo,
  onAddToSrs,
  onAddAllUnitVocabToSrs,
  onCompleteReading,
  onCompleteSpeaking,
  onCompleteWriting,
  onCompleteUnitQuiz,
  onRecordMistakes,
}) => {
  const [activeTab, setActiveTab] = React.useState<UnitTab>(initialTab);
  const levelMeta = getLevelMeta(unit.level);
  const completionPct = computeUnitCompletion(unit, progress);
  const unitStars = computeUnitStars(unit, progress);
  const campaignNodes = React.useMemo(() => buildCampaignNodes(progress), [progress]);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [unit.id, initialTab]);

  const handleSelectTab = (next: UnitTab) => {
    setActiveTab(next);
    onTabChange?.(next);
  };

  const currentNodeIdx = campaignNodes.findIndex((n) => n.id === unit.id);
  const nextCampaignNode =
    currentNodeIdx >= 0 && currentNodeIdx < campaignNodes.length - 1
      ? campaignNodes[currentNodeIdx + 1]
      : null;

  const currentIndex = ALL_UNITS.findIndex((u) => u.id === unit.id);
  const prevUnit = currentIndex > 0 ? ALL_UNITS[currentIndex - 1] : null;

  const tabs: {
    id: UnitTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'grammar', label: '1. Can-Do & Grammar', icon: FileText },
    { id: 'vocab', label: `2. Kosakata (${unit.vocab.length})`, icon: Layers },
    { id: 'reading', label: '3. Bacaan & Audio', icon: BookOpen },
    { id: 'speaking', label: '4. Bicara & Dikte', icon: Mic },
    { id: 'writing', label: '5. Lab Menulis', icon: PenTool },
    { id: 'quiz', label: '6. Kuis Unit', icon: ClipboardCheck },
  ];

  const allVocabInSrs = unit.vocab.every((v) => savedVocabIds.has(v.id));

  return (
    <div className="animate-panel mx-auto max-w-6xl space-y-6">
      {/* Unit Header Bar */}
      <div className="rounded-xl border border-[#DFD9CB] bg-white p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToCurriculum}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D2E] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Peta Petualangan
          </button>

          <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
            <div className="flex items-center gap-0.5" title={`Bintang tahap ini: ${unitStars}/3`}>
              {[1, 2, 3].map((st) => (
                <Star
                  key={st}
                  className={`h-4 w-4 ${
                    unitStars >= st
                      ? 'fill-[#D9821E] text-[#D9821E]'
                      : 'text-[#D3CCBE]'
                  }`}
                />
              ))}
            </div>
            <span
              className="rounded px-2 py-0.5 font-bold text-white"
              style={{ backgroundColor: levelMeta.color }}
            >
              {unit.code}
            </span>
            <span className="font-semibold text-[#17211D]">{completionPct}% tuntas</span>
          </div>
        </div>

        <h1 className="mt-3 font-serif text-2xl font-semibold tracking-[-0.015em] text-[#17211D] md:text-3xl">
          {unit.titleEn}
        </h1>
        <p className="mt-1 text-sm text-[#4B5A53]">{unit.titleId}</p>

        {/* 6-Station Irodori Studio Tab Rail */}
        <div
          role="tablist"
          aria-label="Modul Unit"
          className="mt-5 flex flex-wrap gap-1.5 border-t border-[#ECE7DC] pt-4"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0F3D2E] text-white'
                    : 'bg-[#F7F5EF] text-[#32423B] hover:bg-[#EAE5D9]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: CAN-DO & GRAMMAR */}
      {activeTab === 'grammar' && (
        <div className="space-y-6">
          {/* Irodori-Style Interactive Can-Do Checklist */}
          <section className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-5 md:p-6">
            <h2 className="font-serif text-xl font-semibold text-[#17211D]">
              Target Can-Do Unit Ini (Metodologi Irodori)
            </h2>
            <p className="mt-1 text-xs text-[#4B5A53]">
              Centang setiap kemampuan di bawah begitu Anda benar-benar mampu melakukannya secara aktif.
            </p>
            <div className="mt-4 space-y-2.5">
              {unit.canDoGoals.map((goal) => {
                const checked = progress.checkedCanDoIds.includes(goal.id);
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => onToggleCanDo(goal.id)}
                    className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                      checked
                        ? 'border-[#1C6B4E] bg-[#E4F2EC]'
                        : 'border-[#DFD9CB] bg-white hover:border-[#0F3D2E]'
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        checked ? 'text-[#1C6B4E]' : 'text-[#C2B9A5]'
                      }`}
                    />
                    <div>
                      <div className="text-sm font-semibold text-[#17211D]">
                        {goal.idText}
                      </div>
                      <div className="mt-0.5 font-serif text-xs italic text-[#4B5A53]">
                        {goal.en}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Grammar Explanations */}
          {unit.grammar.map((rule) => (
            <section
              key={rule.title}
              className="rounded-xl border border-[#DFD9CB] bg-white p-6"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#17211D]">
                {rule.title}
              </h2>

              {rule.formula && (
                <div className="mt-3 rounded-lg bg-[#0F3D2E] px-4 py-3 font-mono text-xs font-medium text-[#FAF8F2] md:text-sm">
                  {rule.formula}
                </div>
              )}

              <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#32423B]">
                {rule.explanationId}
              </p>

              {/* Examples with Audio */}
              <div className="mt-5 space-y-2.5">
                {rule.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-[#EAE5D9] bg-[#FAF9F5] p-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => speakText(ex.en, progress.audio)}
                      aria-label="Putar contoh kalimat"
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0F3D2E] text-white hover:bg-[#17523F]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    <div>
                      <div className="font-serif text-base font-medium text-[#17211D]">
                        {ex.en}
                      </div>
                      <div className="mt-0.5 text-xs text-[#4B5A53]">{ex.id}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Optional Comparison Table */}
              {rule.table && (
                <div className="mt-5 overflow-x-auto rounded-lg border border-[#DFD9CB]">
                  <table className="w-full border-collapse text-left text-xs md:text-sm">
                    <thead>
                      <tr className="bg-[#EFECE3] text-[#17211D]">
                        {rule.table.headers.map((h) => (
                          <th key={h} className="border-b border-[#DFD9CB] px-3.5 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rule.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="border-b border-[#ECE7DC] last:border-b-0 odd:bg-white even:bg-[#FAF9F5]"
                        >
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3.5 py-2.5 text-[#32423B]">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Indonesian Learner Trap Box */}
              {rule.indonesianTrap && (
                <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#C8641E] bg-[#FAEDE2] p-4">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C8641E]" />
                  <div className="text-xs leading-relaxed text-[#6E3008] md:text-sm">
                    <strong className="font-semibold">
                      Jebakan Umum Penutur Indonesia:{' '}
                    </strong>
                    {rule.indonesianTrap}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: VOCABULARY & AUDIO DECK */}
      {activeTab === 'vocab' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD9CB] bg-white p-5">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#17211D]">
                Kosakata Inti Unit ({unit.vocab.length} Kata CEFR/NGSL)
              </h2>
              <p className="mt-0.5 text-xs text-[#4B5A53]">
                Klik ikon audio untuk mendengar pelafalan {progress.audio.accent === 'en-US' ? 'US' : 'UK'}, lalu tambahkan ke dek SRS agar otomatis dijadwalkan ulang sebelum lupa.
              </p>
            </div>
            <button
              type="button"
              disabled={allVocabInSrs}
              onClick={() => onAddAllUnitVocabToSrs(unit.vocab)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                allVocabInSrs
                  ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                  : 'bg-[#C8641E] text-white hover:bg-[#AE5415]'
              }`}
            >
              {allVocabInSrs ? (
                <>
                  <Check className="h-4 w-4" /> Semua Kata Sudah di SRS
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-4 w-4" /> Masukkan Semua ({unit.vocab.length}) ke Dek SRS
                </>
              )}
            </button>
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {unit.vocab.map((item) => {
              const saved = savedVocabIds.has(item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-[#DFD9CB] bg-white p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif text-xl font-bold text-[#17211D]">
                            {item.word}
                          </span>
                          <span className="font-mono text-xs text-[#C8641E]">
                            {item.ipa}
                          </span>
                          {item.readHint && (
                            <span className="rounded bg-[#FAEDE2] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#8F3F0C]">
                              Baca: {item.readHint}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2">
                          <span className="rounded bg-[#EFECE3] px-1.5 py-0.5 font-mono text-[10px] text-[#4B5A53]">
                            {item.pos}
                          </span>
                          {item.ngslBand && (
                            <span className="font-mono text-[10px] text-[#697871]">
                              {item.ngslBand}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => speakText(item.word, progress.audio)}
                          aria-label={`Putar kata ${item.word}`}
                          title="Dengar kecepatan normal"
                          className="rounded-lg bg-[#0F3D2E] p-2 text-white hover:bg-[#17523F]"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(item.word, { ...progress.audio, rate: 0.68 })
                          }
                          aria-label={`Putar pelan kata ${item.word}`}
                          title="Putar pelan (0.7x)"
                          className="rounded-lg border border-[#DFD9CB] bg-[#FAF9F5] px-2 py-2 font-mono text-[11px] font-bold text-[#8F3F0C] hover:border-[#C8641E]"
                        >
                          0.7x
                        </button>
                        <button
                          type="button"
                          disabled={saved}
                          onClick={() => onAddToSrs(item)}
                          aria-label={`Simpan ${item.word} ke SRS`}
                          className={`rounded-lg p-2 transition-colors ${
                            saved
                              ? 'bg-[#E4F2EC] text-[#1C6B4E]'
                              : 'border border-[#DFD9CB] bg-[#FAF9F5] text-[#4B5A53] hover:border-[#C8641E] hover:text-[#C8641E]'
                          }`}
                        >
                          {saved ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <BookmarkPlus className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 text-sm font-semibold text-[#0F3D2E]">
                      {item.meaningId}
                    </div>
                  </div>

                  <div className="mt-3 rounded-lg bg-[#FAF9F5] p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-serif text-sm text-[#17211D]">
                        “{item.exampleEn}”
                      </p>
                      <button
                        type="button"
                        onClick={() => speakText(item.exampleEn, progress.audio)}
                        aria-label="Putar contoh kalimat"
                        className="shrink-0 rounded p-1 text-[#0F3D2E] hover:bg-[#E7E2D6]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-[#697871]">{item.exampleId}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 3: READING & LISTENING */}
      {activeTab === 'reading' && (
        <InteractiveReader
          passage={unit.reading}
          level={unit.level}
          unitId={unit.id}
          audioSettings={progress.audio}
          savedVocabIds={savedVocabIds}
          isCompleted={progress.completedReadingIds.includes(unit.reading.id)}
          onAddToSrs={onAddToSrs}
          onCompleteReading={() => onCompleteReading(unit.reading.id)}
          onRecordMistakes={onRecordMistakes}
        />
      )}

      {/* TAB 4: SPEAKING & DICTATION */}
      {activeTab === 'speaking' && (
        <SpeakingDictationLab
          drills={unit.speaking}
          audioSettings={progress.audio}
          completedIds={progress.completedSpeakingIds}
          onCompleteDrill={onCompleteSpeaking}
        />
      )}

      {/* TAB 5: WRITING LAB */}
      {activeTab === 'writing' && (
        <WritingLab
          unitId={unit.id}
          prompt={unit.writing}
          audioSettings={progress.audio}
          isCompleted={progress.completedWritingUnitIds.includes(unit.id)}
          onSaveWriting={() => onCompleteWriting(unit.id)}
        />
      )}

      {/* TAB 6: UNIT QUIZ */}
      {activeTab === 'quiz' && (
        <div className="rounded-xl border border-[#DFD9CB] bg-white p-6">
          <QuizEngine
            questions={unit.quiz}
            audioSettings={progress.audio}
            title={`Kuis Penguasaan ${unit.code}: ${unit.titleEn}`}
            submitLabel="Periksa Kuis & Simpan Skor"
            onComplete={(res) => {
              onCompleteUnitQuiz(unit.id, res.scorePercent);
              if (res.wrongQuestions.length > 0) {
                onRecordMistakes?.(res.wrongQuestions, `Kuis ${unit.code}`);
              }
            }}
          />
        </div>
      )}

      {/* Bottom Prev / Next Campaign Stage Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD9CB] pt-5">
        {prevUnit ? (
          <button
            type="button"
            onClick={() => onOpenUnit(prevUnit.id)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DFD9CB] bg-white px-4 py-2.5 text-xs font-semibold text-[#17211D] hover:border-[#0F3D2E]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Sebelumnya: {prevUnit.code}</span>
          </button>
        ) : (
          <div />
        )}

        {nextCampaignNode && (
          nextCampaignNode.status === 'locked' ? (
            <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#C8C0AE] bg-[#FAF9F5] px-4 py-2.5 text-xs text-[#697871]">
              <Lock className="h-3.5 w-3.5" />
              <span>
                Selesaikan Bacaan atau lulus Kuis Unit (≥50%) untuk membuka{' '}
                <strong>{nextCampaignNode.code}</strong>
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (nextCampaignNode.kind === 'unit' && nextCampaignNode.unitId) {
                  onOpenUnit(nextCampaignNode.unitId);
                } else if (nextCampaignNode.kind === 'boss' && nextCampaignNode.examId) {
                  onOpenBossExam?.(nextCampaignNode.examId);
                }
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-colors ${
                nextCampaignNode.kind === 'boss'
                  ? 'bg-[#C8641E] hover:bg-[#AE5415]'
                  : 'bg-[#0F3D2E] hover:bg-[#17523F]'
              }`}
            >
              <span>
                {nextCampaignNode.kind === 'boss'
                  ? `Tantang ${nextCampaignNode.code}!`
                  : `Tahap Berikutnya: ${nextCampaignNode.code} — ${nextCampaignNode.titleEn}`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )
        )}
      </div>
    </div>
  );
};
