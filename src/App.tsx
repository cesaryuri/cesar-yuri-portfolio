import { useCallback, useEffect, useState } from 'react';
import {
  MODULE_ORDER,
  ModuleId,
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
import { useSecrets } from './hooks/useSecrets';
import { ConsoleHardwareState } from './hooks/useConsoleState';
import { TopBar } from './components/TopBar';
import { HeroConsole } from './components/HeroConsole';
import { CartridgeBay } from './components/CartridgeBay';
import { PatchbaySection } from './components/PatchbaySection';
import { QuestLogSection } from './components/QuestLogSection';
import { ExpansionPaks } from './components/ExpansionPaks';
import { IoPortsFooter } from './components/IoPortsFooter';
import { CaseModal } from './components/CaseModal';
import { ShellModal } from './components/ShellModal';
import { PageNavigator } from './components/ui/PageNavigator';
import { trackEvent } from './services/telemetry';

export function App() {
  const { lang, setLang, theme, setTheme } = usePreferences();
  const { activePage, currentIndex, totalPages, goToPage, goPrev, goNext } =
    usePageNavigation();

  const [filter, setFilter] = useState<TrayFilter>('all');
  const [trayPage, setTrayPage] = useState(1);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<ProjectCartridge | null>(null);
  const [isShellOpen, setIsShellOpen] = useState(false);
  const [consoleHardwareState, setConsoleHardwareState] =
    useState<ConsoleHardwareState>({
      isPoweredOn: false,
      lcdPalette: '16bit',
      screenMode: 'overview',
    });

  const handleCloseCaseModal = useCallback(() => setModalProject(null), []);
  const handleOpenShellModal = useCallback(() => setIsShellOpen(true), []);
  const handleCloseShellModal = useCallback(() => setIsShellOpen(false), []);
  const handleOpenProjectFromShell = useCallback((proj: ProjectCartridge) => {
    setActiveProjectId(proj.id);
    setModalProject(proj);
  }, []);
  const handleToggleTheme = useCallback(
    () => setTheme(theme === 'light' ? 'dark' : 'light'),
    [theme, setTheme]
  );
  const handleToggleLang = useCallback(
    () => setLang(lang === 'pt' ? 'en' : 'pt'),
    [lang, setLang]
  );

  const {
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
  } = useSecrets({
    lang,
    onSelectFilter: setFilter,
    onSelectProject: setActiveProjectId,
    onOpenShellModal: handleOpenShellModal,
    onCloseCaseModal: handleCloseCaseModal,
  });

  // Deep-link support: open ?project=cy-01 (or project id) on initial load
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('project')?.trim().toLowerCase();
    if (!param) return;
    const match = projectsWithColors.find(
      (p) => p.code.toLowerCase() === param || p.id.toLowerCase() === param
    );
    if (match) {
      setActiveProjectId(match.id);
      setModalProject(match);
      trackEvent('project_opened', { code: match.code, module: match.module, via: 'deep_link' });
    }
    // Run only once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track SPA page transitions in PostHog
  useEffect(() => {
    trackEvent('page_viewed', { page: activePage });
  }, [activePage]);

  // Keep ?project= query param synced with the currently open CaseModal
  useEffect(() => {
    const url = new URL(window.location.href);
    const nextCode = modalProject ? modalProject.code.toLowerCase() : null;
    if (nextCode) {
      if (url.searchParams.get('project') !== nextCode) {
        url.searchParams.set('project', nextCode);
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
    } else if (url.searchParams.has('project')) {
      url.searchParams.delete('project');
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, [modalProject]);

  // Single source of truth for modal scroll lock (both html & body prevent background scroll)
  useEffect(() => {
    const locked = Boolean(modalProject || isShellOpen);
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [modalProject, isShellOpen]);

  const unlockedSecrets: ProjectCartridge[] = [];
  if (shellUnlocked) unlockedSecrets.push(SECRET_SHELL_PROJECT);
  if (marioUnlocked) unlockedSecrets.push(SECRET_MARIO_PROJECT);
  if (synthUnlocked) unlockedSecrets.push(SECRET_SYNTH_PROJECT);

  const filteredProjects =
    filter === 'secret'
      ? unlockedSecrets.length > 0
        ? unlockedSecrets
        : projectsWithColors
      : filter === 'all'
        ? [...projectsWithColors, ...unlockedSecrets]
        : projectsWithColors.filter((p) => p.module === filter);

  const activeProject = resolveActiveProject(activeProjectId);

  const handleOpenCase = useCallback((proj: ProjectCartridge) => {
    if (proj.id === SECRET_MARIO_ID || proj.id === SECRET_SYNTH_ID) return;
    if (proj.isSecret || proj.id === SECRET_SHELL_ID) {
      setIsShellOpen(true);
      return;
    }
    trackEvent('project_opened', { code: proj.code, module: proj.module, via: 'ui' });
    setModalProject(proj);
  }, []);

  const handleSelectProject = useCallback(
    (id: string) => {
      setActiveProjectId(id);
      const match = resolveActiveProject(id);
      if (match) {
        trackEvent('cartridge_inserted', { code: match.code, module: match.module });
      }
    },
    [resolveActiveProject]
  );

  const handleCycleModule = () => {
    const cycle: TrayFilter[] = ['all', ...MODULE_ORDER];
    const idx = cycle.indexOf(filter);
    setFilter(cycle[(idx + 1) % cycle.length]);
  };

  const handleSelectModuleFromStack = (modId: ModuleId) => {
    setFilter(modId);
    goToPage('home');
    window.setTimeout(() => {
      document.getElementById('cartridge-tray')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const modalIndex = modalProject
    ? projectsWithColors.findIndex((p) => p.id === modalProject.id)
    : -1;

  const stepModalProject = (delta: -1 | 1) => {
    if (modalIndex === -1) return;
    const nextIdx = (modalIndex + delta + projectsWithColors.length) % projectsWithColors.length;
    const next = projectsWithColors[nextIdx];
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
      />

      <main className="page-viewport" key={activePage}>
        {activePage === 'home' && (
          <>
            <HeroConsole
              lang={lang}
              projects={filteredProjects}
              activeProject={activeProject}
              initialHardwareState={consoleHardwareState}
              onHardwareStateChange={setConsoleHardwareState}
              onSelectProject={handleSelectProject}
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
              currentPage={trayPage}
              onChangePage={setTrayPage}
              activeProjectId={activeProjectId}
              onSelectProject={handleSelectProject}
              onEjectProject={() => setActiveProjectId(null)}
              onOpenModal={handleOpenCase}
              shellUnlocked={shellUnlocked}
              marioUnlocked={marioUnlocked}
              synthUnlocked={synthUnlocked}
              onOpenShell={handleOpenShellModal}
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
        {activePage === 'contact' && <IoPortsFooter lang={lang} />}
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
        onClose={handleCloseCaseModal}
        onPrevProject={() => stepModalProject(-1)}
        onNextProject={() => stepModalProject(1)}
        positionLabel={
          modalIndex >= 0 ? `${modalIndex + 1} / ${projectsWithColors.length}` : undefined
        }
      />

      <ShellModal
        isOpen={isShellOpen}
        lang={lang}
        theme={theme}
        onClose={handleCloseShellModal}
        onOpenProject={handleOpenProjectFromShell}
        onToggleTheme={handleToggleTheme}
        onToggleLang={handleToggleLang}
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
