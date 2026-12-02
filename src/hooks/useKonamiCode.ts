import { useCallback, useEffect, useRef } from 'react';

export type KonamiToken = 'up' | 'down' | 'left' | 'right' | 'b' | 'a';

const KONAMI_SEQUENCE: KonamiToken[] = [
  'up',
  'up',
  'down',
  'down',
  'left',
  'right',
  'left',
  'right',
  'b',
  'a',
];

const KEY_TO_TOKEN: Record<string, KonamiToken | undefined> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  b: 'b',
  B: 'b',
  a: 'a',
  A: 'a',
};

export function useKonamiCode(onUnlock: () => void) {
  const bufferRef = useRef<KonamiToken[]>([]);
  const onUnlockRef = useRef(onUnlock);
  onUnlockRef.current = onUnlock;

  const pushInput = useCallback((token: KonamiToken) => {
    const next = [...bufferRef.current, token].slice(-KONAMI_SEQUENCE.length);
    bufferRef.current = next;

    if (
      next.length === KONAMI_SEQUENCE.length &&
      next.every((item, idx) => item === KONAMI_SEQUENCE[idx])
    ) {
      bufferRef.current = [];
      onUnlockRef.current();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const token = KEY_TO_TOKEN[e.key];
      if (token) {
        pushInput(token);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pushInput]);

  return { pushInput };
}
