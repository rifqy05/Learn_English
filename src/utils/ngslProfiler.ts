import rawCorpus from '../data/ngslCorpus.json';

export type CorpusBand = 'NGSL-1' | 'NGSL-2' | 'NGSL-3' | 'NAWL';

export interface CorpusWordEntry {
  rank: number;
  headword: string;
  band: CorpusBand;
  forms: string[];
  cefrHint: 'A1' | 'A2' | 'B1' | 'B2-C1';
}

interface RawCorpusShape {
  ngsl: {
    '1000': Record<string, string[]>;
    '2000': Record<string, string[]>;
    '3000': Record<string, string[]>;
  };
  nawl: Record<string, string[]>;
}

const typedCorpus = rawCorpus as unknown as RawCorpusShape;

let cachedEntries: CorpusWordEntry[] | null = null;
let cachedLookup: Map<string, CorpusWordEntry> | null = null;

export function getCorpusEntries(): CorpusWordEntry[] {
  if (cachedEntries) return cachedEntries;
  const list: CorpusWordEntry[] = [];
  let rank = 1;

  const bandSpecs: {
    key: '1000' | '2000' | '3000';
    band: CorpusBand;
    cefrHint: 'A1' | 'A2' | 'B1';
  }[] = [
    { key: '1000', band: 'NGSL-1', cefrHint: 'A1' },
    { key: '2000', band: 'NGSL-2', cefrHint: 'A2' },
    { key: '3000', band: 'NGSL-3', cefrHint: 'B1' },
  ];

  for (const spec of bandSpecs) {
    const obj = typedCorpus.ngsl[spec.key];
    for (const [headword, forms] of Object.entries(obj)) {
      list.push({
        rank: rank++,
        headword,
        band: spec.band,
        forms,
        cefrHint: spec.cefrHint,
      });
    }
  }

  let nawlRank = 1;
  for (const [headword, forms] of Object.entries(typedCorpus.nawl)) {
    list.push({
      rank: nawlRank++,
      headword,
      band: 'NAWL',
      forms,
      cefrHint: 'B2-C1',
    });
  }

  cachedEntries = list;
  return list;
}

export function getCorpusLookup(): Map<string, CorpusWordEntry> {
  if (cachedLookup) return cachedLookup;
  const map = new Map<string, CorpusWordEntry>();
  for (const entry of getCorpusEntries()) {
    const hw = entry.headword.toLowerCase();
    if (!map.has(hw)) map.set(hw, entry);
    for (const f of entry.forms) {
      const fl = f.toLowerCase();
      if (!map.has(fl)) map.set(fl, entry);
    }
  }
  cachedLookup = map;
  return map;
}

export interface ProfiledToken {
  raw: string;
  clean: string;
  band: CorpusBand | 'OFF-LIST' | 'PUNCT';
  headword?: string;
}

export interface TextProfileResult {
  totalWords: number;
  counts: {
    'NGSL-1': number;
    'NGSL-2': number;
    'NGSL-3': number;
    NAWL: number;
    'OFF-LIST': number;
  };
  ngslPercent: number;
  ngslPlusNawlPercent: number;
  offListUnique: string[];
  nawlUnique: string[];
  tokens: ProfiledToken[];
}

export function profileEnglishText(text: string): TextProfileResult {
  const lookup = getCorpusLookup();
  const rawPieces = text.split(/([A-Za-z]+(?:'[A-Za-z]+)?)/g);

  const counts = {
    'NGSL-1': 0,
    'NGSL-2': 0,
    'NGSL-3': 0,
    NAWL: 0,
    'OFF-LIST': 0,
  };
  const offListSet = new Set<string>();
  const nawlSet = new Set<string>();
  const tokens: ProfiledToken[] = [];
  let totalWords = 0;

  for (const piece of rawPieces) {
    if (!piece) continue;
    if (!/^[A-Za-z]+(?:'[A-Za-z]+)?$/.test(piece)) {
      tokens.push({ raw: piece, clean: '', band: 'PUNCT' });
      continue;
    }

    totalWords += 1;
    const clean = piece.toLowerCase();
    const basePart = clean.split("'")[0];
    const hit = lookup.get(clean) || lookup.get(basePart);

    if (hit) {
      counts[hit.band] += 1;
      if (hit.band === 'NAWL') nawlSet.add(hit.headword);
      tokens.push({
        raw: piece,
        clean,
        band: hit.band,
        headword: hit.headword,
      });
    } else {
      counts['OFF-LIST'] += 1;
      if (clean.length >= 3) offListSet.add(clean);
      tokens.push({
        raw: piece,
        clean,
        band: 'OFF-LIST',
      });
    }
  }

  const ngslSum = counts['NGSL-1'] + counts['NGSL-2'] + counts['NGSL-3'];
  const ngslPercent =
    totalWords === 0 ? 0 : Number(((ngslSum / totalWords) * 100).toFixed(1));
  const ngslPlusNawlPercent =
    totalWords === 0
      ? 0
      : Number((((ngslSum + counts.NAWL) / totalWords) * 100).toFixed(1));

  return {
    totalWords,
    counts,
    ngslPercent,
    ngslPlusNawlPercent,
    offListUnique: Array.from(offListSet).slice(0, 40),
    nawlUnique: Array.from(nawlSet).slice(0, 40),
    tokens,
  };
}
