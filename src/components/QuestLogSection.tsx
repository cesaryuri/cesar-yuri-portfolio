import { useState } from 'react';
import { Lang, UI_COPY } from '../data/portfolio';
import { playDpadClick } from '../services/retroAudio';
import { SectionHeader } from './ui/SectionHeader';

interface Props {
  lang: Lang;
}

export function QuestLogSection({ lang }: Props) {
  const copy = UI_COPY[lang];
  const [activeIndex, setActiveIndex] = useState(1);

  const safeIndex = activeIndex < copy.quests.length ? activeIndex : 0;
  const activeGroup = copy.quests[safeIndex];

  const handleSelectTab = (idx: number) => {
    if (idx === safeIndex) return;
    playDpadClick();
    setActiveIndex(idx);
  };

  return (
    <section id="questlog" className="section">
      <div className="container">
        <SectionHeader
          kicker={copy.questKicker}
          serigraphy="SAVE SLOT 01 // CHRONICLE"
          title={copy.questTitle}
        />

        <div className="quest-chassis">
          <div className="rpg-window">
            <div className="rpg-window-top">
              <span>★ QUEST LOG // CESAR_YURI.SAV</span>
              <span>PE · BRAZIL</span>
            </div>

            <div className="quest-tabs" role="tablist" aria-label={copy.questTitle}>
              {copy.quests.map((group, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={group.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`quest-tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelectTab(idx)}
                  >
                    <span className="quest-tab-cursor" aria-hidden="true">
                      {isActive ? '▶' : '◆'}
                    </span>
                    <span>{group.title}</span>
                    <span className="quest-tab-count">({group.entries.length})</span>
                  </button>
                );
              })}
            </div>

            {activeGroup && (
              <div className="quest-group" role="tabpanel" key={activeGroup.title}>
                <h3 className="quest-group-title">
                  <span aria-hidden="true">◆</span>
                  {activeGroup.title}
                  <span className="quest-group-rule" aria-hidden="true" />
                </h3>
                <div className="quest-list">
                  {activeGroup.entries.map((q) => (
                    <div className="quest-item" key={q.title}>
                      <div className="quest-tag">
                        <span>★</span>
                        <span>{q.tag}</span>
                      </div>
                      <div>
                        <div className="quest-title">{q.title}</div>
                        <p className="quest-desc">{q.desc}</p>
                        {q.tags && q.tags.length > 0 && (
                          <div className="quest-tags">
                            {q.tags.map((tag) => (
                              <span className="quest-tag-chip" key={tag}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        {q.credentialUrl && (
                          <a
                            className="quest-credential-link"
                            href={q.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {copy.credentialLinkLabel} <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                {activeGroup.linkLabel && activeGroup.linkUrl && (
                  <a
                    className="quest-all-courses-link"
                    href={activeGroup.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {activeGroup.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}

            <div className="pcb-clue-row">
              <span className="pcb-clue pcb-clue-screen" aria-hidden="true">
                PCB-02 // ↓ ↓
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
