import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CartridgeShellColor,
  MODULE_ORDER,
  ModuleId,
  PROJECTS,
  ProjectCartridge,
  SECRET_MARIO_ID,
  SECRET_MARIO_PROJECT,
  SECRET_SHELL_ID,
  SECRET_SHELL_PROJECT,
  SECRET_SYNTH_ID,
  SECRET_SYNTH_PROJECT,
  TrayFilter,
} from './data/portfolio';
import { usePreferences } from './hooks/usePreferences';
import { usePageNavigation } from './hooks/usePageNavigation';
import { useKonamiCode } from './hooks/useKonamiCode';
import { defaultStorage } from './services/storage';
import { playSecretChime } from './services/retroAudio';
import { TopBar } from './components/TopBar';
import { HeroConsole } from './components/HeroConsole';
import { CartridgeBay } from './components/CartridgeBay';
import { PatchbaySection } from './components/PatchbaySection';
import { QuestLogSection } from './components/QuestLogSection';
import { ExpansionPaks } from './components/ExpansionPaks';
import { IoPortsFooter } from './components/IoPortsFooter';
import { CaseModal } from './components/CaseModal';
import { CvModal } from './components/CvModal';
import { ShellModal } from './components/ShellModal';
import { PageNavigator } from './components/ui/PageNavigator';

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

export function App() {
  const { lang, setLang, theme, setTheme } = usePreferences();
  const { activePage, currentIndex, totalPages, goToPage, goPrev, goNext } =
    usePageNavigation();

  const [filter, setFilter] = useState<TrayFilter>('all');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<ProjectCartridge | null>(null);
  const [shellUnlocked, setShellUnlocked] = useState<boolean>(
    () => defaultStorage.getItem(SHELL_UNLOCK_KEY) === '1'
  );
  const [marioUnlocked, setMarioUnlocked] = useState<boolean>(
    () => defaultStorage.getItem(MARIO_UNLOCK_KEY) === '1'
  );
  const [synthUnlocked, setSynthUnlocked] = useState<boolean>(
    () => defaultStorage.getItem(SYNTH_UNLOCK_KEY) === '1'
  );
  const [shellOverrides, setShellOverrides] = useState<Record<string, CartridgeShellColor>>(
    loadShellOverrides
  );
  const [isShellOpen, setIsShellOpen] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [toastState, setToastState] = useState<{ id: number; msg: string } | null>(null);

  const projectsWithColors = useMemo(
    () =>
      PROJECTS.map((p) =>
        shellOverrides[p.id] ? { ...p, shellColor: shellOverrides[p.id] } : p
      ),
    [shellOverrides]
  );

  // Single source of truth for modal body scroll lock (prevents modal-to-modal lock bugs)
  useEffect(() => {
    document.body.style.overflow = modalProject || isShellOpen || isCvOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalProject, isShellOpen, isCvOpen]);

  const showToast = useCallback((msg: string) => {
    const id = Date.now();
    setToastState({ id, msg });
    window.setTimeout(() => {
      setToastState((prev) => (prev?.id === id ? null : prev));
    }, 4200);
  }, []);

  const handleUnlockShell = useCallback(() => {
    setShellUnlocked(true);
    defaultStorage.setItem(SHELL_UNLOCK_KEY, '1');
    setFilter('secret');
    setActiveProjectId(SECRET_SHELL_ID);
    playSecretChime('square');
    showToast(
      lang === 'pt'
        ? 'CARTUCHO SECRETO DESBLOQUEADO · CY-00 // SHELL.ROM'
        : 'SECRET ROM UNLOCKED · CY-00 // SHELL.ROM'
    );
    setModalProject(null);
    setIsShellOpen(true);
  }, [lang, showToast]);

  const handleUnlockMario = useCallback(() => {
    setMarioUnlocked(true);
    defaultStorage.setItem(MARIO_UNLOCK_KEY, '1');
    setFilter('secret');
    setActiveProjectId(SECRET_MARIO_ID);
    playSecretChime('square');
    showToast(
      lang === 'pt'
        ? '1-UP! CARTUCHO SECRETO DESBLOQUEADO · CY-1UP // JUMP.ROM'
        : '1-UP! SECRET ROM UNLOCKED · CY-1UP // JUMP.ROM'
    );
  }, [lang, showToast]);

  const handleUnlockSynth = useCallback(() => {
    setSynthUnlocked(true);
    defaultStorage.setItem(SYNTH_UNLOCK_KEY, '1');
    setFilter('secret');
    setActiveProjectId(SECRET_SYNTH_ID);
    playSecretChime('square');
    showToast(
      lang === 'pt'
        ? '♪ SYNTH DESBLOQUEADO · CY-88 // SYNTH.ROM'
        : '♪ SYNTH UNLOCKED · CY-88 // SYNTH.ROM'
    );
  }, [lang, showToast]);

  const handleUnlockAllSecrets = useCallback(() => {
    setShellUnlocked(true);
    setMarioUnlocked(true);
    setSynthUnlocked(true);
    defaultStorage.setItem(SHELL_UNLOCK_KEY, '1');
    defaultStorage.setItem(MARIO_UNLOCK_KEY, '1');
    defaultStorage.setItem(SYNTH_UNLOCK_KEY, '1');
    setFilter('secret');
    playSecretChime('square');
    showToast(
      lang === 'pt'
        ? 'TODOS OS 3 CARTUCHOS SECRETOS DESBLOQUEADOS!'
        : 'ALL 3 SECRET CARTRIDGES UNLOCKED!'
    );
  }, [lang, showToast]);

  const handleLockShell = useCallback(
    (all = false) => {
      setShellUnlocked(false);
      defaultStorage.setItem(SHELL_UNLOCK_KEY, '0');
      if (all) {
        setMarioUnlocked(false);
        setSynthUnlocked(false);
        defaultStorage.setItem(MARIO_UNLOCK_KEY, '0');
        defaultStorage.setItem(SYNTH_UNLOCK_KEY, '0');
        setFilter((prev) => (prev === 'secret' ? 'all' : prev));
        setActiveProjectId((prev) =>
          prev === SECRET_SHELL_ID ||
          prev === SECRET_MARIO_ID ||
          prev === SECRET_SYNTH_ID
            ? null
            : prev
        );
        return;
      }
      setFilter((prev) =>
        prev === 'secret' && !marioUnlocked && !synthUnlocked ? 'all' : prev
      );
      setActiveProjectId((prev) => (prev === SECRET_SHELL_ID ? null : prev));
    },
    [marioUnlocked, synthUnlocked]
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

  const filteredProjects =
    filter === 'all' || filter === 'secret'
      ? projectsWithColors
      : projectsWithColors.filter((p) => p.module === filter);

  const activeProject =
    activeProjectId === SECRET_SHELL_ID
      ? SECRET_SHELL_PROJECT
      : activeProjectId === SECRET_MARIO_ID
        ? SECRET_MARIO_PROJECT
        : activeProjectId === SECRET_SYNTH_ID
          ? SECRET_SYNTH_PROJECT
          : activeProjectId
            ? projectsWithColors.find((p) => p.id === activeProjectId) ?? null
            : null;

  const handleOpenCase = useCallback((proj: ProjectCartridge) => {
    if (proj.id === SECRET_MARIO_ID || proj.id === SECRET_SYNTH_ID) return;
    if (proj.isSecret || proj.id === SECRET_SHELL_ID) {
      setIsShellOpen(true);
      return;
    }
    setModalProject(proj);
  }, []);

  const handleCycleModule = () => {
    const cycle: TrayFilter[] = ['all', ...MODULE_ORDER];
    const idx = cycle.indexOf(filter);
    const nextFilter = cycle[(idx + 1) % cycle.length];
    setFilter(nextFilter);
  };

  const handleSelectModuleFromStack = (modId: ModuleId) => {
    setFilter(modId);
    goToPage('home');
    window.setTimeout(() => {
      document.getElementById('cartridge-tray')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const modalIndex = modalProject
    ? PROJECTS.findIndex((p) => p.id === modalProject.id)
    : -1;

  const stepModalProject = (delta: -1 | 1) => {
    if (modalIndex === -1) return;
    const nextIdx = (modalIndex + delta + PROJECTS.length) % PROJECTS.length;
    const next = PROJECTS[nextIdx];
    setModalProject(next);
    setActiveProjectId(next.id);
  };

  return (
    <div className="app-shell">
      <TopBar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onChangeTheme={setTheme}
        activePage={activePage}
        onSelectPage={goToPage}
        onOpenCvModal={() => setIsCvOpen(true)}
      />

      <main className="page-viewport" key={activePage}>
        {activePage === 'home' && (
          <>
            <HeroConsole
              lang={lang}
              projects={filteredProjects}
              activeProject={activeProject}
              onSelectProject={setActiveProjectId}
              onEjectProject={() => setActiveProjectId(null)}
              onCycleModule={handleCycleModule}
              onOpenCase={handleOpenCase}
              onKonamiInput={pushKonamiInput}
              onUnlockMario={handleUnlockMario}
              onUnlockSynth={handleUnlockSynth}
            />
            <CartridgeBay
              lang={lang}
              projects={projectsWithColors}
              filter={filter}
              onChangeFilter={setFilter}
              activeProjectId={activeProjectId}
              onSelectProject={setActiveProjectId}
              onEjectProject={() => setActiveProjectId(null)}
              onOpenModal={handleOpenCase}
              shellUnlocked={shellUnlocked}
              marioUnlocked={marioUnlocked}
              synthUnlocked={synthUnlocked}
              onOpenShell={() => setIsShellOpen(true)}
            />
          </>
        )}

        {activePage === 'engineering' && (
          <div className="stacked-page">
            <PatchbaySection lang={lang} onSelectModule={handleSelectModuleFromStack} />
            <QuestLogSection lang={lang} />
          </div>
        )}

        {activePage === 'lab' && <ExpansionPaks lang={lang} />}
        {activePage === 'contact' && (
          <IoPortsFooter lang={lang} onOpenCvModal={() => setIsCvOpen(true)} />
        )}
      </main>

      <PageNavigator
        lang={lang}
        activePage={activePage}
        currentIndex={currentIndex}
        totalPages={totalPages}
        onSelectPage={goToPage}
        onPrev={goPrev}
        onNext={goNext}
      />

      <CaseModal
        project={modalProject}
        lang={lang}
        onClose={() => setModalProject(null)}
        onPrevProject={() => stepModalProject(-1)}
        onNextProject={() => stepModalProject(1)}
        positionLabel={
          modalIndex >= 0 ? `${modalIndex + 1} / ${PROJECTS.length}` : undefined
        }
      />

      <CvModal
        isOpen={isCvOpen}
        lang={lang}
        onClose={() => setIsCvOpen(false)}
      />

      <ShellModal
        isOpen={isShellOpen}
        lang={lang}
        theme={theme}
        onClose={() => setIsShellOpen(false)}
        onOpenProject={(proj) => {
          setActiveProjectId(proj.id);
          setModalProject(proj);
        }}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        onToggleLang={() => setLang(lang === 'pt' ? 'en' : 'pt')}
        onPaintCartridge={handlePaintCartridge}
        onUnlockAllSecrets={handleUnlockAllSecrets}
        onLockShell={handleLockShell}
      />

      {toastState && (
        <div
          key={toastState.id}
          className="secret-toast"
          role="status"
          aria-live="polite"
        >
          <span className="secret-toast-star">★</span>
          <span>{toastState.msg}</span>
        </div>
      )}
    </div>
  );
}

export default App;
