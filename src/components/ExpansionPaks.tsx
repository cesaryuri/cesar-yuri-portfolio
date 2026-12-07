import { Lang, UI_COPY } from '../data/portfolio';
import { SectionHeader } from './ui/SectionHeader';

interface Props {
  lang: Lang;
}

export function ExpansionPaks({ lang }: Props) {
  const copy = UI_COPY[lang];

  return (
    <section id="lab" className="section">
      <div className="container">
        <div className="about-block">
          <SectionHeader
            kicker={copy.aboutKicker}
            serigraphy="USER_PROFILE // BIO"
            title={copy.aboutTitle}
          />

          <div className="rack-panel about-panel">
            <div className="rack-header">
              <span>PROFILE_UNIT // CESAR_YURI</span>
              <span>[{copy.aboutOriginBadge}]</span>
            </div>
            <div className="about-grid">
              <div className="about-portrait-col">
                <div className="about-portrait-frame">
                  <img
                    src="/avatar-cesar.jpg"
                    alt="Cesar Yuri"
                    className="about-portrait-img"
                    width={192}
                    height={192}
                  />
                </div>
                <div className="about-tags">
                  {copy.aboutTags.map((tag) => (
                    <span className="about-tag-chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-story-sheet">
                {copy.aboutParagraphs.map((paragraph, idx) => (
                  <p className="about-story-p" key={idx}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <SectionHeader
          kicker={copy.labKicker}
          serigraphy="AUXILIARY MODULES // BENCH"
          title={copy.labTitle}
        />

        <div className="lab-grid">
          <div className="rack-panel">
            <div className="rack-header">
              <span>EXPANSION_BAY // 3 SLOTS</span>
              <span>[AUX]</span>
            </div>
            <div className="rack-body">
              {copy.labs.map((lab) => (
                <article className="expansion-pak" key={lab.code}>
                  <div className="exp-content">
                    <div className="exp-top">
                      <span className="exp-badge">{lab.code}</span>
                      {lab.status && <span className="exp-status">{lab.status}</span>}
                    </div>
                    <div className="exp-title">{lab.title}</div>
                    <p className="exp-desc">{lab.desc}</p>
                  </div>
                  <div className="exp-pins" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="rack-panel">
            <div className="rack-header">
              <span>{copy.offDutyTitle}</span>
              <span>[IDLE]</span>
            </div>
            <div className="offduty-body">
              <div className="offduty-sheet">
                <p className="offduty-quote">“{copy.offDutyText}”</p>
              </div>
              <div className="offduty-badges">
                {copy.offDutyBadges.map((badge) => (
                  <span className="pixel-badge" key={badge}>
                    {badge}
                  </span>
                ))}
              </div>
              <div className="pcb-clue-row">
                <span className="pcb-clue" aria-hidden="true">
                  PCB-03 // ← → ← →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
