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
