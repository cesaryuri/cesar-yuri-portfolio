import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  CartridgeShellColor,
  Lang,
  ProjectCartridge,
  Theme,
} from '../data/portfolio';
import {
  executeShellCommand,
  getShellBootLines,
  QUICK_COMMANDS,
  ShellLogEntry,
} from '../services/shellCommands';

interface Props {
  isOpen: boolean;
  lang: Lang;
  theme: Theme;
  onClose: () => void;
  onOpenProject: (project: ProjectCartridge) => void;
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onPaintCartridge: (projectId: string | 'reset', color?: CartridgeShellColor) => void;
  onUnlockAllSecrets: () => void;
  onLockShell: (all?: boolean) => void;
}

export function ShellModal({
  isOpen,
  lang,
  theme,
  onClose,
  onOpenProject,
  onToggleTheme,
  onToggleLang,
  onPaintCartridge,
  onUnlockAllSecrets,
  onLockShell,
}: Props) {
  const [entries, setEntries] = useState<ShellLogEntry[]>(() => getShellBootLines(lang));
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const nextIdRef = useRef(10);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries, isOpen]);

  if (!isOpen) return null;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIdx(-1);

    const result = executeShellCommand(trimmed, {
      lang,
      theme,
      onClose,
      onOpenProject,
      onToggleTheme,
      onToggleLang,
      onPaintCartridge,
      onUnlockAllSecrets,
      onLockShell,
    });

    if (result.type === 'clear') {
      setEntries(getShellBootLines(lang));
    } else if (result.type === 'append') {
      setEntries((prev) => [
        ...prev,
        ...result.entries.map((item) => ({ ...item, id: nextIdRef.current++ })),
      ]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="CY-00 Diagnostic Shell"
      onClick={onClose}
    >
      <div className="shell-card" onClick={(e) => e.stopPropagation()}>
        <div className="shell-top">
          <div className="shell-top-left">
            <span className="shell-badge">CY-00 · SYS</span>
            <span className="shell-top-title">SHELL.ROM // DIAGNOSTIC PROMPT</span>
          </div>
          <button
            type="button"
            className="hw-btn hw-btn-secondary hw-btn-sm"
            onClick={onClose}
          >
            <X size={14} />
            <span>{lang === 'pt' ? 'FECHAR [ESC]' : 'CLOSE [ESC]'}</span>
          </button>
        </div>

        <div className="shell-screen-wrap">
          <div className="shell-screen">
            <div className="shell-output" ref={outputRef}>
              {entries.map((entry) => (
                <pre key={entry.id} className={`shell-line shell-line-${entry.kind}`}>
                  {entry.text}
                </pre>
              ))}
            </div>

            <form className="shell-prompt-form" onSubmit={handleSubmit}>
              <span className="shell-prompt-prefix" aria-hidden="true">
                CY-00&gt;
              </span>
              <input
                ref={inputRef}
                type="text"
                className="shell-prompt-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  lang === 'pt'
                    ? 'digite um comando (ex: help, ls, open cy-01)...'
                    : 'type a command (e.g. help, ls, open cy-01)...'
                }
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </div>
        </div>

        <div className="shell-footer">
          <span className="shell-footer-label">
            {lang === 'pt' ? 'ATALHOS:' : 'QUICK:'}
          </span>
          <div className="shell-quick-chips">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="shell-chip"
                onClick={() => runCommand(cmd)}
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
