import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import { Lang, ProjectMedia, ProjectVideo } from '../../types/portfolio';

interface Props {
  media?: ProjectMedia;
  gallery?: ProjectMedia[];
  video?: ProjectVideo;
  code: string;
  title: string;
  lang: Lang;
  onLightboxChange?: (open: boolean) => void;
}

export function CaseMediaGallery({
  media,
  gallery,
  video,
  code,
  title,
  lang,
  onLightboxChange,
}: Props) {
  const images = useMemo<ProjectMedia[]>(() => {
    const list: ProjectMedia[] = [];
    if (media) list.push(media);
    if (gallery && gallery.length > 0) {
      for (const item of gallery) {
        if (!list.some((existing) => existing.src === item.src)) {
          list.push(item);
        }
      }
    }
    return list;
  }, [media, gallery]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Reset gallery & lazy video state when switching projects
  useEffect(() => {
    setActiveIdx(0);
    setIsLightboxOpen(false);
    setIsVideoLoaded(false);
  }, [code]);

  useEffect(() => {
    onLightboxChange?.(isLightboxOpen);
  }, [isLightboxOpen, onLightboxChange]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        e.preventDefault();
        setActiveIdx((prev) => (prev + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        e.preventDefault();
        setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [isLightboxOpen, images.length]);

  if (images.length === 0 && !video) return null;

  const safeIdx = Math.min(activeIdx, Math.max(0, images.length - 1));
  const current = images[safeIdx];

  const stepImage = (delta: -1 | 1) => {
    if (images.length <= 1) return;
    setActiveIdx((prev) => (prev + delta + images.length) % images.length);
  };

  return (
    <div className="case-media-stack">
      {current && (
        <figure className="media-frame">
          <div className="media-frame-header">
            <span>PREVIEW // {code}</span>
            <div className="media-frame-header-right">
              {images.length > 1 && (
                <span>
                  IMG {String(safeIdx + 1).padStart(2, '0')} /{' '}
                  {String(images.length).padStart(2, '0')}
                </span>
              )}
              <button
                type="button"
                className="media-zoom-btn"
                onClick={() => setIsLightboxOpen(true)}
                aria-label={
                  lang === 'pt' ? 'Ampliar imagem' : 'Expand image'
                }
              >
                <Maximize2 size={11} />
                <span>{lang === 'pt' ? 'AMPLIAR' : 'ZOOM'}</span>
              </button>
            </div>
          </div>

          <div className="media-frame-viewport">
            <button
              type="button"
              className="media-frame-trigger"
              onClick={() => setIsLightboxOpen(true)}
              aria-label={
                lang === 'pt'
                  ? 'Abrir imagem ampliada'
                  : 'Open full-size image'
              }
            >
              <img
                src={current.src}
                alt={current.alt ? current.alt[lang] : title}
                loading="lazy"
                className="media-frame-img"
              />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="media-nav-arrow media-nav-prev"
                  onClick={() => stepImage(-1)}
                  aria-label={
                    lang === 'pt' ? 'Imagem anterior' : 'Previous image'
                  }
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="media-nav-arrow media-nav-next"
                  onClick={() => stepImage(1)}
                  aria-label={lang === 'pt' ? 'Próxima imagem' : 'Next image'}
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
          </div>

          {current.caption && (
            <figcaption className="media-frame-caption">
              {current.caption[lang]}
            </figcaption>
          )}

          {images.length > 1 && (
            <div
              className="media-thumb-strip"
              role="tablist"
              aria-label={
                lang === 'pt' ? 'Galeria do projeto' : 'Project gallery'
              }
            >
              {images.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIdx}
                  className={`media-thumb-btn ${
                    idx === safeIdx ? 'active' : ''
                  }`}
                  onClick={() => setActiveIdx(idx)}
                  title={item.caption ? item.caption[lang] : `${title} #${idx + 1}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt ? item.alt[lang] : `${title} ${idx + 1}`}
                    loading="lazy"
                    className="media-thumb-img"
                  />
                </button>
              ))}
            </div>
          )}
        </figure>
      )}

      {video && (
        <div className="media-frame">
          <div className="media-frame-header">
            <span>DEMO_VIDEO // {code}</span>
            <span>{isVideoLoaded ? 'PLAYING' : 'ON-DEMAND'}</span>
          </div>
          <div className="media-video-viewport">
            {!isVideoLoaded ? (
              <button
                type="button"
                className="media-video-poster-btn"
                onClick={() => setIsVideoLoaded(true)}
              >
                {video.poster && (
                  <img
                    src={video.poster}
                    alt={video.title ? video.title[lang] : title}
                    loading="lazy"
                    className="media-video-poster-img"
                  />
                )}
                <span className="hw-btn hw-btn-primary hw-btn-sm media-video-play-pill">
                  <Play size={13} />
                  <span>
                    {lang === 'pt'
                      ? 'CARREGAR DEMONSTRAÇÃO'
                      : 'LOAD DEMO VIDEO'}
                  </span>
                </span>
              </button>
            ) : video.kind === 'embed' ? (
              <iframe
                src={video.src}
                title={video.title ? video.title[lang] : title}
                className="media-video-embed"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={video.src}
                poster={video.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="media-video-player"
              />
            )}
          </div>
          {video.caption && (
            <div className="media-frame-caption">{video.caption[lang]}</div>
          )}
        </div>
      )}

      {isLightboxOpen && current && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt ? current.alt[lang] : title}
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="lightbox-window"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="media-frame-header">
              <span>
                {code} // IMG {String(safeIdx + 1).padStart(2, '0')} /{' '}
                {String(images.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="hw-btn hw-btn-secondary hw-btn-sm"
                onClick={() => setIsLightboxOpen(false)}
              >
                <X size={13} />
                <span>{lang === 'pt' ? 'FECHAR [ESC]' : 'CLOSE [ESC]'}</span>
              </button>
            </div>
            <div className="lightbox-stage">
              <img
                src={current.src}
                alt={current.alt ? current.alt[lang] : title}
                className="lightbox-img"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="media-nav-arrow media-nav-prev"
                    onClick={() => stepImage(-1)}
                    aria-label={
                      lang === 'pt' ? 'Imagem anterior' : 'Previous image'
                    }
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="media-nav-arrow media-nav-next"
                    onClick={() => stepImage(1)}
                    aria-label={lang === 'pt' ? 'Próxima imagem' : 'Next image'}
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
            {current.caption && (
              <div className="media-frame-caption">{current.caption[lang]}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
