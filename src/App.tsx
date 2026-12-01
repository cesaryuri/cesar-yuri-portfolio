import { useState } from 'react';
import { ModuleId, PROJECTS, ProjectCartridge } from './data/portfolio';
import { usePreferences } from './hooks/usePreferences';
import { TopBar } from './components/TopBar';
import { HeroConsole } from './components/HeroConsole';
import { CartridgeBay } from './components/CartridgeBay';
import { PatchbaySection } from './components/PatchbaySection';
import { QuestLogSection } from './components/QuestLogSection';
import { ExpansionPaks } from './components/ExpansionPaks';
import { IoPortsFooter } from './components/IoPortsFooter';
import { CaseModal } from './components/CaseModal';

export function App() {
  const { lang, setLang, theme, setTheme } = usePreferences();
  const [filter, setFilter] = useState<'all' | ModuleId>('all');
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<ProjectCartridge | null>(null);

  const handleSelectModuleFromHero = (mod: ModuleId) => {
    setFilter(mod);
    const first = PROJECTS.find((p) => p.module === mod);
    if (first) setActiveProjectId(first.id);
  };

  return (
    <>
      <TopBar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onChangeTheme={setTheme}
      />
      <main>
        <HeroConsole
          lang={lang}
          onSelectModuleFilter={handleSelectModuleFromHero}
        />
        <CartridgeBay
          lang={lang}
          filter={filter}
          onChangeFilter={setFilter}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
          onOpenModal={setModalProject}
        />
        <PatchbaySection lang={lang} />
        <QuestLogSection lang={lang} />
        <ExpansionPaks lang={lang} />
      </main>
      <IoPortsFooter lang={lang} />
      <CaseModal
        project={modalProject}
        lang={lang}
        onClose={() => setModalProject(null)}
      />
    </>
  );
}

export default App;
