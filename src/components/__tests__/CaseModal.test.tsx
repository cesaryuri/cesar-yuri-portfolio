import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CaseModal } from '../CaseModal';
import { PROJECTS } from '../../data/portfolio';

describe('CaseModal integration', () => {
  const artefactProject = PROJECTS.find((p) => p.code === 'CY-01')!;
  const lgpdProject = PROJECTS.find((p) => p.code === 'CY-05')!;

  it('renders project datasheet and closes on Escape key', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <CaseModal
        project={artefactProject}
        lang="pt"
        onClose={onClose}
        positionLabel="1 / 12"
      />
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(artefactProject.title.pt)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('opens image lightbox and closes only lightbox on first Escape, then modal on second Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(<CaseModal project={artefactProject} lang="pt" onClose={onClose} />);

    const zoomBtn = screen.getByRole('button', { name: /AMPLIAR/i });
    await user.click(zoomBtn);

    // Lightbox dialog is now open alongside the modal dialog
    expect(screen.getAllByRole('dialog').length).toBe(2);

    // First Escape closes lightbox only
    await user.keyboard('{Escape}');
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getAllByRole('dialog').length).toBe(1);

    // Second Escape closes CaseModal
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('mounts demo video lazily only when user clicks play', async () => {
    const user = userEvent.setup();

    render(<CaseModal project={lgpdProject} lang="pt" onClose={vi.fn()} />);

    expect(document.querySelector('video')).toBeNull();
    const playBtn = screen.getByRole('button', { name: /CARREGAR DEMONSTRAÇÃO/i });
    await user.click(playBtn);

    expect(document.querySelector('video')).not.toBeNull();
  });

  it('copies shareable ?project= deep link when clicking copy link button', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<CaseModal project={artefactProject} lang="pt" onClose={vi.fn()} />);

    const copyBtn = screen.getByRole('button', { name: /COPIAR LINK/i });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('?project=cy-01'));
    expect(screen.getByRole('button', { name: /LINK COPIADO/i })).toBeInTheDocument();
  });
});
