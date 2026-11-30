import React, { Suspense, lazy } from 'react';
import {
  ALL_UNITS,
  ALL_VOCAB,
  getUnitById,
  PLACEMENT_EXAM,
} from './data';
import type { DayPlanStep } from './data/beginnerStudio';
import type {
  AudioSettings,
  CefrLevelId,
  ExamAttempt,
  MinedSentenceRecord,
  QuizQuestion,
  UserProgress,
  VocabItem,
} from './types/curriculum';
import {
  createInitialSrsCard,
  getTodayIso,
  isCardDue,
  reviewSrsCard,
  type SrsQuality,
} from './utils/srs';
import {
  exportProgressJson,
  loadProgress,
  parseImportedProgress,
  saveProgress,
} from './utils/storage';
import { SidebarNav, type ActiveRoute } from './components/SidebarNav';
import { DashboardView } from './components/DashboardView';
import { CurriculumView } from './components/CurriculumView';
import type { RefTab } from './components/ReferenceLabView';
import type { ZeroTab } from './components/ZeroStarterView';

// Code-split heavy studios for instant first paint & lean chunks
const ZeroStarterView = lazy(() =>
  import('./components/ZeroStarterView').then((m) => ({ default: m.ZeroStarterView }))
);
const RoleplayView = lazy(() =>
  import('./components/RoleplayView').then((m) => ({ default: m.RoleplayView }))
);
const RealFastEnglishView = lazy(() =>
  import('./components/RealFastEnglishView').then((m) => ({ default: m.RealFastEnglishView }))
);
const MistakeBankView = lazy(() =>
  import('./components/MistakeBankView').then((m) => ({ default: m.MistakeBankView }))
);
const AiTutorView = lazy(() =>
  import('./components/AiTutorView').then((m) => ({ default: m.AiTutorView }))
);
const UnitWorkspace = lazy(() =>
  import('./components/UnitWorkspace').then((m) => ({ default: m.UnitWorkspace }))
);
const NgslVaultView = lazy(() =>
  import('./components/NgslVaultView').then((m) => ({ default: m.NgslVaultView }))
);
const FluencyGymView = lazy(() =>
  import('./components/FluencyGymView').then((m) => ({ default: m.FluencyGymView }))
);
const SrsReviewView = lazy(() =>
  import('./components/SrsReviewView').then((m) => ({ default: m.SrsReviewView }))
);
const ExamCenterView = lazy(() =>
  import('./components/ExamCenterView').then((m) => ({ default: m.ExamCenterView }))
);
const IeltsToeflView = lazy(() =>
  import('./components/IeltsToeflView').then((m) => ({ default: m.IeltsToeflView }))
);
const ReferenceLabView = lazy(() =>
  import('./components/ReferenceLabView').then((m) => ({ default: m.ReferenceLabView }))
);

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function RouteLoadingFallback() {
  return (
    <div className="mx-auto max-w-6xl rounded-xl border border-[#DFD9CB] bg-white p-10 text-center">
      <div className="font-serif text-lg font-semibold text-[#17211D]">
        Memuat ruang belajar...
      </div>
      <div className="mt-1 text-xs text-[#697871]">
        Menyiapkan materi, korpus, dan mesin audio.
      </div>
    </div>
  );
}

export function App() {
  const [progress, setProgress] = React.useState<UserProgress>(() => loadProgress());
  const [route, setRoute] = React.useState<ActiveRoute>('dashboard');
  const [selectedLevel, setSelectedLevel] = React.useState<CefrLevelId>('Pre-A1');
  const [activeUnitId, setActiveUnitId] = React.useState<string>(ALL_UNITS[0].id);
  const [pendingExamId, setPendingExamId] = React.useState<string | null>(null);
  const [refTab, setRefTab] = React.useState<RefTab>('sources');
  const [zeroTab, setZeroTab] = React.useState<ZeroTab>('plan30');
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const [timerRunning, setTimerRunning] = React.useState(true);
  const [deferredInstallPrompt, setDeferredInstallPrompt] =
    React.useState<BeforeInstallPromptEvent | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);

  const showToast = React.useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  React.useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Listen for PWA install capability
  React.useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPwa = async () => {
    if (!deferredInstallPrompt) return;
    await deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      showToast('VerbaPath berhasil dipasang di perangkat Anda!');
    }
    setDeferredInstallPrompt(null);
  };

  // Real active study timer: increments 1 minute every 60s when tab visible & running
  React.useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const today = getTodayIso();
      setProgress((prev) => {
        const nextMin = prev.dailyMinutesToday + 1;
        return {
          ...prev,
          dailyMinutesToday: nextMin,
          dailyActivityLog: {
            ...(prev.dailyActivityLog || {}),
            [today]: Math.max(nextMin, (prev.dailyActivityLog?.[today] || 0) + 1),
          },
        };
      });
    }, 60000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  // Seed initial Pre-A1 starter words on very first visit so SRS isn't empty on day 1
  React.useEffect(() => {
    if (Object.keys(progress.srsCards).length === 0 && progress.xp === 0) {
      const starter = ALL_VOCAB.filter((v) => v.unitId === 'pre-a1-u1').slice(0, 6);
      const seeded: UserProgress['srsCards'] = {};
      for (const item of starter) {
        seeded[item.id] = createInitialSrsCard(item.id);
      }
      setProgress((prev) =>
        Object.keys(prev.srsCards).length === 0
          ? { ...prev, srsCards: seeded }
          : prev
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const savedVocabIds = React.useMemo(
    () => new Set(Object.keys(progress.srsCards)),
    [progress.srsCards]
  );

  const dueSrsCount = React.useMemo(
    () => Object.values(progress.srsCards).filter((c) => isCardDue(c)).length,
    [progress.srsCards]
  );

  const passedExamsCount = React.useMemo(() => {
    const passedSet = new Set(
      progress.examAttempts
        .filter((a) => a.passed && a.examId !== PLACEMENT_EXAM.id)
        .map((a) => a.examId)
    );
    return passedSet.size;
  }, [progress.examAttempts]);

  const handleOpenUnit = (unitId: string) => {
    const u = getUnitById(unitId);
    if (!u) return;
    setActiveUnitId(u.id);
    setSelectedLevel(u.level);
    setRoute('unit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextRoute: ActiveRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchPlanAction = (step: DayPlanStep) => {
    if (step.targetUnitId) {
      handleOpenUnit(step.targetUnitId);
      return;
    }
    if (step.targetRoute === 'zero-start' && step.targetZeroTab) {
      setZeroTab(step.targetZeroTab);
    }
    handleNavigate(step.targetRoute);
  };

  const handleToggleBeginnerMode = () => {
    setProgress((prev) => {
      const next = !prev.beginnerMode;
      showToast(
        next
          ? 'Mode Pemula Nol aktif — menu diringkas khusus langkah dasar 30 hari.'
          : 'Mode Lengkap aktif — seluruh studio hingga C2 & IELTS terbuka.'
      );
      return { ...prev, beginnerMode: next };
    });
  };

  const handleTogglePlanDay = (day: number) => {
    setProgress((prev) => {
      const list = prev.completedPlanDays || [];
      const exists = list.includes(day);
      return {
        ...prev,
        completedPlanDays: exists ? list.filter((d) => d !== day) : [...list, day],
        xp: exists ? prev.xp : prev.xp + 20,
      };
    });
  };

  const handleCompleteRoleplay = (scenarioId: string) => {
    setProgress((prev) => {
      const list = prev.completedRoleplayIds || [];
      const already = list.includes(scenarioId);
      return {
        ...prev,
        completedRoleplayIds: already ? list : [...list, scenarioId],
        xp: prev.xp + 35,
      };
    });
    showToast('Simulasi roleplay tuntas! (+35 XP)');
  };

  const handleRecordMistakes = React.useCallback(
    (wrongQuestions: QuizQuestion[], sourceLabel: string) => {
      if (wrongQuestions.length === 0) return;
      const today = getTodayIso();
      setProgress((prev) => {
        const existing = [...(prev.mistakeBank || [])];
        for (const q of wrongQuestions) {
          const idx = existing.findIndex((m) => m.question.id === q.id);
          if (idx >= 0) {
            existing[idx] = {
              ...existing[idx],
              missCount: existing[idx].missCount + 1,
              lastMissedDate: today,
            };
          } else {
            existing.unshift({
              question: q,
              sourceLabel,
              missCount: 1,
              lastMissedDate: today,
            });
          }
        }
        return { ...prev, mistakeBank: existing };
      });
      showToast(
        `${wrongQuestions.length} soal salah otomatis masuk ke Bank Kesalahan untuk diulang.`
      );
    },
    [showToast]
  );

  const handleResolveMistakes = (questionIds: string[]) => {
    const idSet = new Set(questionIds);
    setProgress((prev) => ({
      ...prev,
      mistakeBank: (prev.mistakeBank || []).filter((m) => !idSet.has(m.question.id)),
      xp: prev.xp + questionIds.length * 15,
    }));
    showToast(`${questionIds.length} soal salah berhasil ditaklukkan (+${questionIds.length * 15} XP)!`);
  };

  const handleDeleteMistake = (questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakeBank: (prev.mistakeBank || []).filter((m) => m.question.id !== questionId),
    }));
  };

  const handleClearAllMistakes = () => {
    setProgress((prev) => ({ ...prev, mistakeBank: [] }));
    showToast('Bank Kesalahan telah dibersihkan.');
  };

  const handleUpdateAudio = (audio: AudioSettings) => {
    setProgress((prev) => ({ ...prev, audio }));
  };

  const handleGainXp = React.useCallback(
    (xp: number, message?: string) => {
      setProgress((prev) => ({ ...prev, xp: prev.xp + xp }));
      if (message) showToast(message);
    },
    [showToast]
  );

  const handleToggleCanDo = (canDoId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedCanDoIds.includes(canDoId);
      const checkedCanDoIds = exists
        ? prev.checkedCanDoIds.filter((id) => id !== canDoId)
        : [...prev.checkedCanDoIds, canDoId];
      return {
        ...prev,
        checkedCanDoIds,
        xp: exists ? prev.xp : prev.xp + 10,
      };
    });
  };

  const handleToggleKnownNgsl = (headword: string) => {
    setProgress((prev) => {
      const list = prev.knownNgslWords || [];
      const exists = list.includes(headword);
      const knownNgslWords = exists
        ? list.filter((w) => w !== headword)
        : [...list, headword];
      return {
        ...prev,
        knownNgslWords,
        xp: exists ? prev.xp : prev.xp + 3,
      };
    });
  };

  const handleAddToSrs = (item: VocabItem) => {
    setProgress((prev) => {
      if (prev.srsCards[item.id]) return prev;
      const isBuiltIn = ALL_VOCAB.some((v) => v.id === item.id);
      const savedCustomWords = isBuiltIn
        ? prev.savedCustomWords
        : prev.savedCustomWords.some((w) => w.id === item.id)
        ? prev.savedCustomWords
        : [...prev.savedCustomWords, item];
      return {
        ...prev,
        srsCards: {
          ...prev.srsCards,
          [item.id]: createInitialSrsCard(item.id),
        },
        savedCustomWords,
        xp: prev.xp + 5,
      };
    });
    showToast(`"${item.word.slice(0, 36)}" ditambahkan ke dek Kartu Memori SRS.`);
  };

  const handleBulkAddToSrs = (items: VocabItem[]) => {
    setProgress((prev) => {
      const nextCards = { ...prev.srsCards };
      const nextCustom = [...prev.savedCustomWords];
      let added = 0;
      for (const item of items) {
        if (!nextCards[item.id]) {
          nextCards[item.id] = createInitialSrsCard(item.id);
          added += 1;
          const isBuiltIn = ALL_VOCAB.some((v) => v.id === item.id);
          if (!isBuiltIn && !nextCustom.some((w) => w.id === item.id)) {
            nextCustom.push(item);
          }
        }
      }
      if (added === 0) return prev;
      return {
        ...prev,
        srsCards: nextCards,
        savedCustomWords: nextCustom,
        xp: prev.xp + added * 2,
      };
    });
    showToast(`${items.length} kata baru dimuat ke dek Kartu Memori SRS.`);
  };

  const handleEnrollLevelVocab = (level: CefrLevelId) => {
    const items = ALL_VOCAB.filter((v) => v.level === level);
    handleBulkAddToSrs(items);
  };

  const handleReviewSrsCard = (vocabId: string, quality: SrsQuality) => {
    setProgress((prev) => {
      const existing = prev.srsCards[vocabId];
      if (!existing) return prev;
      return {
        ...prev,
        srsCards: {
          ...prev.srsCards,
          [vocabId]: reviewSrsCard(existing, quality),
        },
        xp: prev.xp + (quality >= 3 ? 8 : 3),
      };
    });
  };

  const handleAddMinedSentence = (item: MinedSentenceRecord) => {
    setProgress((prev) => ({
      ...prev,
      minedSentences: [item, ...(prev.minedSentences || [])],
    }));
  };

  const handleDeleteMinedSentence = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      minedSentences: (prev.minedSentences || []).filter((m) => m.id !== id),
    }));
  };

  const handleCompleteReading = (readingId: string) => {
    setProgress((prev) => {
      if (prev.completedReadingIds.includes(readingId)) return prev;
      return {
        ...prev,
        completedReadingIds: [...prev.completedReadingIds, readingId],
        xp: prev.xp + 30,
      };
    });
    showToast('Pemahaman bacaan dicatat (+30 XP)!');
  };

  const handleCompleteSpeaking = (drillId: string) => {
    setProgress((prev) => {
      if (prev.completedSpeakingIds.includes(drillId)) return prev;
      return {
        ...prev,
        completedSpeakingIds: [...prev.completedSpeakingIds, drillId],
        xp: prev.xp + 15,
      };
    });
  };

  const handleCompleteWriting = (unitId: string) => {
    setProgress((prev) => {
      const already = prev.completedWritingUnitIds.includes(unitId);
      return {
        ...prev,
        completedWritingUnitIds: already
          ? prev.completedWritingUnitIds
          : [...prev.completedWritingUnitIds, unitId],
        xp: already ? prev.xp : prev.xp + 25,
      };
    });
  };

  const handleCompleteUnitQuiz = (unitId: string, scorePercent: number) => {
    setProgress((prev) => {
      const bestPrev = prev.unitQuizScores[unitId] ?? 0;
      return {
        ...prev,
        unitQuizScores: {
          ...prev.unitQuizScores,
          [unitId]: Math.max(bestPrev, scorePercent),
        },
        xp: prev.xp + Math.round(scorePercent * 0.4),
      };
    });
  };

  const handleRecordExamAttempt = (attempt: ExamAttempt) => {
    setProgress((prev) => ({
      ...prev,
      examAttempts: [...prev.examAttempts, attempt],
      placementLevel: attempt.estimatedLevel ?? prev.placementLevel,
      xp: prev.xp + (attempt.passed ? 80 : 25),
    }));
  };

  const handleExportBackup = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `verbapath-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Cadangan progres belajar (.json) berhasil diunduh.');
  };

  const handleImportBackup = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedProgress(String(reader.result || ''));
      if (!parsed) {
        showToast('Berkas tidak valid. Gunakan berkas backup JSON dari VerbaPath.');
        return;
      }
      setProgress(parsed);
      showToast('Progres belajar berhasil dipulihkan!');
    };
    reader.readAsText(file);
  };

  const currentUnit = getUnitById(activeUnitId) || ALL_UNITS[0];

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#17211D]">
      <SidebarNav
        activeRoute={route}
        onNavigate={handleNavigate}
        progress={progress}
        dueSrsCount={dueSrsCount}
        passedExamsCount={passedExamsCount}
        canInstallPwa={Boolean(deferredInstallPrompt)}
        onInstallPwa={handleInstallPwa}
        timerRunning={timerRunning}
        onToggleTimer={() => setTimerRunning((v) => !v)}
        onToggleBeginnerMode={handleToggleBeginnerMode}
        onUpdateAudio={handleUpdateAudio}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
        mobileOpen={mobileNavOpen}
        onToggleMobile={() => setMobileNavOpen((v) => !v)}
      />

      <main className="min-h-screen px-4 py-6 sm:px-6 lg:ml-68 lg:px-10 lg:py-8">
        {route === 'dashboard' && (
          <DashboardView
            progress={progress}
            dueSrsCount={dueSrsCount}
            totalSrsCount={Object.keys(progress.srsCards).length}
            onOpenUnit={handleOpenUnit}
            onNavigate={handleNavigate}
            onOpenReferenceTab={(tab) => {
              setRefTab(tab);
              handleNavigate('references');
            }}
            onStartPlacement={() => {
              setPendingExamId(PLACEMENT_EXAM.id);
              setRoute('exams');
            }}
            onSelectLevel={(lvl) => setSelectedLevel(lvl)}
          />
        )}

        {route === 'curriculum' && (
          <CurriculumView
            selectedLevel={selectedLevel}
            onSelectLevel={setSelectedLevel}
            onOpenUnit={handleOpenUnit}
            onOpenExamForLevel={(lvl) => {
              setPendingExamId(`exam-${lvl.toLowerCase()}`);
              setRoute('exams');
            }}
            progress={progress}
          />
        )}

        <Suspense fallback={<RouteLoadingFallback />}>
          {route === 'zero-start' && (
            <ZeroStarterView
              audioSettings={progress.audio}
              completedPlanDays={progress.completedPlanDays || []}
              savedVocabIds={savedVocabIds}
              initialTab={zeroTab}
              onTogglePlanDay={handleTogglePlanDay}
              onLaunchPlanAction={handleLaunchPlanAction}
              onAddPhraseToSrs={handleAddToSrs}
              onGainXp={handleGainXp}
            />
          )}

          {route === 'roleplay' && (
            <RoleplayView
              audioSettings={progress.audio}
              completedScenarioIds={progress.completedRoleplayIds || []}
              onCompleteScenario={handleCompleteRoleplay}
            />
          )}

          {route === 'real-fast' && (
            <RealFastEnglishView
              audioSettings={progress.audio}
              savedVocabIds={savedVocabIds}
              onAddToSrs={handleAddToSrs}
              onGainXp={handleGainXp}
            />
          )}

          {route === 'mistakes' && (
            <MistakeBankView
              mistakes={progress.mistakeBank || []}
              audioSettings={progress.audio}
              onResolveMistakes={handleResolveMistakes}
              onDeleteMistake={handleDeleteMistake}
              onClearAllMistakes={handleClearAllMistakes}
            />
          )}

          {route === 'ai-tutor' && (
            <AiTutorView
              audioSettings={progress.audio}
              onGainXp={handleGainXp}
            />
          )}

          {route === 'unit' && (
            <UnitWorkspace
              unit={currentUnit}
              progress={progress}
              savedVocabIds={savedVocabIds}
              onBackToCurriculum={() => setRoute('curriculum')}
              onOpenUnit={handleOpenUnit}
              onToggleCanDo={handleToggleCanDo}
              onAddToSrs={handleAddToSrs}
              onAddAllUnitVocabToSrs={handleBulkAddToSrs}
              onCompleteReading={handleCompleteReading}
              onCompleteSpeaking={handleCompleteSpeaking}
              onCompleteWriting={handleCompleteWriting}
              onCompleteUnitQuiz={handleCompleteUnitQuiz}
              onRecordMistakes={handleRecordMistakes}
            />
          )}

          {route === 'ngsl' && (
            <NgslVaultView
              audioSettings={progress.audio}
              savedVocabIds={savedVocabIds}
              knownNgslWords={progress.knownNgslWords || []}
              onToggleKnownNgsl={handleToggleKnownNgsl}
              onAddToSrs={handleAddToSrs}
              onBulkAddToSrs={handleBulkAddToSrs}
            />
          )}

          {route === 'fluency' && (
            <FluencyGymView
              audioSettings={progress.audio}
              minedSentences={progress.minedSentences || []}
              onAddMinedSentence={handleAddMinedSentence}
              onDeleteMinedSentence={handleDeleteMinedSentence}
              onSendSentenceToSrs={handleAddToSrs}
              onGainXp={handleGainXp}
            />
          )}

          {route === 'srs' && (
            <SrsReviewView
              srsCards={progress.srsCards}
              savedCustomWords={progress.savedCustomWords}
              audioSettings={progress.audio}
              onReviewCard={handleReviewSrsCard}
              onEnrollLevelVocab={handleEnrollLevelVocab}
            />
          )}

          {route === 'exams' && (
            <ExamCenterView
              audioSettings={progress.audio}
              examAttempts={progress.examAttempts}
              placementLevel={progress.placementLevel}
              initialExamId={pendingExamId}
              onClearInitialExam={() => setPendingExamId(null)}
              onRecordExamAttempt={handleRecordExamAttempt}
              onRecordMistakes={handleRecordMistakes}
              onJumpToLevel={(lvl) => {
                setSelectedLevel(lvl);
                setRoute('curriculum');
              }}
            />
          )}

          {route === 'ielts-toefl' && (
            <IeltsToeflView
              audioSettings={progress.audio}
              onGainXp={handleGainXp}
              onRecordMistakes={handleRecordMistakes}
            />
          )}

          {route === 'references' && (
            <ReferenceLabView audioSettings={progress.audio} initialTab={refTab} />
          )}
        </Suspense>
      </main>

      {toast && (
        <div
          role="status"
          className="animate-panel fixed right-5 bottom-5 z-50 rounded-lg border border-[#0F3D2E] bg-[#0F3D2E] px-4 py-3 text-xs font-semibold text-[#FAF8F2] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
