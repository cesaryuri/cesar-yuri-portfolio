import { Lang, ModuleMetadata, ProjectCartridge } from '../../types/portfolio';

interface Props {
  project: ProjectCartridge;
  meta: ModuleMetadata;
  lang: Lang;
}

export function CaseHeaderSheet({ project, meta, lang }: Props) {
  return (
    <div
      className="modal-sheet modal-title-sheet"
      style={{ borderLeftColor: meta.colorVar }}
    >
      <div className="case-id-meta">
        <span className="case-id-code" style={{ color: meta.colorVar }}>
          {project.code} // {meta.name[lang]}
        </span>
        <span className="case-id-badge">{project.badge[lang]}</span>
      </div>
      <h2 className="reader-title" style={{ marginBottom: 6 }}>
        {project.title[lang]}
      </h2>
      <p className="reader-desc" style={{ marginBottom: 0 }}>
        {project.shortDesc[lang]}
      </p>
    </div>
  );
}
