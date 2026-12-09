import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CartridgeShellColor,
  Lang,
  PROJECTS,
  ProjectCartridge,
  SECRET_MARIO_ID,
  SECRET_MARIO_PROJECT,
  SECRET_SHELL_ID,
  SECRET_SHELL_PROJECT,
  SECRET_SYNTH_ID,
  SECRET_SYNTH_PROJECT,
  TrayFilter,
} from '../data/portfolio';
import { useKonamiCode } from './useKonamiCode';
import { defaultStorage } from '../services/storage';
import {
  playButtonB,
  playOneUpChime,
  playSecretChime,
  playSynthUnlockChord,
} from '../services/retroAudio';
import { trackEvent } from '../services/telemetry';

const SHELL_UNLOCK_KEY = 'cy-shell-unlocked';
const MARIO_UNLOCK_KEY = 'cy-mario-unlocked';
const SYNTH_UNLOCK_KEY = 'cy-synth-unlocked';
const SHELL_COLORS_KEY = 'cy-shell-colors';

function loadShellOverrides(): Record<string, CartridgeShellColor> {
  try {
    const raw = defaultStorage.getItem(SHELL_COLORS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, CartridgeShellColor>) : {};
  } catch {
    return {};
  }
}

interface Params {
  lang: Lang;
  onSelectFilter: (updater: TrayFilter | ((prev: TrayFilter) => TrayFilter)) => void;
  onSelectProject: (updater: string | null | ((prev: string | null) => string | null)) => void;
  onOpenShellModal: () => void;
  onCloseCaseModal: () => void;
}

export function useSecrets({
  lang,
  onSelectFilter,
  onSelectProject,
  onOpenShellModal,
  onCloseCaseModal,
}: Params) {
  const [shellUnlocked, setShellUnlocked] = useState<boolean>(
    () => defaultStorage.getItem(SHELL_UNLOCK_KEY) === '1'
  );
  const [marioUnlocked, setMarioUnlocked] = useState<boolean>(
    () => defaultStorage.getItem(MARIO_UNLOCK_KEY) === '1'
  );
  const [synthUnlocked, setSynthUnlocked] = useState<boolean>(
    () => defaultStorage.getItem(SYNTH_UNLOCK_KEY) === '1'
  );
  const [shellOverrides, setShellOverrides] = useState<
    Record<string, CartridgeShellColor>
  >(loadShellOverrides);
  const [toastState, setToastState] = useState<{ id: number; msg: string } | null>(
    null
  );

  const projectsWithColors = useMemo(
    () =>
      PROJECTS.map((p) =>
        shellOverrides[p.id] ? { ...p, shellColor: shellOverrides[p.id] } : p
      ),
    [shellOverrides]
  );

  const toastIdRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    const id = ++toastIdRef.current;
    setToastState({ id, msg });
    toastTimerRef.current = window.setTimeout(() => {
      setToastState((prev) => (prev?.id === id ? null : prev));
      toastTimerRef.current = null;
    }, 4200);
  }, []);

  const handleUnlockShell = useCallback(() => {
    if (shellUnlocked) {
      playButtonB();
      showToast(
        lang === 'pt'
          ? 'CY-00 // SHELL.ROM JÁ ESTÁ DESBLOQUEADO'
          : 'CY-00 // SHELL.ROM ALREADY UNLOCKED'
      );
      return;
    }
    setShellUnlocked(true);
    defaultStorage.setItem(SHELL_UNLOCK_KEY, '1');
    trackEvent('secret_unlocked', { secret: 'CY-00', method: 'konami' });
    onSelectFilter('secret');
    onSelectProject(SECRET_SHELL_ID);
    playSecretChime('square');
    showToast(
      lang === 'pt'
        ? 'CARTUCHO SECRETO DESBLOQUEADO · CY-00 // SHELL.ROM'
        : 'SECRET ROM UNLOCKED · CY-00 // SHELL.ROM'
    );
    onCloseCaseModal();
    onOpenShellModal();
  }, [
    shellUnlocked,
    lang,
    onCloseCaseModal,
    onOpenShellModal,
    onSelectFilter,
    onSelectProject,
    showToast,
  ]);

  const handleUnlockMario = useCallback(() => {
    if (marioUnlocked) {
      playButtonB();
      showToast(
        lang === 'pt'
          ? 'CY-1UP // JUMP.ROM JÁ ESTÁ NA BANDEJA'
          : 'CY-1UP // JUMP.ROM ALREADY IN TRAY'
      );
      return;
    }
    setMarioUnlocked(true);
    defaultStorage.setItem(MARIO_UNLOCK_KEY, '1');
    trackEvent('secret_unlocked', { secret: 'CY-1UP', method: 'bezel_taps' });
    onSelectFilter('secret');
    onSelectProject(SECRET_MARIO_ID);
    playOneUpChime();
    showToast(
      lang === 'pt'
        ? '1-UP! CARTUCHO SECRETO DESBLOQUEADO · CY-1UP // JUMP.ROM'
        : '1-UP! SECRET ROM UNLOCKED · CY-1UP // JUMP.ROM'
    );
  }, [marioUnlocked, lang, onSelectFilter, onSelectProject, showToast]);

  const handleUnlockSynth = useCallback(() => {
    if (synthUnlocked) {
      playButtonB();
      showToast(
        lang === 'pt'
          ? 'CY-88 // SYNTH.ROM JÁ ESTÁ NA BANDEJA'
          : 'CY-88 // SYNTH.ROM ALREADY IN TRAY'
      );
      return;
    }
    setSynthUnlocked(true);
    defaultStorage.setItem(SYNTH_UNLOCK_KEY, '1');
    trackEvent('secret_unlocked', { secret: 'CY-88', method: 'speaker_taps' });
    onSelectFilter('secret');
    onSelectProject(SECRET_SYNTH_ID);
    playSynthUnlockChord();
    showToast(
      lang === 'pt'
        ? '♪ SYNTH DESBLOQUEADO · CY-88 // SYNTH.ROM'
        : '♪ SYNTH UNLOCKED · CY-88 // SYNTH.ROM'
    );
  }, [synthUnlocked, lang, onSelectFilter, onSelectProject, showToast]);

  const handleUnlockAllSecrets = useCallback(() => {
    if (shellUnlocked && marioUnlocked && synthUnlocked) {
      playButtonB();
      showToast(
        lang === 'pt'
          ? 'TODOS OS CARTUCHOS SECRETOS JÁ ESTÃO DESBLOQUEADOS'
          : 'ALL SECRET CARTRIDGES ARE ALREADY UNLOCKED'
      );
      return;
    }
    setShellUnlocked(true);
    setMarioUnlocked(true);
    setSynthUnlocked(true);
    defaultStorage.setItem(SHELL_UNLOCK_KEY, '1');
    defaultStorage.setItem(MARIO_UNLOCK_KEY, '1');
    defaultStorage.setItem(SYNTH_UNLOCK_KEY, '1');
    trackEvent('secret_unlocked', { secret: 'ALL', method: 'terminal' });
    onSelectFilter('secret');
    playSecretChime('square');
    showToast(
      lang === 'pt'
        ? 'TODOS OS 3 CARTUCHOS SECRETOS DESBLOQUEADOS!'
        : 'ALL 3 SECRET CARTRIDGES UNLOCKED!'
    );
  }, [shellUnlocked, marioUnlocked, synthUnlocked, lang, onSelectFilter, showToast]);

  const handleLockShell = useCallback(
    (all = false) => {
      setShellUnlocked(false);
      defaultStorage.setItem(SHELL_UNLOCK_KEY, '0');
      if (all) {
        setMarioUnlocked(false);
        setSynthUnlocked(false);
        defaultStorage.setItem(MARIO_UNLOCK_KEY, '0');
        defaultStorage.setItem(SYNTH_UNLOCK_KEY, '0');
        onSelectFilter((prev) => (prev === 'secret' ? 'all' : prev));
        onSelectProject((prev) =>
          prev === SECRET_SHELL_ID ||
          prev === SECRET_MARIO_ID ||
          prev === SECRET_SYNTH_ID
            ? null
            : prev
        );
        return;
      }
      onSelectFilter((prev) =>
        prev === 'secret' && !marioUnlocked && !synthUnlocked ? 'all' : prev
      );
      onSelectProject((prev) => (prev === SECRET_SHELL_ID ? null : prev));
    },
    [marioUnlocked, synthUnlocked, onSelectFilter, onSelectProject]
  );

  const handlePaintCartridge = useCallback(
    (projectId: string | 'reset', color?: CartridgeShellColor) => {
      if (projectId === 'reset') {
        setShellOverrides({});
        defaultStorage.setItem(SHELL_COLORS_KEY, '{}');
        return;
      }
      if (!color) return;
      setShellOverrides((prev) => {
        const next = { ...prev, [projectId]: color };
        defaultStorage.setItem(SHELL_COLORS_KEY, JSON.stringify(next));
        return next;
      });
    },
    []
  );

  const { pushInput: pushKonamiInput } = useKonamiCode(handleUnlockShell);

  const resolveActiveProject = useCallback(
    (id: string | null): ProjectCartridge | null => {
      if (id === SECRET_SHELL_ID) return SECRET_SHELL_PROJECT;
      if (id === SECRET_MARIO_ID) return SECRET_MARIO_PROJECT;
      if (id === SECRET_SYNTH_ID) return SECRET_SYNTH_PROJECT;
      return id ? projectsWithColors.find((p) => p.id === id) ?? null : null;
    },
    [projectsWithColors]
  );

  return {
    shellUnlocked,
    marioUnlocked,
    synthUnlocked,
    projectsWithColors,
    toastState,
    pushKonamiInput,
    handleUnlockMario,
    handleUnlockSynth,
    handleUnlockAllSecrets,
    handleLockShell,
    handlePaintCartridge,
    resolveActiveProject,
  };
}
