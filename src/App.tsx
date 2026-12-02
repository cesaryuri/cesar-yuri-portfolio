import { useState } from 'react';
import { MODULE_ORDER, ModuleId, PROJECTS, ProjectCartridge } from './data/portfolio';
import { usePreferences } from './hooks/usePreferences';
import { usePageNavigation } from './hooks/usePageNavigation';
import { TopBar } from './components/TopBar';
import { HeroConsole } from './components/HeroConsole';
import { CartridgeBay } from './components/CartridgeBay';
import { PatchbaySection } from './components/PatchbaySection';
import { QuestLogSection } from './components/QuestLogSection';
import { ExpansionPaks } from './components/ExpansionPaks';
import { IoPortsFooter } from './components/IoPortsFooter';
import { CaseModal } from './components/CaseModal';
import { PageNavigator } from './components/ui/PageNavigator';

export function App() {
  const { lang, setLang, theme, setTheme } = usePreferences();
  const { activePage, currentIndex, totalPages, goToPage, goPrev, goNext } =
    usePageNavigation();

  const [filter, setFilter] = useState<'all' | ModuleId>('all');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<ProjectCartridge | null>(null);

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.module === filter);

  const activeProject = activeProjectId
    ? PROJECTS.find((p) => p.id === activeProjectId) ?? null
    : null;

  const handleCycleModule = () => {
    const cycle: ('all' | ModuleId)[] = ['all', ...MODULE_ORDER];
    const nextFilter = cycle[(cycle.indexOf(filter) + 1) % cycle.length];
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.module === nextFilter);
    if (nextList[0]) setActiveProjectId(nextList[0].id);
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
              onOpenCase={setModalProject}
            />
            <CartridgeBay
              lang={lang}
              filter={filter}
              onChangeFilter={setFilter}
              activeProjectId={activeProjectId}
              onSelectProject={setActiveProjectId}
              onEjectProject={() => setActiveProjectId(null)}
              onOpenModal={setModalProject}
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
        onClose={() => setModalProject(null)}
        onPrevProject={() => stepModalProject(-1)}
        onNextProject={() => stepModalProject(1)}
        positionLabel={
          modalIndex >= 0 ? `${modalIndex + 1} / ${PROJECTS.length}` : undefined
        }
      />
    </div>
  );
}

export default App;
