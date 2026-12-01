import { Lang, UI_COPY } from '../data/portfolio';

interface Props {
  lang: Lang;
}

export function QuestLogSection({ lang }: Props) {
  const copy = UI_COPY[lang];

  return (
    <section id="questlog" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker-row">
            <span className="section-kicker">{copy.questKicker}</span>
            <span className="section-line" />
            <span className="serigraphy">SAVE SLOT 01 // CHRONICLE</span>
          </div>
          <h2 className="section-title">{copy.questTitle}</h2>
        </div>

        <div className="quest-chassis">
          <div className="rpg-window">
            <div className="rpg-window-top">
              <span>★ QUEST LOG // CESAR_YURI.SAV</span>
              <span>PE · BRAZIL</span>
            </div>

            <div className="quest-list">
              {copy.quests.map((q) => (
                <div className="quest-item" key={q.title}>
                  <div className="quest-tag">
                    <span>★</span>
                    <span>{q.tag}</span>
                  </div>
                  <div>
                    <div className="quest-title">{q.title}</div>
                    <p className="quest-desc">{q.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
