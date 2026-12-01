import { useState } from 'react';
import { ModuleId, PROJECTS, ProjectCartridge } from './data/portfolio';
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
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<ProjectCartridge | null>(null);

  const handleSelectModuleFromHero = (mod: ModuleId) => {
    setFilter(mod);
    const first = PROJECTS.find((p) => p.module === mod);
    if (first) setActiveProjectId(first.id);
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
          <HeroConsole
            lang={lang}
            onSelectModuleFilter={handleSelectModuleFromHero}
            onNavigatePage={goToPage}
          />
        )}

        {activePage === 'modules' && (
          <CartridgeBay
            lang={lang}
            filter={filter}
            onChangeFilter={setFilter}
            activeProjectId={activeProjectId}
            onSelectProject={setActiveProjectId}
            onOpenModal={setModalProject}
          />
        )}

        {activePage === 'patchbay' && <PatchbaySection lang={lang} />}
        {activePage === 'questlog' && <QuestLogSection lang={lang} />}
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
      />
    </div>
  );
}

export default App;
