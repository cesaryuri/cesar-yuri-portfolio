import { useCallback, useEffect, useRef, useState } from 'react';
import { ProjectCartridge } from '../data/portfolio';

export type ScreenMode = 'overview' | 'specs';
export type LcdPalette = '16bit' | 'dmg';
export type CartridgeMotion = 'seated' | 'ejecting' | 'inserting';

interface Params {
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge;
  onSelectProject: (id: string) => void;
  onCycleModule: () => void;
  onOpenCase: (project: ProjectCartridge) => void;
  onJumpToTray: () => void;
}

export function useConsoleState({
  projects,
  activeProject,
  onSelectProject,
  onCycleModule,
  onOpenCase,
  onJumpToTray,
}: Params) {
  const [displayedProject, setDisplayedProject] =
    useState<ProjectCartridge>(activeProject);
  const [screenMode, setScreenMode] = useState<ScreenMode>('overview');
  const [lcdPalette, setLcdPalette] = useState<LcdPalette>('16bit');
  const [isPoweredOn, setIsPoweredOn] = useState(true);
  const [motion, setMotion] = useState<CartridgeMotion>('seated');
  const [isBooting, setIsBooting] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  // Trigger physical eject -> boot -> insert whenever activeProject changes
  useEffect(() => {
    if (activeProject.id === displayedProject.id) return;

    clearTimers();
    setMotion('ejecting');
    if (isPoweredOn) setIsBooting(true);

    const t1 = window.setTimeout(() => {
      setDisplayedProject(activeProject);
      setMotion('inserting');
    }, 170);

    const t2 = window.setTimeout(() => {
      setMotion('seated');
      setIsBooting(false);
    }, 390);

    timersRef.current.push(t1, t2);
  }, [activeProject, displayedProject.id, isPoweredOn]);

  const togglePower = useCallback(() => {
    clearTimers();
    setIsPoweredOn((prev) => {
      const next = !prev;
      if (next) {
        setIsBooting(true);
        const t = window.setTimeout(() => setIsBooting(false), 520);
        timersRef.current.push(t);
      } else {
        setIsBooting(false);
      }
      return next;
    });
  }, []);

  const toggleLcdPalette = useCallback(() => {
    setLcdPalette((prev) => (prev === '16bit' ? 'dmg' : '16bit'));
  }, []);

  const cycleProject = useCallback(
    (delta: -1 | 1) => {
      if (!isPoweredOn || projects.length === 0) return;
      const idx = projects.findIndex((p) => p.id === activeProject.id);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = (safeIdx + delta + projects.length) % projects.length;
      onSelectProject(projects[nextIdx].id);
    },
    [isPoweredOn, projects, activeProject.id, onSelectProject]
  );

  const toggleScreenMode = useCallback(() => {
    if (!isPoweredOn) return;
    setScreenMode((prev) => (prev === 'overview' ? 'specs' : 'overview'));
  }, [isPoweredOn]);

  const pressA = useCallback(() => {
    if (!isPoweredOn) {
      togglePower();
      return;
    }
    onOpenCase(activeProject);
  }, [isPoweredOn, togglePower, activeProject, onOpenCase]);

  const pressB = useCallback(() => {
    if (!isPoweredOn) return;
    setScreenMode('overview');
  }, [isPoweredOn]);

  const pressSelect = useCallback(() => {
    if (!isPoweredOn) return;
    onCycleModule();
  }, [isPoweredOn, onCycleModule]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        !isPoweredOn ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        cycleProject(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        cycleProject(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        toggleScreenMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPoweredOn, cycleProject, toggleScreenMode]);

  return {
    displayedProject,
    screenMode,
    lcdPalette,
    isPoweredOn,
    motion,
    isBooting,
    togglePower,
    toggleLcdPalette,
    cycleProject,
    toggleScreenMode,
    pressA,
    pressB,
    pressSelect,
    pressStart: onJumpToTray,
  };
}
