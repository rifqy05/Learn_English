import type { AudioSettings } from '../types/curriculum';

let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) cachedVoices = list;
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

function pickVoice(accent: 'en-US' | 'en-GB'): SpeechSynthesisVoice | null {
  const voices = loadVoices();
  if (!voices.length) return null;

  const exact = voices.filter((v) => v.lang.toLowerCase() === accent.toLowerCase());
  const preferred =
    exact.find((v) => /natural|google|aria|guy|sonia|ryan|samantha|daniel|zira|david/i.test(v.name)) ||
    exact[0];
  if (preferred) return preferred;

  const prefix = accent.split('-')[0].toLowerCase();
  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) || null;
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  settings: AudioSettings,
  options?: {
    rateOverride?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = settings.accent;
  utterance.rate = options?.rateOverride ?? settings.rate;
  utterance.pitch = 1;

  const voice = pickVoice(settings.accent);
  if (voice) utterance.voice = voice;

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onError?.();

  window.speechSynthesis.speak(utterance);
}

export interface SpeechRecognitionResultData {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>> }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startSpeechRecognition(
  accent: 'en-US' | 'en-GB',
  callbacks: {
    onResult: (data: SpeechRecognitionResultData) => void;
    onError: (message: string) => void;
    onEnd: () => void;
  }
): (() => void) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, new () => SpeechRecognitionLike>;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) {
    callbacks.onError('Browser Anda belum mendukung Speech Recognition. Gunakan Chrome/Edge atau mode Dictation.');
    return null;
  }

  const recognition = new Ctor();
  recognition.lang = accent;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const first = event.results?.[0]?.[0];
    if (first) {
      callbacks.onResult({
        transcript: first.transcript,
        confidence: first.confidence || 0.85,
      });
    }
  };

  recognition.onerror = (event) => {
    if (event.error === 'not-allowed') {
      callbacks.onError('Izin mikrofon ditolak. Aktifkan izin mikrofon di browser atau gunakan mode Dictation.');
    } else if (event.error === 'no-speech') {
      callbacks.onError('Suara tidak terdeteksi. Coba ucapkan lebih dekat ke mikrofon.');
    } else {
      callbacks.onError(`Kendala pengenalan suara: ${event.error}`);
    }
  };

  recognition.onend = () => {
    callbacks.onEnd();
  };

  try {
    recognition.start();
  } catch {
    callbacks.onError('Tidak dapat memulai mikrofon. Pastikan tab tidak sedang merekam.');
    return null;
  }

  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore
    }
  };
}

export function normalizeCompareText(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, "'")
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function scoreSpokenOrTyped(target: string, attempt: string): {
  accuracyPercent: number;
  wordResults: { word: string; matched: boolean }[];
} {
  const targetWords = normalizeCompareText(target).split(' ').filter(Boolean);
  const attemptWords = normalizeCompareText(attempt).split(' ').filter(Boolean);
  const attemptPool = [...attemptWords];

  let matchedCount = 0;
  const wordResults = targetWords.map((word) => {
    const idx = attemptPool.indexOf(word);
    if (idx !== -1) {
      attemptPool.splice(idx, 1);
      matchedCount += 1;
      return { word, matched: true };
    }
    return { word, matched: false };
  });

  const accuracyPercent =
    targetWords.length === 0 ? 0 : Math.round((matchedCount / targetWords.length) * 100);

  return { accuracyPercent, wordResults };
}
