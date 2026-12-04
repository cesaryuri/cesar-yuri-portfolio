import { useCallback, useEffect, useRef, useState } from 'react';
import { LcdPalette } from '../../hooks/useConsoleState';
import {
  getSynthAnalyser,
  playArpeggio,
  playSecretChime,
  startSynthNote,
  stopAllSynthNotes,
  stopSynthNote,
  SynthWave,
} from '../../services/retroAudio';

interface Props {
  waveSignal: number;
  lcdPalette: LcdPalette;
}

const SCOPE_W = 244;
const SCOPE_H = 44;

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

export function SynthLcdApp({ waveSignal, lcdPalette }: Props) {
  const [waveIdx, setWaveIdx] = useState(0);
  const [heldNotes, setHeldNotes] = useState<string[]>([]);
  const [lastPreset, setLastPreset] = useState<string>('READY');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const activeUntilRef = useRef<number>(0);
  const heldNotesRef = useRef<Set<string>>(new Set());
  const paletteRef = useRef<LcdPalette>(lcdPalette);
  paletteRef.current = lcdPalette;

  const currentWave = WAVES[waveIdx];

  const drawScopeFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const isDmg = paletteRef.current === 'dmg';
    const bg = isDmg ? '#7f9f0e' : '#0d1424';
    const gridColor = isDmg ? 'rgba(15, 56, 15, 0.25)' : 'rgba(147, 164, 200, 0.16)';
    const traceColor = isDmg ? '#0f380f' : '#4ade80';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, SCOPE_W, SCOPE_H);

    // Subtle bench oscilloscope graticule
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, SCOPE_H / 2);
    ctx.lineTo(SCOPE_W, SCOPE_H / 2);
    for (let x = 30; x < SCOPE_W; x += 30) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, SCOPE_H);
    }
    ctx.stroke();

    const analyser = getSynthAnalyser();
    ctx.strokeStyle = traceColor;
    ctx.lineWidth = 2;
    ctx.beginPath();

    if (!analyser) {
      ctx.moveTo(0, SCOPE_H / 2);
      ctx.lineTo(SCOPE_W, SCOPE_H / 2);
      ctx.stroke();
      return;
    }

    const buf = new Float32Array(analyser.fftSize);
    analyser.getFloatTimeDomainData(buf);

    // Rising zero-crossing trigger for stable retro oscilloscope lock
    let trigger = 0;
    for (let i = 1; i < buf.length / 2; i++) {
      if (buf[i - 1] < 0 && buf[i] >= 0) {
        trigger = i;
        break;
      }
    }

    const samplesToDraw = Math.min(128, buf.length - trigger);
    const sliceW = SCOPE_W / Math.max(1, samplesToDraw - 1);
    const ampScale = SCOPE_H * 4.2;

    for (let i = 0; i < samplesToDraw; i++) {
      const sample = Math.max(-0.46, Math.min(0.46, buf[trigger + i] * 6));
      const x = i * sliceW;
      const y = SCOPE_H / 2 - sample * (ampScale / 6);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, []);

  const wakeScope = useCallback(
    (durationMs = 450) => {
      activeUntilRef.current = Math.max(
        activeUntilRef.current,
        performance.now() + durationMs
      );
      if (rafRef.current) return;

      const loop = () => {
        drawScopeFrame();
        if (heldNotesRef.current.size > 0 || performance.now() < activeUntilRef.current) {
          rafRef.current = window.requestAnimationFrame(loop);
        } else {
          rafRef.current = 0;
          drawScopeFrame();
        }
      };
      rafRef.current = window.requestAnimationFrame(loop);
    },
    [drawScopeFrame]
  );

  // Redraw baseline on mount & palette switch
  useEffect(() => {
    drawScopeFrame();
  }, [lcdPalette, drawScopeFrame]);

  const releaseAllNotes = useCallback(() => {
    if (heldNotesRef.current.size === 0) return;
    heldNotesRef.current.clear();
    setHeldNotes([]);
    stopAllSynthNotes();
    wakeScope(350);
  }, [wakeScope]);

  useEffect(() => {
    const onBlur = () => releaseAllNotes();
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('blur', onBlur);
      stopAllSynthNotes();
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [releaseAllNotes]);

  const holdNote = useCallback(
    (label: string, freq: number) => {
      if (heldNotesRef.current.has(label)) return;
      heldNotesRef.current.add(label);
      setHeldNotes(Array.from(heldNotesRef.current));
      setLastPreset(label);
      startSynthNote(label, freq, currentWave.id);
      wakeScope(450);
    },
    [currentWave.id, wakeScope]
  );

  const releaseNote = useCallback(
    (label: string) => {
      if (!heldNotesRef.current.has(label)) return;
      heldNotesRef.current.delete(label);
      setHeldNotes(Array.from(heldNotesRef.current));
      stopSynthNote(label);
      wakeScope(350);
    },
    [wakeScope]
  );

  const cycleWave = useCallback(() => {
    releaseAllNotes();
    setWaveIdx((prev) => (prev + 1) % WAVES.length);
  }, [releaseAllNotes]);

  const lastWaveSignal = useRef(waveSignal);
  useEffect(() => {
    if (waveSignal !== lastWaveSignal.current) {
      lastWaveSignal.current = waveSignal;
      cycleWave();
    }
  }, [waveSignal, cycleWave]);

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
      const note = NOTES.find((n) => n.key === lower);
      if (note) {
        holdNote(note.label, note.freq);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const lower = e.key.toLowerCase();
      const note = NOTES.find((n) => n.key === lower);
      if (note) {
        releaseNote(note.label);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [holdNote, releaseNote]);

  const hudLabel =
    heldNotes.length > 0 ? heldNotes.slice(0, 3).join('+') : lastPreset;

  return (
    <div className="synth-lcd-wrap">
      <div className="synth-hud">
        <span>SYNTH-88 · {hudLabel}</span>
        <button type="button" className="synth-wave-btn" onClick={cycleWave}>
          {currentWave.label} [A]
        </button>
      </div>

      <div className="synth-scope-frame" aria-hidden="true">
        <canvas
          ref={canvasRef}
          width={SCOPE_W}
          height={SCOPE_H}
          className="synth-scope-canvas"
        />
      </div>

      <div className="synth-keys" role="group" aria-label="8-bit Chiptune Keyboard">
        {NOTES.map((n) => {
          const isHeld = heldNotes.includes(n.label);
          return (
            <button
              key={n.label}
              type="button"
              className={`synth-key ${isHeld ? 'is-hit' : ''}`}
              aria-pressed={isHeld}
              onPointerDown={(e) => {
                e.preventDefault();
                holdNote(n.label, n.freq);
              }}
              onPointerUp={() => releaseNote(n.label)}
              onPointerLeave={() => releaseNote(n.label)}
              onPointerCancel={() => releaseNote(n.label)}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                  e.preventDefault();
                  holdNote(n.label, n.freq);
                }
              }}
              onKeyUp={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  releaseNote(n.label);
                }
              }}
            >
              <span className="synth-key-note">{n.label}</span>
              <span className="synth-key-bind">{n.key.toUpperCase()}</span>
            </button>
          );
        })}
      </div>

      <div className="synth-presets">
        <button
          type="button"
          className="synth-preset-btn"
          onClick={() => {
            setLastPreset('ARP');
            playArpeggio(currentWave.id);
            wakeScope(1350);
          }}
        >
          ♪ ARP
        </button>
        <button
          type="button"
          className="synth-preset-btn"
          onClick={() => {
            setLastPreset('SECRET');
            playSecretChime(currentWave.id);
            wakeScope(1650);
          }}
        >
          ★ CHIME
        </button>
      </div>
    </div>
  );
}
