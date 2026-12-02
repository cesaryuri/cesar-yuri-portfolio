import { CSSProperties } from 'react';
import { Lang, UI_COPY } from '../data/portfolio';
import { useCardTilt3D } from '../hooks/useCardTilt3D';
import { StackPills } from './ui/StackPills';

interface Props {
  lang: Lang;
  isSelected: boolean;
  onSelect: () => void;
  onEject: () => void;
  onOpenShell: () => void;
}

export function GoldShellCartridge3D({
  lang,
  isSelected,
  onSelect,
  onEject,
  onOpenShell,
}: Props) {
  const copy = UI_COPY[lang];
  const { tiltStyle, onMouseMove, onMouseLeave } = useCardTilt3D();

  if (isSelected) {
    return (
      <div className="cartridge-scene">
        <div
          className="cartridge-empty-slot"
          style={{ borderColor: 'var(--mod-lab)' }}
        >
          <div className="empty-slot-top">
            <span className="led" style={{ background: 'var(--mod-lab)' }} />
            <span>CY-00 · {copy.pluggedLabel}</span>
          </div>
          <div className="empty-slot-title">SHELL.ROM // CY-00</div>
          <p className="empty-slot-hint">
            {lang === 'pt'
              ? 'Cartucho dourado encaixado no Game Boy lá em cima.'
              : 'Gold cartridge currently loaded in the Game Boy above.'}
          </p>
          <div className="empty-slot-actions">
            <button
              type="button"
              className="hw-btn hw-btn-secondary hw-btn-sm"
              onClick={onEject}
            >
              <span>▲</span>
              <span>{lang === 'pt' ? 'Devolver' : 'Eject'}</span>
            </button>
            <button
              type="button"
              className="hw-btn hw-btn-primary hw-btn-sm"
              style={{ background: 'var(--mod-lab)', color: '#181816' }}
              onClick={onOpenShell}
            >
              <span>▶</span>
              <span>{lang === 'pt' ? 'ABRIR TERMINAL' : 'OPEN SHELL'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const cardStyle: CSSProperties = {
    ...tiltStyle,
  };

  return (
    <div className="cartridge-scene">
      <article
        className="cartridge-card cartridge-gb-3d cartridge-shell-gold"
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
            <span>GOLD PAK</span>
          </div>
          <span className="cartridge-code-tag">CY-00</span>
        </div>

        <div className="cartridge-body-shell">
          <div className="cartridge-label-recess">
            <div className="cartridge-label gold-label">
              <div className="label-glare" aria-hidden="true" />
              <div className="cartridge-label-banner gold-label-banner">
                <span className="label-mod-chip">SYS</span>
                <span>{lang === 'pt' ? 'EDIÇÃO DOURADA' : 'GOLD EDITION'}</span>
              </div>

              <div className="cartridge-label-body">
                <div className="cartridge-title gold-title">SHELL.ROM // CY-00</div>
                <p className="cartridge-desc gold-desc">
                  {lang === 'pt'
                    ? 'Cartucho especial de diagnóstico desbloqueado via Konami Code. Encaixe no Game Boy ou abra o terminal retrô.'
                    : 'Special diagnostic cartridge unlocked via Konami Code. Plug into the Game Boy or open the retro prompt.'}
                </p>

                <StackPills items={['CLI', 'PAINT', 'GUIDE', '16-BIT']} compact />

                <div className="cartridge-footer-row gold-footer-row">
                  <span>▶ {copy.insertLabel}</span>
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
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="gb-bottom-guide" aria-hidden="true">
          <span className="gb-insert-triangle gold-triangle" />
        </div>
        <div className="edge-connector" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, idx) => (
            <span className="edge-pin" key={idx} />
          ))}
        </div>
        <button
          type="button"
          className="cartridge-select-overlay"
          aria-label={
            lang === 'pt'
              ? 'Encaixar cartucho dourado CY-00 SHELL.ROM no Game Boy'
              : 'Plug gold cartridge CY-00 SHELL.ROM into Game Boy'
          }
          onClick={onSelect}
        />
      </article>
    </div>
  );
}
