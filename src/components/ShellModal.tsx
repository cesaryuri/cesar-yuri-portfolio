import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  CartridgeShellColor,
  Lang,
  MODULES_META,
  PROJECTS,
  ProjectCartridge,
  Theme,
} from '../data/portfolio';

const VALID_COLORS: CartridgeShellColor[] = [
  'default',
  'orange',
  'red',
  'blue',
  'green',
  'yellow',
  'gold',
  'translucent',
];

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

interface LogEntry {
  id: number;
  kind: 'system' | 'input' | 'output' | 'accent' | 'error';
  text: string;
}

const QUICK_COMMANDS = ['help', 'whoami', 'ls', 'zelda', 'chrono', 'clear'];

function getBootLines(lang: Lang): LogEntry[] {
  return [
    {
      id: 1,
      kind: 'accent',
      text: '★ CY-00 // SHELL.ROM [DIAGNOSTIC CARTRIDGE v1.6]',
    },
    {
      id: 2,
      kind: 'system',
      text:
        lang === 'pt'
          ? 'Konami Code confirmado. Bem-vindo ao terminal de diagnóstico do console.'
          : 'Konami Code confirmed. Welcome to the console diagnostic shell.',
    },
    {
      id: 3,
      kind: 'system',
      text:
        lang === 'pt'
          ? 'Digite "help" ou clique em um atalho abaixo para explorar.'
          : 'Type "help" or click a shortcut below to explore.',
    },
  ];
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
  const [entries, setEntries] = useState<LogEntry[]>(() => getBootLines(lang));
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
    window.setTimeout(() => inputRef.current?.focus(), 40);

    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries, isOpen]);

  if (!isOpen) return null;

  const append = (items: Omit<LogEntry, 'id'>[]) => {
    setEntries((prev) => [
      ...prev,
      ...items.map((item) => ({ ...item, id: nextIdRef.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(' ').toLowerCase();

    setHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setEntries(getBootLines(lang));
      return;
    }

    const out: Omit<LogEntry, 'id'>[] = [{ kind: 'input', text: `> ${trimmed}` }];

    switch (cmd) {
      case 'help':
        out.push({
          kind: 'output',
          text:
            lang === 'pt'
              ? [
                  'COMANDOS DISPONÍVEIS:',
                  '  help          Lista de comandos',
                  '  whoami        Resumo técnico de Cesar Yuri',
                  '  ls            Lista os 9 cartuchos (CY-01..CY-09)',
                  '  open <cod>    Abre um projeto (ex: open cy-01)',
                  '  paint <c> <k> Pinta carcaça (ex: paint cy-02 red | paint reset)',
                  '  guide         Controles físicos do Game Boy',
                  '  theme         Alterna Light / Matte Dark',
                  '  lang          Alterna PT / EN',
                  '  zelda         Segredo 16-bit #01',
                  '  chrono        Segredo 16-bit #02',
                  '  unlock all    Desbloqueia todos os cartuchos secretos',
                  '  lock [all]    Oculta CY-00 (ou todos os segredos)',
                  '  clear / exit  Limpa ou fecha o terminal',
                ].join('\n')
              : [
                  'AVAILABLE COMMANDS:',
                  '  help          Command reference',
                  '  whoami        Technical profile of Cesar Yuri',
                  '  ls            List all 9 cartridges (CY-01..CY-09)',
                  '  open <code >  Open a project case (e.g. open cy-01)',
                  '  paint <c> <k> Paint cartridge shell (e.g. paint cy-02 red | paint reset)',
                  '  guide         Game Boy hardware controls',
                  '  theme         Toggle Light / Matte Dark',
                  '  lang          Toggle PT / EN',
                  '  zelda         16-bit secret #01',
                  '  chrono        16-bit secret #02',
                  '  unlock all    Unlock all secret cartridges',
                  '  lock [all]    Re-lock CY-00 (or all secrets)',
                  '  clear / exit  Clear or close terminal',
                ].join('\n'),
        });
        break;

      case 'whoami':
        out.push({
          kind: 'output',
          text:
            lang === 'pt'
              ? [
                  'CESAR YURI E SILVA SANTOS',
                  'Formação : Engenharia da Computação — UFRPE (UABJ)',
                  'Pesquisa : Pesquisador de IA (CNPq) adjunto ao NEES',
                  'Robótica : Ex-Líder Autobots UFRPE (9º Nacional RCX 2024)',
                  'Foco     : IA Aplicada (RAG/LangGraph) · Backend · Embarcados/IoT',
                  'Contato  : cesaryurisam@gmail.com | github.com/cesaryuri',
                ].join('\n')
              : [
                  'CESAR YURI E SILVA SANTOS',
                  'Degree   : B.Sc. Computer Engineering — UFRPE (UABJ)',
                  'Research : Undergraduate AI Researcher (CNPq) affiliated with NEES',
                  'Robotics : Former Autobots UFRPE Lead (9th Nationally RCX 2024)',
                  'Focus    : Applied AI (RAG/LangGraph) · Backend · Embedded/IoT',
                  'Contact  : cesaryurisam@gmail.com | github.com/cesaryuri',
                ].join('\n'),
        });
        break;

      case 'ls':
        out.push({
          kind: 'output',
          text: PROJECTS.map((p) => {
            const mod = MODULES_META[p.module].code;
            return `${p.code}  [${mod}]  ${p.title[lang]}`;
          }).join('\n'),
        });
        break;

      case 'open': {
        if (!arg) {
          out.push({
            kind: 'error',
            text:
              lang === 'pt'
                ? 'Uso: open cy-01 (use "ls" para ver os códigos).'
                : 'Usage: open cy-01 (run "ls" to list codes).',
          });
          break;
        }
        const found = PROJECTS.find(
          (p) => p.code.toLowerCase() === arg || p.id.toLowerCase() === arg
        );
        if (!found) {
          out.push({
            kind: 'error',
            text:
              lang === 'pt'
                ? `Cartucho "${arg}" não encontrado. Use "ls" para listar.`
                : `Cartridge "${arg}" not found. Run "ls" to list.`,
          });
          break;
        }
        onClose();
        onOpenProject(found);
        return;
      }

      case 'paint': {
        const parts = rest.map((s) => s.toLowerCase());
        if (parts[0] === 'reset') {
          onPaintCartridge('reset');
          out.push({
            kind: 'accent',
            text:
              lang === 'pt'
                ? 'Cores originais de todos os cartuchos restauradas.'
                : 'Restored default shell colors for all cartridges.',
          });
          break;
        }
        const [targetCode, colorArg] = parts;
        const found = PROJECTS.find(
          (p) => p.code.toLowerCase() === targetCode || p.id.toLowerCase() === targetCode
        );
        if (!found || !colorArg || !VALID_COLORS.includes(colorArg as CartridgeShellColor)) {
          out.push({
            kind: 'error',
            text:
              lang === 'pt'
                ? `Uso: paint cy-01 <cor> | paint reset\nCores: ${VALID_COLORS.join(', ')}`
                : `Usage: paint cy-01 <color> | paint reset\nColors: ${VALID_COLORS.join(', ')}`,
          });
          break;
        }
        onPaintCartridge(found.id, colorArg as CartridgeShellColor);
        out.push({
          kind: 'accent',
          text:
            lang === 'pt'
              ? `Cartucho ${found.code} pintado → ${colorArg.toUpperCase()}!`
              : `Cartridge ${found.code} painted → ${colorArg.toUpperCase()}!`,
        });
        break;
      }

      case 'guide':
        out.push({
          kind: 'output',
          text:
            lang === 'pt'
              ? [
                  'CONTROLES DO CONSOLE CY-16:',
                  '  ▲ / ▼      Alterna cartucho ativo',
                  '  ◀ / ▶      Alterna Resumo ↔ Decisão de Engenharia no LCD',
                  '  Botão A    Abre a ficha completa do projeto',
                  '  Botão B    Volta para o modo Resumo',
                  '  SELECT     Cicla filtro de módulos (TODOS / IA / BE / HW)',
                  '  START      Salta para a Bandeja de Cartuchos',
                  '  16B / DMG  Alterna LCD colorido ↔ clássico Game Boy verde',
                ].join('\n')
              : [
                  'CY-16 CONSOLE CONTROLS:',
                  '  ▲ / ▼      Cycle active cartridge',
                  '  ◀ / ▶      Toggle Summary ↔ Engineering Decision on LCD',
                  '  Button A   Open full project datasheet',
                  '  Button B   Return to Summary view',
                  '  SELECT     Cycle module filter (ALL / AI / BE / HW)',
                  '  START      Jump to Cartridge Bay',
                  '  16B / DMG  Toggle 16-bit color ↔ classic green DMG LCD',
                ].join('\n'),
        });
        break;

      case 'theme':
        onToggleTheme();
        out.push({
          kind: 'accent',
          text:
            lang === 'pt'
              ? `Tema alternado → ${theme === 'light' ? 'MATTE DARK' : 'WARM LIGHT'}`
              : `Theme switched → ${theme === 'light' ? 'MATTE DARK' : 'WARM LIGHT'}`,
        });
        break;

      case 'lang':
        onToggleLang();
        out.push({
          kind: 'accent',
          text: lang === 'pt' ? 'Language switched → EN' : 'Idioma alternado → PT',
        });
        break;

      case 'zelda':
        out.push({
          kind: 'accent',
          text: [
            '        ▲',
            '       ▲ ▲',
            '      ▲   ▲',
            '     ▲ ▲ ▲ ▲',
            '',
            '"It\'s dangerous to go alone! Take this modular architecture."',
            '— HYRULE // PIECE OF ENGINEERING ACQUIRED',
          ].join('\n'),
        });
        break;

      case 'chrono':
        out.push({
          kind: 'accent',
          text: [
            '1000 A.D. — GUARDIA MILLENNIAL FAIR',
            'Epoch Wings Engaged · Next Era: Applied AI & Embedded Systems.',
            '"But the future refused to change... until we shipped clean code."',
          ].join('\n'),
        });
        break;

      case 'unlock': {
        if (arg === 'all') {
          onUnlockAllSecrets();
          out.push({
            kind: 'accent',
            text:
              lang === 'pt'
                ? '★ TODOS OS CARTUCHOS SECRETOS DESBLOQUEADOS (CY-00 · CY-1UP · CY-88)!'
                : '★ ALL SECRET CARTRIDGES UNLOCKED (CY-00 · CY-1UP · CY-88)!',
          });
        } else {
          out.push({
            kind: 'error',
            text:
              lang === 'pt'
                ? 'Uso: unlock all'
                : 'Usage: unlock all',
          });
        }
        break;
      }

      case 'lock':
        onLockShell(arg === 'all');
        onClose();
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      default:
        out.push({
          kind: 'error',
          text:
            lang === 'pt'
              ? `Comando desconhecido: "${cmd}". Digite "help" para ver as opções.`
              : `Unknown command: "${cmd}". Type "help" for options.`,
        });
    }

    append(out);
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
