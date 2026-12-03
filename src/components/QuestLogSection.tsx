import { Lang, UI_COPY } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';

interface Props {
  lang: Lang;
}

export function QuestLogSection({ lang }: Props) {
  const copy = UI_COPY[lang];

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

            {copy.quests.map((group) => (
              <div className="quest-group" key={group.title}>
                <h3 className="quest-group-title">
                  <span aria-hidden="true">◆</span>
                  {group.title}
                  <span className="quest-group-rule" aria-hidden="true" />
                </h3>
                <div className="quest-list">
                  {group.entries.map((q) => (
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
                {group.linkLabel && group.linkUrl && (
                  <a
                    className="quest-all-courses-link"
                    href={group.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {group.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            ))}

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
