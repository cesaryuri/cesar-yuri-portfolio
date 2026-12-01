import { useCallback, useEffect, useRef, useState } from 'react';
import { ProjectCartridge } from '../data/portfolio';

export type ScreenMode = 'overview' | 'specs';
export type CartridgeMotion = 'seated' | 'ejecting' | 'inserting';

interface Params {
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge;
  onSelectProject: (id: string) => void;
  onOpenCase: (project: ProjectCartridge) => void;
  onJumpToTray: () => void;
}

export function useConsoleState({
  projects,
  activeProject,
  onSelectProject,
  onOpenCase,
  onJumpToTray,
}: Params) {
  const [displayedProject, setDisplayedProject] =
    useState<ProjectCartridge>(activeProject);
  const [screenMode, setScreenMode] = useState<ScreenMode>('overview');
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
    setIsBooting(true);

    const t1 = window.setTimeout(() => {
      setDisplayedProject(activeProject);
      setMotion('inserting');
    }, 170);

    const t2 = window.setTimeout(() => {
      setMotion('seated');
      setIsBooting(false);
    }, 390);

    timersRef.current.push(t1, t2);
  }, [activeProject, displayedProject.id]);

  const cycleProject = useCallback(
    (delta: -1 | 1) => {
      if (projects.length === 0) return;
      const idx = projects.findIndex((p) => p.id === activeProject.id);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = (safeIdx + delta + projects.length) % projects.length;
      onSelectProject(projects[nextIdx].id);
    },
    [projects, activeProject.id, onSelectProject]
  );

  const toggleScreenMode = useCallback(() => {
    setScreenMode((prev) => (prev === 'overview' ? 'specs' : 'overview'));
  }, []);

  const pressA = useCallback(() => {
    onOpenCase(activeProject);
  }, [activeProject, onOpenCase]);

  const pressB = useCallback(() => {
    setScreenMode('overview');
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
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
  }, [cycleProject, toggleScreenMode]);

  return {
    displayedProject,
    screenMode,
    motion,
    isBooting,
    cycleProject,
    toggleScreenMode,
    pressA,
    pressB,
    pressStart: onJumpToTray,
  };
}
