import { useSyncExternalStore } from 'react';

export type SfxName = 'click' | 'run' | 'success' | 'error' | 'star' | 'unlock';

const STORAGE_KEY = 'gopher-quest-sfx-enabled';
const listeners = new Set<() => void>();

let enabled = (() => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
})();

let audioContext: AudioContext | null = null;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useSfxEnabled = () => useSyncExternalStore(subscribe, () => enabled, () => true);

export const isSfxEnabled = () => enabled;

export const setSfxEnabled = (next: boolean) => {
  enabled = next;
  try {
    localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    return;
  }
  listeners.forEach((listener) => listener());
};

const getContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  const AudioCtor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!audioContext) audioContext = new AudioCtor();
  if (audioContext.state === 'suspended') void audioContext.resume();
  return audioContext;
};

const tone = (
  ctx: AudioContext,
  freq: number,
  start: number,
  duration: number,
  type: OscillatorType,
  volume: number
) => {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
};

export const playSfx = (name: SfxName) => {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  switch (name) {
    case 'click':
      tone(ctx, 620, now, 0.07, 'triangle', 0.06);
      break;
    case 'run':
      tone(ctx, 440, now, 0.08, 'square', 0.045);
      tone(ctx, 660, now + 0.07, 0.1, 'square', 0.045);
      break;
    case 'success':
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        tone(ctx, freq, now + i * 0.09, 0.24, 'triangle', 0.07);
      });
      break;
    case 'error':
      tone(ctx, 220, now, 0.16, 'sawtooth', 0.055);
      tone(ctx, 155, now + 0.12, 0.24, 'sawtooth', 0.055);
      break;
    case 'star':
      tone(ctx, 987.77, now, 0.12, 'sine', 0.06);
      tone(ctx, 1318.5, now + 0.08, 0.2, 'sine', 0.05);
      break;
    case 'unlock':
      [392, 587.33, 783.99].forEach((freq, i) => {
        tone(ctx, freq, now + i * 0.06, 0.22, 'triangle', 0.055);
      });
      break;
  }
};
