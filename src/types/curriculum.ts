export type CefrLevelId = 'Pre-A1' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface LevelMeta {
  id: CefrLevelId;
  order: number;
  title: string;
  indonesianTitle: string;
  irodoriParallel: string;
  vocabTarget: string;
  studyHoursEstimate: string;
  color: string;
  softBg: string;
  summary: string;
  canDoHeadline: string;
  recommendedResources: {
    name: string;
    role: string;
    url: string;
    howToUse: string;
  }[];
}

export interface GrammarRule {
  title: string;
  formula?: string;
  explanationId: string;
  examples: {
    en: string;
    id: string;
    highlight?: string;
  }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  indonesianTrap?: string;
}

export interface VocabItem {
  id: string;
  word: string;
  ipa: string;
  readHint?: string;
  pos: string;
  meaningId: string;
  exampleEn: string;
  exampleId: string;
  level: CefrLevelId;
  unitId: string;
  ngslBand?: string;
}

export interface ReadingSentence {
  en: string;
  id: string;
  readHint?: string;
  speaker?: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  genre: string;
  estimatedMinutes: number;
  contextId: string;
  sentences: ReadingSentence[];
  glossary: Record<string, { ipa?: string; pos: string; id: string; note?: string }>;
  comprehension: QuizQuestion[];
}

export interface SpeakingDrill {
  id: string;
  promptId: string;
  targetEn: string;
  ipaHint: string;
  pronunciationTipId: string;
}

export interface WritingPrompt {
  title: string;
  scenarioId: string;
  targetWordsMin: number;
  checklistId: string[];
  modelAnswerEn: string;
  keyPhrases: string[];
}

export type QuizQuestionType =
  | 'mcq'
  | 'fill'
  | 'scramble'
  | 'listening'
  | 'error-spot';

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  skill: 'grammar' | 'vocabulary' | 'reading' | 'listening';
  level?: CefrLevelId;
  prompt: string;
  contextEn?: string;
  audioText?: string;
  options?: string[];
  answer: string;
  acceptedAnswers?: string[];
  scrambleWords?: string[];
  explanationId: string;
}

export interface LearningUnit {
  id: string;
  code: string;
  level: CefrLevelId;
  titleEn: string;
  titleId: string;
  estimatedMinutes: number;
  canDoGoals: {
    id: string;
    en: string;
    idText: string;
  }[];
  grammar: GrammarRule[];
  vocab: VocabItem[];
  reading: ReadingPassage;
  speaking: SpeakingDrill[];
  writing: WritingPrompt;
  quiz: QuizQuestion[];
}

export interface ExamDefinition {
  id: string;
  level: CefrLevelId | 'Placement';
  title: string;
  subtitleId: string;
  durationMinutes: number;
  passScorePercent: number;
  readingPassage?: {
    title: string;
    paragraphs: string[];
  };
  questions: QuizQuestion[];
}

export interface SrsCardState {
  vocabId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueDate: string; // ISO date YYYY-MM-DD
  lastReviewed?: string;
}

export interface ExamAttempt {
  examId: string;
  scorePercent: number;
  passed: boolean;
  date: string;
  skillBreakdown: Record<string, { correct: number; total: number }>;
  estimatedLevel?: CefrLevelId;
}

export interface AudioSettings {
  accent: 'en-US' | 'en-GB';
  rate: number;
}

export interface MinedSentenceRecord {
  id: string;
  en: string;
  idNote: string;
  sourceTag: string;
  createdAt: string;
}

export interface MistakeRecord {
  question: QuizQuestion;
  sourceLabel: string;
  missCount: number;
  lastMissedDate: string;
}

export interface ResumeCheckpoint {
  route: string;
  unitId?: string;
  unitTab?: 'grammar' | 'vocab' | 'reading' | 'speaking' | 'writing' | 'quiz';
  updatedAt: string;
}

export interface UserProgress {
  checkedCanDoIds: string[];
  completedReadingIds: string[];
  completedSpeakingIds: string[];
  completedWritingUnitIds: string[];
  unitQuizScores: Record<string, number>;
  examAttempts: ExamAttempt[];
  srsCards: Record<string, SrsCardState>;
  savedCustomWords: VocabItem[];
  knownNgslWords: string[];
  minedSentences: MinedSentenceRecord[];
  mistakeBank: MistakeRecord[];
  completedPlanDays: number[];
  completedRoleplayIds: string[];
  masteredBeginnerWords: string[];
  arcadeRoundsCompleted: number;
  arcadeBestCombo: number;
  claimedDailyQuestIds: Record<string, string[]>;
  lastResumeCheckpoint?: ResumeCheckpoint;
  sandboxUnlockAll: boolean;
  sfxEnabled: boolean;
  beginnerMode: boolean;
  dailyActivityLog: Record<string, number>; // YYYY-MM-DD -> minutes studied
  dailyGoalMinutes: number;
  placementLevel?: CefrLevelId;
  xp: number;
  streakDays: number;
  lastStudyDate: string;
  dailyMinutesToday: number;
  audio: AudioSettings;
}
