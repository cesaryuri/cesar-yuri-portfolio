interface Props {
  kicker: string;
  serigraphy: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ kicker, serigraphy, title, subtitle }: Props) {
  return (
    <div className="section-header">
      <div className="section-kicker-row">
        <span className="section-kicker">{kicker}</span>
        <span className="section-line" />
        <span className="serigraphy">{serigraphy}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}
