import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getMasterVolume,
  playButtonA,
  resetAudioStateForTests,
  setMasterVolume,
} from '../retroAudio';

describe('retroAudio', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetAudioStateForTests(1);
  });

  it('clamps master volume between 0 and 2 and persists to storage', () => {
    expect(setMasterVolume(1.5)).toBe(1.5);
    expect(getMasterVolume()).toBe(1.5);
    expect(window.localStorage.getItem('cy-audio-vol')).toBe('1.5');

    expect(setMasterVolume(5)).toBe(2);
    expect(setMasterVolume(-1)).toBe(0);
  });

  it('ignores non-finite values (NaN / Infinity) without corrupting volume', () => {
    setMasterVolume(1.25);
    expect(setMasterVolume(Number.NaN)).toBe(1.25);
    expect(setMasterVolume(Number.POSITIVE_INFINITY)).toBe(1.25);
    expect(getMasterVolume()).toBe(1.25);
    expect(window.localStorage.getItem('cy-audio-vol')).toBe('1.25');
  });

  it('skips AudioContext creation when muted and handles suspended resume rejection safely', () => {
    let constructed = 0;
    const resumeMock = vi.fn().mockRejectedValue(new Error('Autoplay blocked'));
    const oscStart = vi.fn();
    const oscStop = vi.fn();

    class MockAudioContext {
      state = 'suspended';
      currentTime = 0;
      destination = {};
      resume = resumeMock;
      constructor() {
        constructed += 1;
      }
      createOscillator() {
        return {
          type: 'square',
          frequency: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
          connect: vi.fn(),
          start: oscStart,
          stop: oscStop,
        };
      }
      createGain() {
        return {
          gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
          connect: vi.fn(),
        };
      }
    }

    vi.stubGlobal('AudioContext', MockAudioContext);

    setMasterVolume(0);
    playButtonA();
    expect(constructed).toBe(0);

    setMasterVolume(1);
    expect(() => playButtonA()).not.toThrow();
    expect(constructed).toBe(1);
    expect(resumeMock).toHaveBeenCalled();
    expect(oscStart).toHaveBeenCalled();

    vi.unstubAllGlobals();
  });
});
