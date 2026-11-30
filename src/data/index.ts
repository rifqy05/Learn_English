import { LEVELS_META } from './levelsMeta';
import { FOUNDATION_UNITS } from './units-foundation';
import { ELEMENTARY_UNITS } from './units-elementary';
import { ADVANCED_UNITS } from './units-advanced';
import { PLACEMENT_EXAM, LEVEL_EXAMS } from './exams';
import type { CefrLevelId, LearningUnit, VocabItem } from '../types/curriculum';

export { LEVELS_META, PLACEMENT_EXAM, LEVEL_EXAMS };
export * from './references';

export const ALL_UNITS: LearningUnit[] = [
  ...FOUNDATION_UNITS,
  ...ELEMENTARY_UNITS,
  ...ADVANCED_UNITS,
];

export const ALL_VOCAB: VocabItem[] = ALL_UNITS.flatMap((u) => u.vocab);

export function getUnitsByLevel(level: CefrLevelId): LearningUnit[] {
  return ALL_UNITS.filter((u) => u.level === level);
}

export function getUnitById(id: string): LearningUnit | undefined {
  return ALL_UNITS.find((u) => u.id === id);
}

export function getLevelMeta(level: CefrLevelId) {
  return LEVELS_META.find((l) => l.id === level) || LEVELS_META[0];
}

export function findLocalWordEntry(rawWord: string): {
  word: string;
  ipa?: string;
  pos?: string;
  meaningId: string;
  exampleEn?: string;
  exampleId?: string;
  vocabItem?: VocabItem;
} | null {
  const clean = rawWord.toLowerCase().replace(/[^a-z'-]/g, '');
  if (!clean) return null;

  const exactVocab = ALL_VOCAB.find(
    (v) => v.word.toLowerCase() === clean || v.word.toLowerCase().replace(/s$|ed$|ing$/, '') === clean
  );
  if (exactVocab) {
    return {
      word: exactVocab.word,
      ipa: exactVocab.ipa,
      pos: exactVocab.pos,
      meaningId: exactVocab.meaningId,
      exampleEn: exactVocab.exampleEn,
      exampleId: exactVocab.exampleId,
      vocabItem: exactVocab,
    };
  }

  // Search across all reading glossaries
  for (const unit of ALL_UNITS) {
    const entry = unit.reading.glossary[clean];
    if (entry) {
      return {
        word: clean,
        ipa: entry.ipa,
        pos: entry.pos,
        meaningId: entry.id,
      };
    }
  }

  return null;
}
