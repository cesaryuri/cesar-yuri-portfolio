import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useConsoleState } from '../useConsoleState';
import { PROJECTS, ProjectCartridge } from '../../data/portfolio';

describe('useConsoleState', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('inserts from empty slot, updates when active cartridge is repainted, and ejects cleanly', () => {
    const callbacks = {
      onSelectProject: vi.fn(),
      onCycleModule: vi.fn(),
      onOpenCase: vi.fn(),
      onJumpToTray: vi.fn(),
    };

    const { result, rerender } = renderHook(
      ({ activeProject }: { activeProject: ProjectCartridge | null }) =>
        useConsoleState({
          projects: PROJECTS,
          activeProject,
          ...callbacks,
        }),
      { initialProps: { activeProject: null as ProjectCartridge | null } }
    );

    expect(result.current.motion).toBe('empty');
    expect(result.current.displayedProject).toBeNull();

    // Insert first cartridge
    rerender({ activeProject: PROJECTS[0] });
    expect(result.current.displayedProject?.id).toBe(PROJECTS[0].id);
    expect(result.current.motion).toBe('inserting');

    act(() => {
      vi.advanceTimersByTime(60);
    });
    expect(result.current.motion).toBe('seated');

    // Repaint currently seated cartridge (same ID, new shellColor) -> updates without ejecting
    const repainted: ProjectCartridge = { ...PROJECTS[0], shellColor: 'red' };
    rerender({ activeProject: repainted });
    expect(result.current.displayedProject?.shellColor).toBe('red');
    expect(result.current.motion).toBe('seated');

    // Eject
    rerender({ activeProject: null });
    expect(result.current.displayedProject).toBeNull();
    expect(result.current.motion).toBe('empty');
  });

  it('toggles power cleanly and triggers boot splash when a cartridge is present', () => {
    const { result } = renderHook(() =>
      useConsoleState({
        projects: PROJECTS,
        activeProject: PROJECTS[0],
        onSelectProject: vi.fn(),
        onCycleModule: vi.fn(),
        onOpenCase: vi.fn(),
        onJumpToTray: vi.fn(),
      })
    );

    expect(result.current.isPoweredOn).toBe(true);

    act(() => {
      result.current.togglePower();
    });
    expect(result.current.isPoweredOn).toBe(false);
    expect(result.current.isBooting).toBe(false);

    act(() => {
      result.current.togglePower();
    });
    expect(result.current.isPoweredOn).toBe(true);
    expect(result.current.isBooting).toBe(true);

    act(() => {
      vi.advanceTimersByTime(480);
    });
    expect(result.current.isBooting).toBe(false);
  });
});
