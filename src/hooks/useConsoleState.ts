import { useCallback, useEffect, useRef, useState } from 'react';
import { ProjectCartridge, SECRET_MARIO_ID } from '../data/portfolio';
import {
  playCartridgeEject,
  playCartridgeInsert,
  playPaletteToggle,
  playPowerOff,
  playPowerOn,
} from '../services/retroAudio';

export type ScreenMode = 'overview' | 'specs' | 'stack';
export type LcdPalette = '16bit' | 'dmg';
export type CartridgeMotion = 'empty' | 'seated' | 'ejecting' | 'inserting';

const SCREEN_MODES: ScreenMode[] = ['overview', 'specs', 'stack'];

export interface ConsoleHardwareState {
  isPoweredOn: boolean;
  lcdPalette: LcdPalette;
  screenMode: ScreenMode;
}

interface Params {
  projects: ProjectCartridge[];
  activeProject: ProjectCartridge | null;
  initialHardwareState?: ConsoleHardwareState;
  onHardwareStateChange?: (next: ConsoleHardwareState) => void;
  onSelectProject: (id: string) => void;
  onCycleModule: () => void;
  onOpenCase: (project: ProjectCartridge) => void;
  onJumpToTray: () => void;
}

export function useConsoleState({
  projects,
  activeProject,
  initialHardwareState,
  onHardwareStateChange,
  onSelectProject,
  onCycleModule,
  onOpenCase,
  onJumpToTray,
}: Params) {
  const [displayedProject, setDisplayedProject] =
    useState<ProjectCartridge | null>(activeProject);
  const [screenMode, setScreenMode] = useState<ScreenMode>(
    initialHardwareState?.screenMode ?? 'overview'
  );
  const [lcdPalette, setLcdPalette] = useState<LcdPalette>(
    initialHardwareState?.lcdPalette ?? '16bit'
  );
  const [isPoweredOn, setIsPoweredOn] = useState<boolean>(
    initialHardwareState?.isPoweredOn ?? Boolean(activeProject)
  );
  const [motion, setMotion] = useState<CartridgeMotion>(
    activeProject ? 'seated' : 'empty'
  );
  const [isBooting, setIsBooting] = useState(false);

  useEffect(() => {
    onHardwareStateChange?.({ isPoweredOn, lcdPalette, screenMode });
  }, [isPoweredOn, lcdPalette, screenMode, onHardwareStateChange]);

  const isPoweredOnRef = useRef(isPoweredOn);
  isPoweredOnRef.current = isPoweredOn;

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  // Trigger physical insert/eject animations without overriding the ON/OFF power switch
  useEffect(() => {
    if (!activeProject) {
      if (displayedProject) {
        playCartridgeEject();
      }
      clearTimers();
      setDisplayedProject(null);
      setMotion('empty');
      setIsBooting(false);
      return;
    }

    if (displayedProject && activeProject.id === displayedProject.id) {
      if (activeProject !== displayedProject) {
        setDisplayedProject(activeProject);
      }
      return;
    }

    clearTimers();
    const powered = isPoweredOnRef.current;

    // First cartridge insertion from empty slot
    if (!displayedProject) {
      playCartridgeInsert();
      setDisplayedProject(activeProject);
      setMotion('inserting');
      if (powered) setIsBooting(true);

      const t1 = window.setTimeout(() => {
        setMotion('seated');
      }, 60);

      timersRef.current.push(t1);

      if (powered) {
        const t2 = window.setTimeout(() => {
          setIsBooting(false);
        }, 480);
        timersRef.current.push(t2);
      }
      return;
    }

    // Swapping from one cartridge to another
    playCartridgeEject();
    setMotion('ejecting');
    if (powered) setIsBooting(true);

    const t1 = window.setTimeout(() => {
      playCartridgeInsert();
      setDisplayedProject(activeProject);
      setMotion('inserting');
    }, 230);

    const t2 = window.setTimeout(() => {
      setMotion('seated');
      setIsBooting(false);
    }, 520);

    timersRef.current.push(t1, t2);
  }, [activeProject, displayedProject]);

  const togglePower = useCallback(() => {
    clearTimers();
    const next = !isPoweredOnRef.current;
    setIsPoweredOn(next);
    if (next) {
      playPowerOn();
    } else {
      playPowerOff();
    }
    if (next && activeProject) {
      setIsBooting(true);
      const t = window.setTimeout(() => setIsBooting(false), 480);
      timersRef.current.push(t);
    } else {
      setIsBooting(false);
    }
  }, [activeProject]);

  const toggleLcdPalette = useCallback(() => {
    playPaletteToggle();
    setLcdPalette((prev) => (prev === '16bit' ? 'dmg' : '16bit'));
  }, []);

  const cycleProject = useCallback(
    (delta: -1 | 1) => {
      if (!isPoweredOn || !activeProject || projects.length === 0) return;
      const idx = projects.findIndex((p) => p.id === activeProject.id);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = (safeIdx + delta + projects.length) % projects.length;
      onSelectProject(projects[nextIdx].id);
    },
    [isPoweredOn, projects, activeProject, onSelectProject]
  );

  const toggleScreenMode = useCallback(
    (delta: -1 | 1 = 1) => {
      if (!isPoweredOn || !activeProject) return;
      setScreenMode((prev) => {
        const idx = SCREEN_MODES.indexOf(prev);
        const safeIdx = idx === -1 ? 0 : idx;
        return SCREEN_MODES[(safeIdx + delta + SCREEN_MODES.length) % SCREEN_MODES.length];
      });
    },
    [isPoweredOn, activeProject]
  );

  const pressA = useCallback(() => {
    if (!isPoweredOn || !activeProject) return;
    onOpenCase(activeProject);
  }, [activeProject, isPoweredOn, onOpenCase]);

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
        !activeProject ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        document.querySelector('.modal-backdrop')
      ) {
        return;
      }
      if (e.key === 'ArrowUp') {
        if (activeProject.id === SECRET_MARIO_ID) return;
        e.preventDefault();
        cycleProject(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        cycleProject(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        toggleScreenMode(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        toggleScreenMode(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPoweredOn, activeProject, cycleProject, toggleScreenMode]);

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
