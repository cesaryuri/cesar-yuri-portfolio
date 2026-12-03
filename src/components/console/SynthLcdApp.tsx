import { useCallback, useEffect, useRef, useState } from 'react';
import {
  playArpeggio,
  playSecretChime,
  playSynthNote,
  SynthWave,
} from '../../services/retroAudio';

interface Props {
  waveSignal: number;
}

const NOTES = [
  { key: 'a', label: 'C5', freq: 523.25 },
  { key: 's', label: 'D5', freq: 587.33 },
  { key: 'd', label: 'E5', freq: 659.25 },
  { key: 'f', label: 'F5', freq: 698.46 },
  { key: 'g', label: 'G5', freq: 783.99 },
  { key: 'h', label: 'A5', freq: 880.0 },
  { key: 'j', label: 'B5', freq: 987.77 },
  { key: 'k', label: 'C6', freq: 1046.5 },
];

const WAVES: { id: SynthWave; label: string }[] = [
  { id: 'square', label: 'SQR' },
  { id: 'triangle', label: 'TRI' },
  { id: 'sawtooth', label: 'SAW' },
];

export function SynthLcdApp({ waveSignal }: Props) {
  const [waveIdx, setWaveIdx] = useState(0);
  const [activeNote, setActiveNote] = useState<string>('READY');
  const [bars, setBars] = useState<number[]>([25, 40, 22, 55, 32, 48, 28, 36]);
  const decayRef = useRef<number | null>(null);

  const currentWave = WAVES[waveIdx];

  const triggerNote = useCallback(
    (label: string, freq: number, noteIdx: number) => {
      playSynthNote(freq, currentWave.id);
      setActiveNote(label);
      setBars(
        NOTES.map((_, i) => {
          const dist = Math.abs(i - noteIdx);
          return Math.max(18, 95 - dist * 16 + Math.floor(Math.random() * 10));
        })
      );
      if (decayRef.current) window.clearTimeout(decayRef.current);
      decayRef.current = window.setTimeout(() => {
        setBars([20, 30, 18, 35, 24, 32, 20, 26]);
      }, 260);
    },
    [currentWave.id]
  );

  const cycleWave = useCallback(() => {
    setWaveIdx((prev) => (prev + 1) % WAVES.length);
  }, []);

  const lastWaveSignal = useRef(waveSignal);
  useEffect(() => {
    if (waveSignal !== lastWaveSignal.current) {
      lastWaveSignal.current = waveSignal;
      cycleWave();
    }
  }, [waveSignal, cycleWave]);

  useEffect(() => {
    return () => {
      if (decayRef.current) window.clearTimeout(decayRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.repeat ||
        document.querySelector('.modal-backdrop')
      ) {
        return;
      }
      const lower = e.key.toLowerCase();
      const idx = NOTES.findIndex((n) => n.key === lower);
      if (idx >= 0) {
        triggerNote(NOTES[idx].label, NOTES[idx].freq, idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerNote]);

  return (
    <div className="synth-lcd-wrap">
      <div className="synth-hud">
        <span>SYNTH-88 · {activeNote}</span>
        <button type="button" className="synth-wave-btn" onClick={cycleWave}>
          {currentWave.label} [A]
        </button>
      </div>

      <div className="synth-meter" aria-hidden="true">
        {bars.map((h, i) => (
          <span key={i} className="synth-bar" style={{ height: `${h}%` }} />
        ))}
      </div>

      <div className="synth-keys" role="group" aria-label="8-bit Chiptune Keyboard">
        {NOTES.map((n, idx) => (
          <button
            key={n.label}
            type="button"
            className={`synth-key ${activeNote === n.label ? 'is-hit' : ''}`}
            onClick={() => triggerNote(n.label, n.freq, idx)}
          >
            <span className="synth-key-note">{n.label}</span>
            <span className="synth-key-bind">{n.key.toUpperCase()}</span>
          </button>
        ))}
      </div>

      <div className="synth-presets">
        <button
          type="button"
          className="synth-preset-btn"
          onClick={() => {
            setActiveNote('ARP');
            playArpeggio(currentWave.id);
          }}
        >
          ♪ ARP
        </button>
        <button
          type="button"
          className="synth-preset-btn"
          onClick={() => {
            setActiveNote('SECRET');
            playSecretChime(currentWave.id);
          }}
        >
          ★ CHIME
        </button>
      </div>
    </div>
  );
}
