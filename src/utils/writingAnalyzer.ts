export interface WritingIssue {
  matched: string;
  suggestion: string;
  reasonId: string;
}

export interface WritingAnalysis {
  wordCount: number;
  sentenceCount: number;
  avgWordsPerSentence: number;
  uniqueWordRatio: number;
  detectedConnectors: string[];
  issues: WritingIssue[];
  estimatedBandHint: string;
}

const INDONESIAN_INTERFERENCE_RULES: {
  regex: RegExp;
  suggestion: string;
  reasonId: string;
}[] = [
  {
    regex: /\b(i am|i'm|we are|they are|he is|she is)\s+agree\b/gi,
    suggestion: 'I agree / She agrees',
    reasonId: 'Kata "agree" sudah berupa kata kerja (verb), tidak perlu "to be" (am/is/are).',
  },
  {
    regex: /\bdiscuss\s+about\b/gi,
    suggestion: 'discuss [topik] (tanpa about)',
    reasonId: '"Discuss" bersifat transitif: langsung diikuti objek, tidak pakai "about".',
  },
  {
    regex: /\bdepend\s+with\b/gi,
    suggestion: 'depend on',
    reasonId: 'Kolokasi yang benar adalah "depend on" (bukan "depend with").',
  },
  {
    regex: /\bmore\s+better\b/gi,
    suggestion: 'much better / better',
    reasonId: '"Better" sudah bentuk komparatif. Hindari double comparative "more better".',
  },
  {
    regex: /\b(informations|advices|equipments|furnitures|homeworks)\b/gi,
    suggestion: 'information / advice / equipment / furniture / homework',
    reasonId: 'Kata benda tidak dapat dihitung (uncountable) tidak boleh ditambah akhiran -s.',
  },
  {
    regex: /\b(he|she|it)\s+don't\b/gi,
    suggestion: "he/she/it doesn't",
    reasonId: 'Subjek tunggal orang ketiga (he/she/it) menggunakan "doesn\'t", bukan "don\'t".',
  },
  {
    regex: /\b(i|you|we|they)\s+doesn't\b/gi,
    suggestion: "I/you/we/they don't",
    reasonId: 'Subjek I/you/we/they menggunakan "don\'t".',
  },
  {
    regex: /\bvery\s+like\b/gi,
    suggestion: 'really like / like ... very much',
    reasonId: 'Dalam bahasa Inggris, "very" tidak diletakkan sebelum kata kerja "like".',
  },
  {
    regex: /\bexplain\s+me\b/gi,
    suggestion: 'explain to me',
    reasonId: 'Gunakan preposisi "to": "explain something to me".',
  },
  {
    regex: /\bmarried\s+with\b/gi,
    suggestion: 'married to',
    reasonId: 'Kolokasi alami adalah "married to someone", bukan "married with".',
  },
  {
    regex: /\bcan\s+to\s+\w+/gi,
    suggestion: 'can + Verb 1 (tanpa "to")',
    reasonId: 'Setelah modal verb (can, should, must, will), langsung pakai kata kerja dasar tanpa "to".',
  },
  {
    regex: /\breturn\s+back\b/gi,
    suggestion: 'return / go back',
    reasonId: '"Return" sudah berarti kembali; tambahan "back" berlebihan (redundan).',
  },
  {
    regex: /\baccording\s+to\s+me\b/gi,
    suggestion: 'in my opinion / from my perspective',
    reasonId: 'Penutur asli memakai "in my opinion", bukan "according to me".',
  },
];

const DISCOURSE_CONNECTORS = [
  'however',
  'therefore',
  'moreover',
  'furthermore',
  'although',
  'whereas',
  'consequently',
  'nevertheless',
  'for example',
  'for instance',
  'in addition',
  'in contrast',
  'as a result',
  'on the other hand',
  'firstly',
  'secondly',
  'finally',
  'because',
  'since',
  'while',
  'despite',
  'albeit',
  'nonetheless',
];

export function analyzeWriting(text: string): WritingAnalysis {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      wordCount: 0,
      sentenceCount: 0,
      avgWordsPerSentence: 0,
      uniqueWordRatio: 0,
      detectedConnectors: [],
      issues: [],
      estimatedBandHint: 'Mulai menulis untuk melihat analisis otomatis.',
    };
  }

  const words = trimmed.match(/[A-Za-z0-9'-]+/g) || [];
  const sentences = trimmed
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const lowerWords = words.map((w) => w.toLowerCase());
  const uniqueCount = new Set(lowerWords).size;
  const wordCount = words.length;
  const sentenceCount = Math.max(1, sentences.length);
  const avgWordsPerSentence = Number((wordCount / sentenceCount).toFixed(1));
  const uniqueWordRatio = wordCount > 0 ? Math.round((uniqueCount / wordCount) * 100) : 0;

  const lowerFull = trimmed.toLowerCase();
  const detectedConnectors = DISCOURSE_CONNECTORS.filter((c) => {
    const escaped = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(lowerFull);
  });

  const issues: WritingIssue[] = [];
  for (const rule of INDONESIAN_INTERFERENCE_RULES) {
    const matches = trimmed.match(rule.regex);
    if (matches) {
      for (const m of matches) {
        issues.push({
          matched: m,
          suggestion: rule.suggestion,
          reasonId: rule.reasonId,
        });
      }
    }
  }

  let estimatedBandHint = 'A1–A2 (Kalimat sederhana, fokus kejelasan dasar)';
  if (wordCount >= 110 && detectedConnectors.length >= 3 && avgWordsPerSentence >= 15 && issues.length === 0) {
    estimatedBandHint = 'C1–C2 (Struktur matang, kohesi kuat, bebas jebakan dasar)';
  } else if (wordCount >= 70 && detectedConnectors.length >= 2 && avgWordsPerSentence >= 12) {
    estimatedBandHint = 'B2 (Wacana terhubung baik dengan penanda argumen)';
  } else if (wordCount >= 40 && detectedConnectors.length >= 1) {
    estimatedBandHint = 'B1 (Paragraf mandiri dengan penghubung kalimat)';
  }

  return {
    wordCount,
    sentenceCount,
    avgWordsPerSentence,
    uniqueWordRatio,
    detectedConnectors,
    issues,
    estimatedBandHint,
  };
}
