/* RuRi Dress Up — Zero-External Web Audio SFX Module (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

let audioCtx = null;
let muted = false;

function getCtx() {
  if (muted) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(ctx, freq, startOffset, duration, type = 'sine', peakGain = 0.08, endFreq = null) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function setMuted(flag) {
  muted = Boolean(flag);
}

export function isMuted() {
  return muted;
}

export function playSfx(kind = 'pop') {
  const ctx = getCtx();
  if (!ctx) return;
  try {
    switch (kind) {
      case 'sparkle':
        playTone(ctx, 587, 0.0, 0.12, 'triangle', 0.08, 784);
        playTone(ctx, 784, 0.06, 0.14, 'sine', 0.085, 1046);
        playTone(ctx, 1175, 0.12, 0.18, 'sine', 0.07);
        break;
      case 'random':
        playTone(ctx, 440, 0.0, 0.07, 'triangle', 0.08);
        playTone(ctx, 554, 0.05, 0.07, 'triangle', 0.08);
        playTone(ctx, 659, 0.1, 0.08, 'triangle', 0.085);
        playTone(ctx, 880, 0.15, 0.14, 'sine', 0.08);
        break;
      case 'shutter':
        playTone(ctx, 920, 0.0, 0.045, 'square', 0.04, 240);
        playTone(ctx, 1240, 0.06, 0.09, 'sine', 0.06, 620);
        break;
      case 'undo':
        playTone(ctx, 460, 0.0, 0.09, 'sine', 0.075, 310);
        break;
      case 'save':
        playTone(ctx, 523, 0.0, 0.1, 'triangle', 0.08);
        playTone(ctx, 659, 0.07, 0.12, 'triangle', 0.085);
        playTone(ctx, 784, 0.14, 0.16, 'sine', 0.09);
        break;
      case 'pop':
      default:
        playTone(ctx, 520, 0.0, 0.075, 'sine', 0.08, 720);
        break;
    }
  } catch {
    // Ignore Web Audio errors on restricted devices
  }
}
