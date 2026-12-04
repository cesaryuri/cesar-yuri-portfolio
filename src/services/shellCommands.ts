import {
  CartridgeShellColor,
  Lang,
  MODULES_META,
  PROJECTS,
  ProjectCartridge,
  Theme,
} from '../data/portfolio';
import { getMasterVolume, playButtonA, setMasterVolume } from './retroAudio';

export interface ShellLogEntry {
  id: number;
  kind: 'system' | 'input' | 'output' | 'accent' | 'error';
  text: string;
}

export const QUICK_COMMANDS = ['help', 'whoami', 'ls', 'zelda', 'chrono', 'clear'];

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

export function getShellBootLines(lang: Lang): ShellLogEntry[] {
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

export interface ShellCommandContext {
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

export type ShellCommandResult =
  | { type: 'clear' }
  | { type: 'closed' }
  | { type: 'append'; entries: Omit<ShellLogEntry, 'id'>[] };

export function executeShellCommand(
  raw: string,
  ctx: ShellCommandContext
): ShellCommandResult {
  const { lang, theme } = ctx;
  const trimmed = raw.trim();
  if (!trimmed) {
    return { type: 'append', entries: [] };
  }
  const [cmdRaw, ...rest] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = rest.join(' ').toLowerCase();

  if (cmd === 'clear') {
    return { type: 'clear' };
  }

  const out: Omit<ShellLogEntry, 'id'>[] = [{ kind: 'input', text: `> ${trimmed}` }];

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
                `  ls            Lista os ${PROJECTS.length} cartuchos`,
                '  open <cod>    Abre um projeto (ex: open cy-01)',
                '  paint <c> <k> Pinta carcaça (ex: paint cy-02 red | paint reset)',
                '  guide         Controles físicos do Game Boy',
                '  theme         Alterna Light / Matte Dark',
                '  lang          Alterna PT / EN',
                '  vol <0-200>   Ajusta volume dos efeitos (ex: vol 150 | vol mute)',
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
                `  ls            List all ${PROJECTS.length} cartridges`,
                '  open <code>   Open a project case (e.g. open cy-01)',
                '  paint <c> <k> Paint cartridge shell (e.g. paint cy-02 red | paint reset)',
                '  guide         Game Boy hardware controls',
                '  theme         Toggle Light / Matte Dark',
                '  lang          Toggle PT / EN',
                '  vol <0-200>   Set SFX volume (e.g. vol 150 | vol mute)',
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
                'Pesquisa : Aluno pesquisador de IA, vinculado ao NEES',
                'Robótica : Ex-Líder Autobots UFRPE (9º Nacional RCX 2024)',
                'Foco     : IA Aplicada (RAG/LangGraph) · Backend · Embarcados/IoT',
                'Contato  : cesaryurisam@gmail.com | github.com/cesaryuri',
              ].join('\n')
            : [
                'CESAR YURI E SILVA SANTOS',
                'Degree   : B.Sc. Computer Engineering — UFRPE (UABJ)',
                'Research : AI student researcher, affiliated with NEES',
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
      ctx.onClose();
      ctx.onOpenProject(found);
      return { type: 'closed' };
    }

    case 'paint': {
      const parts = rest.map((s) => s.toLowerCase());
      if (parts[0] === 'reset') {
        ctx.onPaintCartridge('reset');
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
      ctx.onPaintCartridge(found.id, colorArg as CartridgeShellColor);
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
      ctx.onToggleTheme();
      out.push({
        kind: 'accent',
        text:
          lang === 'pt'
            ? `Tema alternado → ${theme === 'light' ? 'MATTE DARK' : 'WARM LIGHT'}`
            : `Theme switched → ${theme === 'light' ? 'MATTE DARK' : 'WARM LIGHT'}`,
      });
      break;

    case 'lang':
      ctx.onToggleLang();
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

    case 'vol':
    case 'volume': {
      const renderBar = (pct: number) => {
        const filled = Math.round((pct / 200) * 20);
        return `[${'█'.repeat(filled)}${'·'.repeat(20 - filled)}] ${pct}%`;
      };

      if (!arg) {
        const currentPct = Math.round(getMasterVolume() * 100);
        out.push({
          kind: 'accent',
          text:
            lang === 'pt'
              ? `VOLUME SFX: ${renderBar(currentPct)}\nUso: vol <0-200> | vol mute | vol reset`
              : `SFX VOLUME: ${renderBar(currentPct)}\nUsage: vol <0-200> | vol mute | vol reset`,
        });
        break;
      }

      if (arg === 'mute' || arg === 'off') {
        setMasterVolume(0);
        out.push({
          kind: 'accent',
          text:
            lang === 'pt'
              ? `VOLUME SFX: ${renderBar(0)} (MUDO)`
              : `SFX VOLUME: ${renderBar(0)} (MUTED)`,
        });
        break;
      }

      if (arg === 'reset' || arg === 'default') {
        setMasterVolume(1);
        playButtonA();
        out.push({
          kind: 'accent',
          text:
            lang === 'pt'
              ? `VOLUME SFX RESTAURADO: ${renderBar(100)}`
              : `SFX VOLUME RESET: ${renderBar(100)}`,
        });
        break;
      }

      const cleaned = arg.replace('%', '').trim();
      const num = cleaned.length > 0 ? Number(cleaned) : Number.NaN;
      if (!Number.isFinite(num) || num < 0 || num > 200) {
        out.push({
          kind: 'error',
          text:
            lang === 'pt'
              ? 'Valor inválido. Use um número de 0 a 200 (ex: vol 130, vol mute, vol reset).'
              : 'Invalid value. Use a number from 0 to 200 (e.g. vol 130, vol mute, vol reset).',
        });
        break;
      }

      const updated = setMasterVolume(num / 100);
      const pct = Math.round(updated * 100);
      if (pct > 0) playButtonA();
      out.push({
        kind: 'accent',
        text:
          lang === 'pt'
            ? `VOLUME SFX AJUSTADO: ${renderBar(pct)}`
            : `SFX VOLUME SET: ${renderBar(pct)}`,
      });
      break;
    }

    case 'unlock':
      if (arg === 'all') {
        ctx.onUnlockAllSecrets();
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
          text: lang === 'pt' ? 'Uso: unlock all' : 'Usage: unlock all',
        });
      }
      break;

    case 'lock':
      if (arg !== '' && arg !== 'all') {
        out.push({
          kind: 'error',
          text: lang === 'pt' ? 'Uso: lock ou lock all' : 'Usage: lock or lock all',
        });
        break;
      }
      ctx.onLockShell(arg === 'all');
      ctx.onClose();
      return { type: 'closed' };

    case 'exit':
    case 'quit':
      ctx.onClose();
      return { type: 'closed' };

    default:
      out.push({
        kind: 'error',
        text:
          lang === 'pt'
            ? `Comando desconhecido: "${cmd}". Digite "help" para ver as opções.`
            : `Unknown command: "${cmd}". Type "help" for options.`,
      });
  }

  return { type: 'append', entries: out };
}
