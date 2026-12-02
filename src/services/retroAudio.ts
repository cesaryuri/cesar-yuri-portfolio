// Tiny zero-dependency Web Audio API chiptune helper for 8-bit retro SFX

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) sharedCtx = new AudioCtx();
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'square',
  gainPeak = 0.045
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export function playCoinBeep() {
  playTone(987.77, 0, 0.07, 'square', 0.04); // B5
  playTone(1318.51, 0.065, 0.16, 'square', 0.04); // E6
}

export function playOneUpChime() {
  const notes = [659.25, 783.99, 1318.51, 1046.5, 1174.66, 1567.98];
  notes.forEach((f, idx) => {
    playTone(f, idx * 0.075, 0.09, 'square', 0.042);
  });
}

export function playJumpBeep() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
  gain.gain.setValueAtTime(0.032, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

export function playGameOverBeep() {
  playTone(392.0, 0, 0.11, 'square', 0.04);
  playTone(349.23, 0.11, 0.11, 'square', 0.04);
  playTone(261.63, 0.22, 0.22, 'triangle', 0.05);
}

export type SynthWave = 'square' | 'triangle' | 'sawtooth';

export function playSynthNote(freq: number, wave: SynthWave = 'square') {
  playTone(freq, 0, 0.24, wave, wave === 'triangle' ? 0.075 : 0.042);
}

export function playSynthUnlockChord() {
  const chord = [523.25, 659.25, 783.99, 1046.5];
  chord.forEach((f, idx) => {
    playTone(f, idx * 0.065, 0.22, 'triangle', 0.065);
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
    playTone(n.f, idx * 0.09, n.d, wave, 0.048);
  });
}

export function playArpeggio(wave: SynthWave = 'square') {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 523.25];
  notes.forEach((f, idx) => {
    playTone(f, idx * 0.07, 0.11, wave, 0.042);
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
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(fromFreq, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(20, toFreq), now + duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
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
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + Math.min(0.004, duration * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(now);
  source.stop(now + duration + 0.005);
}

export function playCartridgeInsert() {
  // Realistic ABS plastic slide + crisp mechanical seat click (no musical beep)
  playFilteredNoise(0, 0.042, 1450, 1.4, 0.032);
  playFilteredNoise(0.046, 0.016, 2700, 2.2, 0.065);
  playSweep(155, 68, 0.046, 0.032, 'sine', 0.07);
}

export function playCartridgeEject() {
  // Crisp mechanical latch release + soft plastic pull-out friction
  playFilteredNoise(0, 0.014, 3000, 2.4, 0.052);
  playSweep(195, 115, 0, 0.022, 'sine', 0.045);
  playFilteredNoise(0.016, 0.038, 1750, 1.5, 0.026);
}

export function playPowerOn() {
  // Mechanical switch click + classic DMG-01 "ba-DING!" boot chime
  playSweep(1100, 620, 0, 0.018, 'triangle', 0.025);
  playTone(987.77, 0.065, 0.075, 'square', 0.028); // B5
  playTone(1975.53, 0.135, 0.26, 'square', 0.026); // B6
}

export function playPowerOff() {
  // Mechanical switch click + soft power-down thump
  playSweep(900, 480, 0, 0.018, 'triangle', 0.022);
  playSweep(190, 62, 0.02, 0.085, 'triangle', 0.04);
}

export function playPaletteToggle() {
  // Tiny tactile mini-switch click
  playSweep(1350, 760, 0, 0.02, 'triangle', 0.022);
}

export function playDpadClick() {
  // Soft rubber-dome directional tick
  playSweep(340, 175, 0, 0.024, 'triangle', 0.028);
}

export function playButtonA() {
  // Crisp Game Boy confirm blip
  playTone(659.25, 0, 0.032, 'square', 0.022);
  playTone(880.0, 0.03, 0.06, 'square', 0.022);
}

export function playButtonB() {
  // Soft back/cancel blip
  playTone(523.25, 0, 0.03, 'triangle', 0.03);
  playTone(349.23, 0.028, 0.05, 'triangle', 0.028);
}

export function playMetaButton() {
  // Rubber SELECT / START pill press
  playSweep(420, 590, 0, 0.035, 'triangle', 0.025);
}
