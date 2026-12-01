import { Lang, UI_COPY } from '../data/portfolio';

interface Props {
  lang: Lang;
}

export function ExpansionPaks({ lang }: Props) {
  const copy = UI_COPY[lang];

  return (
    <section id="lab" className="section lab-band">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker-row">
            <span className="section-kicker">{copy.labKicker}</span>
            <span className="section-line" />
            <span className="serigraphy">AUXILIARY MODULES // BENCH</span>
          </div>
          <h2 className="section-title">{copy.labTitle}</h2>
        </div>

        <div className="lab-grid">
          <div className="expansion-list">
            {copy.labs.map((lab) => (
              <div className="expansion-pak" key={lab.code}>
                <span className="exp-badge">{lab.code}</span>
                <div>
                  <div className="exp-title">{lab.title}</div>
                  <p className="exp-desc">{lab.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="offduty-card">
            <div className="offduty-label">{copy.offDutyTitle}</div>
            <p className="offduty-quote">“{copy.offDutyText}”</p>
            <div className="offduty-badges">
              {copy.offDutyBadges.map((badge) => (
                <span className="pixel-badge" key={badge}>
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
