// Zero-latency Web Audio API sound effects engine (no external audio files required)

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  return new Ctx();
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainValue = 0.08,
  delaySec = 0
): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainValue, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec);
  } catch {
    // Ignore autoplay or audio hardware errors
  }
}

export function playTapSound(): void {
  playTone(540, 0.06, 'sine', 0.05, 0);
}

export function playSuccessChime(): void {
  playTone(523.25, 0.14, 'triangle', 0.09, 0); // C5
  playTone(659.25, 0.22, 'triangle', 0.09, 0.09); // E5
}

export function playSoftError(): void {
  playTone(310, 0.16, 'sine', 0.06, 0);
  playTone(260, 0.2, 'sine', 0.05, 0.1);
}

export function playFanfare(): void {
  playTone(523.25, 0.12, 'triangle', 0.09, 0);
  playTone(659.25, 0.12, 'triangle', 0.09, 0.1);
  playTone(783.99, 0.14, 'triangle', 0.09, 0.2);
  playTone(1046.5, 0.35, 'triangle', 0.1, 0.32);
}
