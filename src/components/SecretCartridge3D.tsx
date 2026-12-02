import { CSSProperties } from 'react';
import {
  Lang,
  ProjectCartridge,
  SECRET_MARIO_ID,
  SECRET_SHELL_ID,
  SECRET_SYNTH_ID,
  UI_COPY,
} from '../data/portfolio';
import { useCardTilt3D } from '../hooks/useCardTilt3D';
import { StackPills } from './ui/StackPills';

interface Props {
  project: ProjectCartridge;
  lang: Lang;
  isSelected: boolean;
  onSelect: () => void;
  onEject: () => void;
  onOpenShell?: () => void;
}

interface SecretVisualMeta {
  shellClass: string;
  ovalText: string;
  borderColor: string;
  labelClass: string;
  bannerClass: string;
  bannerChip: string;
  bannerTag: Record<Lang, string>;
  footerClass: string;
  footerRight?: string;
  emptyTitle: string;
  emptyHint: Record<Lang, string>;
  stackItems: string[];
}

const SECRET_META: Record<string, SecretVisualMeta> = {
  [SECRET_SHELL_ID]: {
    shellClass: 'cartridge-shell-gold',
    ovalText: 'GOLD PAK',
    borderColor: 'var(--mod-lab)',
    labelClass: 'gold-label',
    bannerClass: 'gold-label-banner',
    bannerChip: 'SYS',
    bannerTag: { pt: 'EDIÇÃO DOURADA', en: 'GOLD EDITION' },
    footerClass: 'gold-footer-row',
    emptyTitle: 'SHELL.ROM // CY-00',
    emptyHint: {
      pt: 'Cartucho dourado encaixado no Game Boy lá em cima.',
      en: 'Gold cartridge currently loaded in the Game Boy above.',
    },
    stackItems: ['CLI', 'PAINT', 'GUIDE', '16-BIT'],
  },
  [SECRET_MARIO_ID]: {
    shellClass: 'cartridge-shell-red',
    ovalText: '1-UP PAK',
    borderColor: '#dc4c4c',
    labelClass: 'mario-label',
    bannerClass: 'mario-label-banner',
    bannerChip: '1-UP',
    bannerTag: { pt: 'MINI-JOGO LCD', en: 'LCD MINI-GAME' },
    footerClass: 'mario-footer-row',
    footerRight: '[A] JUMP',
    emptyTitle: 'JUMP.ROM // 1-UP',
    emptyHint: {
      pt: 'Cartucho encaixado! Ligue o Game Boy e aperte [A] ou Espaço para jogar.',
      en: 'Cartridge loaded! Power on the Game Boy and press [A] or Space to play.',
    },
    stackItems: ['CANVAS', '60FPS', 'DMG-READY', '8-BIT'],
  },
  [SECRET_SYNTH_ID]: {
    shellClass: 'cartridge-shell-translucent',
    ovalText: 'SYNTH PAK',
    borderColor: '#6e7c92',
    labelClass: 'synth-label',
    bannerClass: 'synth-label-banner',
    bannerChip: '♪ 8B',
    bannerTag: { pt: 'EDIÇÃO TRANSLÚCIDA', en: 'CLEAR EDITION' },
    footerClass: 'synth-footer-row',
    footerRight: '♪ PLAY LCD',
    emptyTitle: 'SYNTH.ROM // 8-BIT',
    emptyHint: {
      pt: 'Cartucho encaixado! Ligue o Game Boy e toque com o mouse ou teclas A–K.',
      en: 'Cartridge loaded! Power on the Game Boy and play with mouse or keys A–K.',
    },
    stackItems: ['WEB AUDIO', 'SQR/TRI/SAW', 'KEYS A-K'],
  },
};

export function SecretCartridge3D({
  project,
  lang,
  isSelected,
  onSelect,
  onEject,
  onOpenShell,
}: Props) {
  const copy = UI_COPY[lang];
  const { tiltStyle, onMouseMove, onMouseLeave } = useCardTilt3D();
  const visual = SECRET_META[project.id] ?? SECRET_META[SECRET_SHELL_ID];
  const isShell = project.id === SECRET_SHELL_ID;

  if (isSelected) {
    return (
      <div className="cartridge-scene">
        <div
          className="cartridge-empty-slot"
          style={{ borderColor: visual.borderColor }}
        >
          <div className="empty-slot-top">
            <span className="led" style={{ background: visual.borderColor }} />
            <span>
              {project.code} · {copy.pluggedLabel}
            </span>
          </div>
          <div className="empty-slot-title">{visual.emptyTitle}</div>
          <p className="empty-slot-hint">{visual.emptyHint[lang]}</p>
          <div className="empty-slot-actions">
            <button
              type="button"
              className="hw-btn hw-btn-secondary hw-btn-sm"
              onClick={onEject}
            >
              <span>▲</span>
              <span>{lang === 'pt' ? 'Devolver' : 'Eject'}</span>
            </button>
            {isShell && onOpenShell && (
              <button
                type="button"
                className="hw-btn hw-btn-primary hw-btn-sm"
                style={{ background: 'var(--mod-lab)', color: '#181816' }}
                onClick={onOpenShell}
              >
                <span>▶</span>
                <span>{lang === 'pt' ? 'ABRIR TERMINAL' : 'OPEN SHELL'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const cardStyle: CSSProperties = { ...tiltStyle };

  return (
    <div className="cartridge-scene">
      <article
        className={`cartridge-card cartridge-gb-3d ${visual.shellClass}`}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={cardStyle}
      >
        <div className="cartridge-top">
          <div className="grip-ribs" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="gb-oval-badge" aria-hidden="true">
            <span>{visual.ovalText}</span>
          </div>
          <span className="cartridge-code-tag">{project.code}</span>
        </div>

        <div className="cartridge-body-shell">
          <div className="cartridge-label-recess">
            <div className={`cartridge-label ${visual.labelClass}`}>
              <div className="label-glare" aria-hidden="true" />
              <div className={`cartridge-label-banner ${visual.bannerClass}`}>
                <span className="label-mod-chip">{visual.bannerChip}</span>
                <span>{visual.bannerTag[lang]}</span>
              </div>

              <div className="cartridge-label-body">
                <div className="cartridge-title gold-title">
                  {project.title[lang]}
                </div>
                <p className="cartridge-desc gold-desc">
                  {project.shortDesc[lang]}
                </p>

                <StackPills items={visual.stackItems} compact />

                <div className={`cartridge-footer-row ${visual.footerClass}`}>
                  <span>▶ {copy.insertLabel}</span>
                  {isShell && onOpenShell ? (
                    <button
                      type="button"
                      className="cartridge-case-link gold-open-link"
                      onClick={() => {
                        onSelect();
                        onOpenShell();
                      }}
                    >
                      {lang === 'pt' ? 'ABRIR TERMINAL ↗' : 'OPEN SHELL ↗'}
                    </button>
                  ) : (
                    <span>{visual.footerRight}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="gb-bottom-guide" aria-hidden="true">
          <span
            className={`gb-insert-triangle ${isShell ? 'gold-triangle' : ''}`}
          />
        </div>
        <div className="edge-connector" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, idx) => (
            <span className="edge-pin" key={idx} />
          ))}
        </div>
        <button
          type="button"
          className="cartridge-select-overlay"
          aria-label={`${project.code} — ${project.title[lang]}`}
          onClick={onSelect}
        />
      </article>
    </div>
  );
}
