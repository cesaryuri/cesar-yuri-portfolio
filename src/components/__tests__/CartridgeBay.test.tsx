import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CartridgeBay } from '../CartridgeBay';
import { PROJECTS, TrayFilter } from '../../data/portfolio';

describe('CartridgeBay integration', () => {
  const baseProps = {
    lang: 'pt' as const,
    projects: PROJECTS,
    filter: 'all' as TrayFilter,
    onChangeFilter: vi.fn(),
    activeProjectId: null as string | null,
    onSelectProject: vi.fn(),
    onEjectProject: vi.fn(),
    onOpenModal: vi.fn(),
    shellUnlocked: false,
    marioUnlocked: false,
    synthUnlocked: false,
    onOpenShell: vi.fn(),
  };

  it('renders paginated cartridges and shows A-D bank buttons', () => {
    render(<CartridgeBay {...baseProps} />);

    expect(screen.getByText(PROJECTS[0].title.pt)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^A$/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /SYS · SECRET/i })).not.toBeInTheDocument();
  });

  it('shows secret filter tab when at least one secret cartridge is unlocked', () => {
    render(<CartridgeBay {...baseProps} shellUnlocked />);
    expect(screen.getByRole('button', { name: /SYS · SECRET/i })).toBeInTheDocument();
  });

  it('renders recessed empty slot with Eject and Inspect buttons for the active cartridge', async () => {
    const user = userEvent.setup();
    const onEjectProject = vi.fn();
    const onOpenModal = vi.fn();

    render(
      <CartridgeBay
        {...baseProps}
        activeProjectId={PROJECTS[0].id}
        onEjectProject={onEjectProject}
        onOpenModal={onOpenModal}
      />
    );

    const emptySlot = document.querySelector('.cartridge-empty-slot') as HTMLElement;
    expect(emptySlot).toBeTruthy();

    const ejectBtn = within(emptySlot).getByRole('button', { name: /Devolver/i });
    await user.click(ejectBtn);
    expect(onEjectProject).toHaveBeenCalledTimes(1);

    const inspectBtn = within(emptySlot).getByRole('button', { name: /Ver Projeto/i });
    await user.click(inspectBtn);
    expect(onOpenModal).toHaveBeenCalledWith(PROJECTS[0]);
  });
});
