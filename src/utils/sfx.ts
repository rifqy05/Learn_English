// Lightweight Web Audio API synthesizer for clean, pleasant game feedback sounds (zero external MP3 dependencies)

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  durationSec: number,
  startOffsetSec = 0,
  type: OscillatorType = 'triangle',
  volume = 0.09
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playSfx(
  kind: 'correct' | 'wrong' | 'unlock' | 'levelup' | 'quest',
  enabled: boolean
): void {
  if (!enabled) return;
  try {
    if (kind === 'correct') {
      playTone(523.25, 0.12, 0, 'triangle', 0.08); // C5
      playTone(659.25, 0.18, 0.09, 'triangle', 0.09); // E5
    } else if (kind === 'wrong') {
      playTone(220, 0.14, 0, 'sine', 0.07);
      playTone(185, 0.2, 0.1, 'sine', 0.06);
    } else if (kind === 'quest') {
      playTone(587.33, 0.1, 0, 'triangle', 0.08); // D5
      playTone(783.99, 0.14, 0.08, 'triangle', 0.09); // G5
      playTone(1046.5, 0.24, 0.16, 'triangle', 0.09); // C6
    } else if (kind === 'unlock') {
      playTone(440, 0.11, 0, 'triangle', 0.08);
      playTone(554.37, 0.11, 0.09, 'triangle', 0.08);
      playTone(659.25, 0.14, 0.18, 'triangle', 0.09);
      playTone(880, 0.28, 0.28, 'triangle', 0.1);
    } else if (kind === 'levelup') {
      playTone(523.25, 0.1, 0, 'triangle', 0.09);
      playTone(659.25, 0.1, 0.09, 'triangle', 0.09);
      playTone(783.99, 0.12, 0.18, 'triangle', 0.09);
      playTone(1046.5, 0.35, 0.28, 'triangle', 0.11);
    }
  } catch {
    // ignore audio policy restrictions
  }
}
