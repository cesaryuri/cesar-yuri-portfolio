import { Lang, ProjectMedia } from '../types/portfolio';

interface Props {
  media?: ProjectMedia;
  code: string;
  title: string;
  lang: Lang;
}

export function ProjectMediaFrame({ media, code, title, lang }: Props) {
  if (!media) return null;

  return (
    <figure className="media-frame">
      <div className="media-frame-header">
        <span>PREVIEW // {code}</span>
        <span>IMG_CAPTURE</span>
      </div>
      <div className="media-frame-viewport">
        <img
          src={media.src}
          alt={media.alt ? media.alt[lang] : title}
          loading="lazy"
          className="media-frame-img"
        />
      </div>
      {media.caption && (
        <figcaption className="media-frame-caption">
          {media.caption[lang]}
        </figcaption>
      )}
    </figure>
  );
}
