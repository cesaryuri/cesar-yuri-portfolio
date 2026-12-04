// Tiny zero-dependency Web Audio API chiptune helper for 8-bit retro SFX
import { defaultStorage } from './storage';

const VOLUME_STORAGE_KEY = 'cy-audio-vol';

let sharedCtx: AudioContext | null = null;
let sharedAnalyser: AnalyserNode | null = null;
let masterVolume = loadInitialVolume();
const activeSynthVoices = new Map<string, { osc: OscillatorNode; gain: GainNode }>();

function loadInitialVolume(): number {
  const raw = defaultStorage.getItem(VOLUME_STORAGE_KEY);
  if (raw === null) return 1;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? Math.min(2, Math.max(0, parsed)) : 1;
}

export function getMasterVolume(): number {
  return masterVolume;
}

export function setMasterVolume(level: number): number {
  if (!Number.isFinite(level)) return masterVolume;
  masterVolume = Math.min(2, Math.max(0, Number(level.toFixed(2))));
  defaultStorage.setItem(VOLUME_STORAGE_KEY, String(masterVolume));
  return masterVolume;
}

export function resetAudioStateForTests(initialVolume = 1) {
  sharedCtx = null;
  sharedAnalyser = null;
  activeSynthVoices.clear();
  masterVolume = Math.min(2, Math.max(0, initialVolume));
}

const BASE_OUTPUT_BOOST = 1.25;

function scaledGain(peak: number): number {
  return Math.min(0.55, peak * BASE_OUTPUT_BOOST * masterVolume);
}

function getAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx || sharedCtx.state === 'closed') {
      sharedCtx = new AudioCtx();
      sharedAnalyser = null;
    }
    if (sharedCtx.state === 'suspended') {
      sharedCtx.resume().catch(() => {
        // Autoplay policy may block before a user gesture; fail silently
      });
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function getAudioOutputNode(ctx: AudioContext): AudioNode {
  if (typeof ctx.createAnalyser !== 'function') {
    return ctx.destination;
  }
  if (!sharedAnalyser) {
    sharedAnalyser = ctx.createAnalyser();
    sharedAnalyser.fftSize = 256;
    sharedAnalyser.smoothingTimeConstant = 0.55;
    sharedAnalyser.connect(ctx.destination);
  }
  return sharedAnalyser;
}

export function getSynthAnalyser(): AnalyserNode | null {
  if (!sharedCtx || sharedCtx.state === 'closed') return null;
  if (!sharedAnalyser && typeof sharedCtx.createAnalyser === 'function') {
    getAudioOutputNode(sharedCtx);
  }
  return sharedAnalyser;
}

function playTone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'square',
  gainPeak = 0.045
) {
  const effectivePeak = scaledGain(gainPeak);
  if (effectivePeak <= 0.0001) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  const attack = Math.min(0.008, Math.max(0.001, duration * 0.4));
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(effectivePeak, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration, attack + 0.002));
  osc.connect(gain);
  gain.connect(getAudioOutputNode(ctx));
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export function playCoinBeep() {
  playTone(987.77, 0, 0.07, 'square', 0.12); // B5
  playTone(1318.51, 0.065, 0.16, 'square', 0.12); // E6
}

export function playOneUpChime() {
  const notes = [659.25, 783.99, 1318.51, 1046.5, 1174.66, 1567.98];
  notes.forEach((f, idx) => {
    playTone(f, idx * 0.075, 0.09, 'square', 0.12);
  });
}

export function playJumpBeep() {
  const effectivePeak = scaledGain(0.12);
  if (effectivePeak <= 0.0001) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(effectivePeak, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
  osc.connect(gain);
  gain.connect(getAudioOutputNode(ctx));
  osc.start(now);
  osc.stop(now + 0.11);
}

export function playGameOverBeep() {
  playTone(392.0, 0, 0.11, 'square', 0.12);
  playTone(349.23, 0.11, 0.11, 'square', 0.12);
  playTone(261.63, 0.22, 0.22, 'triangle', 0.15);
}

export type SynthWave = 'square' | 'triangle' | 'sawtooth';

export function playSynthNote(freq: number, wave: SynthWave = 'square') {
  playTone(freq, 0, 0.24, wave, wave === 'triangle' ? 0.16 : 0.1);
}

export function startSynthNote(
  noteId: string,
  freq: number,
  wave: SynthWave = 'square'
) {
  if (activeSynthVoices.has(noteId)) return;
  const effectivePeak = scaledGain(wave === 'triangle' ? 0.14 : 0.085);
  if (effectivePeak <= 0.0001) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(effectivePeak, now + 0.01);
  osc.connect(gain);
  gain.connect(getAudioOutputNode(ctx));
  osc.start(now);

  activeSynthVoices.set(noteId, { osc, gain });
}

export function stopSynthNote(noteId: string) {
  const voice = activeSynthVoices.get(noteId);
  if (!voice) return;
  activeSynthVoices.delete(noteId);

  const ctx = sharedCtx;
  if (!ctx || ctx.state === 'closed') {
    try {
      voice.osc.stop();
    } catch {
      // Already stopped
    }
    return;
  }

  const now = ctx.currentTime;
  try {
    voice.gain.gain.cancelScheduledValues(now);
    voice.gain.gain.setValueAtTime(Math.max(0.0001, voice.gain.gain.value), now);
    voice.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    voice.osc.stop(now + 0.075);
  } catch {
    // Ignore if already stopped
  }
}

export function stopAllSynthNotes() {
  for (const noteId of Array.from(activeSynthVoices.keys())) {
    stopSynthNote(noteId);
  }
}

export function playSynthUnlockChord() {
  const chord = [523.25, 659.25, 783.99, 1046.5];
  chord.forEach((f, idx) => {
    playTone(f, idx * 0.065, 0.22, 'triangle', 0.15);
  });
}

export function playSecretChime(wave: SynthWave = 'square') {
  // Classic 8-note Zelda "Secret Discovered" chime: G5 F#5 D#5 A4 G#4 E5 G#5 C6
  const notes = [
    { f: 783.99, d: 0.1 },
    { f: 739.99, d: 0.1 },
    { f: 622.25, d: 0.1 },
    { f: 440.0, d: 0.1 },
    { f: 415.3, d: 0.1 },
    { f: 659.25, d: 0.1 },
    { f: 830.61, d: 0.1 },
    { f: 1046.5, d: 0.32 },
  ];
  notes.forEach((n, idx) => {
    playTone(n.f, idx * 0.09, n.d, wave, 0.12);
  });
}

export function playArpeggio(wave: SynthWave = 'square') {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 523.25];
  notes.forEach((f, idx) => {
    playTone(f, idx * 0.07, 0.11, wave, 0.11);
  });
}

/* ==========================================================================
   TACTILE HARDWARE SFX (Cartridge Slot, Power Switch, D-Pad & Buttons)
   ========================================================================== */

function playSweep(
  fromFreq: number,
  toFreq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'triangle',
  gainPeak = 0.035
) {
  const effectivePeak = scaledGain(gainPeak);
  if (effectivePeak <= 0.0001) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(fromFreq, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(20, toFreq), now + duration);
  const attack = Math.min(0.006, Math.max(0.001, duration * 0.4));
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(effectivePeak, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration, attack + 0.002));
  osc.connect(gain);
  gain.connect(getAudioOutputNode(ctx));
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

function playFilteredNoise(
  startOffset: number,
  duration: number,
  centerFreq: number,
  q: number,
  gainPeak: number
) {
  const effectivePeak = scaledGain(gainPeak);
  if (effectivePeak <= 0.0001) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(centerFreq, now);
  filter.Q.setValueAtTime(q, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(effectivePeak, now + Math.min(0.004, duration * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(now);
  source.stop(now + duration + 0.005);
}

export function playCartridgeInsert() {
  // Signature physical "shhhk... CLACK-CLACK!" (~290ms):
  // 1) Warm ABS rail glide -> 2) First pin-guide CLACK (140ms) -> 3) Deeper latch CLACK! (215ms)
  playFilteredNoise(0, 0.135, 880, 1.15, 0.11);

  // CLACK #1 (pin guide contact)
  playFilteredNoise(0.14, 0.014, 2100, 2.1, 0.17);
  playSweep(480, 185, 0.14, 0.028, 'triangle', 0.12);
  playSweep(145, 62, 0.14, 0.038, 'sine', 0.16);

  // CLACK #2 (firm bottom latch lock-in, 75ms later)
  playFilteredNoise(0.215, 0.018, 1850, 1.85, 0.21);
  playSweep(420, 150, 0.215, 0.034, 'triangle', 0.13);
  playSweep(115, 38, 0.215, 0.072, 'sine', 0.24);
}

export function playCartridgeEject() {
  // Deeper pin connector release + warm plastic rail pull-out (~210ms)
  playFilteredNoise(0, 0.02, 1850, 2.0, 0.15);
  playSweep(135, 68, 0, 0.048, 'sine', 0.16);
  playFilteredNoise(0.046, 0.16, 980, 1.2, 0.11);
}

export function playPowerOn() {
  // Mechanical switch click + classic DMG-01 "ba-DING!" boot chime
  playSweep(1100, 620, 0, 0.018, 'triangle', 0.11);
  playTone(987.77, 0.065, 0.075, 'square', 0.12); // B5
  playTone(1975.53, 0.135, 0.26, 'square', 0.11); // B6
}

export function playPowerOff() {
  // Mechanical switch click + soft power-down thump
  playSweep(900, 480, 0, 0.018, 'triangle', 0.1);
  playSweep(190, 62, 0.02, 0.085, 'triangle', 0.14);
}

export function playPaletteToggle() {
  // Tiny tactile mini-switch click
  playSweep(1350, 760, 0, 0.02, 'triangle', 0.095);
}

export function playDpadClick() {
  // Clear, neutral mechanical rubber-dome D-Pad click
  playFilteredNoise(0, 0.012, 1900, 1.8, 0.14);
  playSweep(290, 145, 0, 0.028, 'triangle', 0.16);
}

export function playButtonA() {
  // Crisp Game Boy confirm blip
  playTone(659.25, 0, 0.032, 'square', 0.095);
  playTone(880.0, 0.03, 0.06, 'square', 0.095);
}

export function playButtonB() {
  // Soft back/cancel blip
  playTone(523.25, 0, 0.03, 'triangle', 0.11);
  playTone(349.23, 0.028, 0.05, 'triangle', 0.1);
}

export function playMetaButton() {
  // Neutral matte silicone rubber pill click (same whether console is ON or OFF)
  playFilteredNoise(0, 0.012, 1600, 1.9, 0.12);
  playSweep(220, 130, 0, 0.026, 'triangle', 0.14);
}
