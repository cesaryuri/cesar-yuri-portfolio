import { beforeEach, describe, expect, it, vi } from 'vitest';
import { executeShellCommand, ShellCommandContext } from '../shellCommands';
import { getMasterVolume, resetAudioStateForTests } from '../retroAudio';
import { PROJECTS } from '../../data/portfolio';

function createMockContext(overrides: Partial<ShellCommandContext> = {}): ShellCommandContext {
  return {
    lang: 'pt',
    theme: 'light',
    onClose: vi.fn(),
    onOpenProject: vi.fn(),
    onToggleTheme: vi.fn(),
    onToggleLang: vi.fn(),
    onPaintCartridge: vi.fn(),
    onUnlockAllSecrets: vi.fn(),
    onLockShell: vi.fn(),
    ...overrides,
  };
}

describe('executeShellCommand', () => {
  beforeEach(() => {
    resetAudioStateForTests(1);
    window.localStorage.clear();
  });

  it('ignores empty or whitespace-only input without returning an error', () => {
    const res = executeShellCommand('   ', createMockContext());
    expect(res).toEqual({ type: 'append', entries: [] });
  });

  it('returns clear result for clear command', () => {
    const res = executeShellCommand('clear', createMockContext());
    expect(res).toEqual({ type: 'clear' });
  });

  it('lists all projects in ls command', () => {
    const res = executeShellCommand('ls', createMockContext({ lang: 'en' }));
    expect(res.type).toBe('append');
    if (res.type === 'append') {
      const output = res.entries.find((e) => e.kind === 'output')?.text ?? '';
      expect(output).toContain('CY-01');
      expect(output).toContain(`CY-${String(PROJECTS.length).padStart(2, '0')}`);
    }
  });

  it('opens a project by code, calls onOpenProject and closes shell', () => {
    const ctx = createMockContext();
    const res = executeShellCommand('open cy-01', ctx);
    expect(res.type).toBe('closed');
    expect(ctx.onOpenProject).toHaveBeenCalledWith(PROJECTS[0]);
  });

  it('returns an error for unknown project code in open', () => {
    const ctx = createMockContext();
    const res = executeShellCommand('open cy-99', ctx);
    expect(ctx.onOpenProject).not.toHaveBeenCalled();
    expect(res.type).toBe('append');
    if (res.type === 'append') {
      expect(res.entries.some((e) => e.kind === 'error')).toBe(true);
    }
  });

  it('paints a valid cartridge and supports paint reset', () => {
    const ctx = createMockContext();
    executeShellCommand('paint cy-02 red', ctx);
    expect(ctx.onPaintCartridge).toHaveBeenCalledWith(PROJECTS[1].id, 'red');

    executeShellCommand('paint reset', ctx);
    expect(ctx.onPaintCartridge).toHaveBeenCalledWith('reset');
  });

  it('validates volume inputs including % edge case, mute and reset', () => {
    const ctx = createMockContext();

    const pctOnly = executeShellCommand('vol %', ctx);
    expect(pctOnly.type).toBe('append');
    if (pctOnly.type === 'append') {
      expect(pctOnly.entries.some((e) => e.kind === 'error')).toBe(true);
    }
    expect(getMasterVolume()).toBe(1);

    executeShellCommand('vol 150%', ctx);
    expect(getMasterVolume()).toBe(1.5);

    executeShellCommand('vol mute', ctx);
    expect(getMasterVolume()).toBe(0);

    executeShellCommand('vol reset', ctx);
    expect(getMasterVolume()).toBe(1);
  });

  it('rejects invalid lock arguments instead of silently locking', () => {
    const ctx = createMockContext();
    const bad = executeShellCommand('lock foo', ctx);
    expect(ctx.onLockShell).not.toHaveBeenCalled();
    expect(bad.type).toBe('append');
    if (bad.type === 'append') {
      expect(bad.entries.some((e) => e.kind === 'error')).toBe(true);
    }

    const ok = executeShellCommand('lock all', ctx);
    expect(ctx.onLockShell).toHaveBeenCalledWith(true);
    expect(ctx.onClose).toHaveBeenCalled();
    expect(ok).toEqual({ type: 'closed' });
  });

  it('triggers theme, lang, unlock all and exit callbacks', () => {
    const ctx = createMockContext();
    executeShellCommand('theme', ctx);
    expect(ctx.onToggleTheme).toHaveBeenCalledTimes(1);

    executeShellCommand('lang', ctx);
    expect(ctx.onToggleLang).toHaveBeenCalledTimes(1);

    executeShellCommand('unlock all', ctx);
    expect(ctx.onUnlockAllSecrets).toHaveBeenCalledTimes(1);

    const exitRes = executeShellCommand('exit', ctx);
    expect(ctx.onClose).toHaveBeenCalledTimes(1);
    expect(exitRes).toEqual({ type: 'closed' });
  });
});
