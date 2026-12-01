import { useCallback, useEffect, useRef, useState } from 'react';
import { MODULE_ORDER, ModuleId } from '../data/portfolio';

export type ConsoleSlotId = ModuleId | 'lab';
export type ScreenMode = 'menu' | 'specs';
export type CartridgeMotion = 'seated' | 'ejecting' | 'inserting';

export const CONSOLE_SLOTS: ConsoleSlotId[] = [...MODULE_ORDER, 'lab'];

export function useConsoleState(
  onConfirmModule: (mod: ModuleId) => void,
  onOpenLab: () => void,
  onPressStart: () => void
) {
  const [selectedSlot, setSelectedSlot] = useState<ConsoleSlotId>('mod-01');
  const [mountedCartridge, setMountedCartridge] = useState<ConsoleSlotId>('mod-01');
  const [screenMode, setScreenMode] = useState<ScreenMode>('menu');
  const [motion, setMotion] = useState<CartridgeMotion>('seated');
  const [isBooting, setIsBooting] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const mountSlot = useCallback(
    (nextSlot: ConsoleSlotId) => {
      setSelectedSlot(nextSlot);
      if (nextSlot === mountedCartridge) return;

      clearTimers();
      setMotion('ejecting');
      setIsBooting(true);

      const t1 = window.setTimeout(() => {
        setMountedCartridge(nextSlot);
        setMotion('inserting');
      }, 170);

      const t2 = window.setTimeout(() => {
        setMotion('seated');
        setIsBooting(false);
      }, 380);

      timersRef.current.push(t1, t2);
    },
    [mountedCartridge]
  );

  const moveVertical = useCallback(
    (delta: -1 | 1) => {
      const idx = CONSOLE_SLOTS.indexOf(selectedSlot);
      const nextIdx = (idx + delta + CONSOLE_SLOTS.length) % CONSOLE_SLOTS.length;
      mountSlot(CONSOLE_SLOTS[nextIdx]);
    },
    [selectedSlot, mountSlot]
  );

  const toggleScreenMode = useCallback(() => {
    setScreenMode((prev) => (prev === 'menu' ? 'specs' : 'menu'));
  }, []);

  const pressA = useCallback(() => {
    if (selectedSlot === 'lab') {
      onOpenLab();
      return;
    }
    onConfirmModule(selectedSlot);
  }, [selectedSlot, onConfirmModule, onOpenLab]);

  const pressB = useCallback(() => {
    setScreenMode('menu');
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveVertical(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveVertical(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        toggleScreenMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveVertical, toggleScreenMode]);

  return {
    selectedSlot,
    mountedCartridge,
    screenMode,
    motion,
    isBooting,
    mountSlot,
    moveVertical,
    toggleScreenMode,
    pressA,
    pressB,
    pressStart: onPressStart,
  };
}
