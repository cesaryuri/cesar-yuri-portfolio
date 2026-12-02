import { ProjectCartridge } from '../../types/portfolio';

export const SECRET_SHELL_ID = 'cy-00-shell';

export const SECRET_SHELL_PROJECT: ProjectCartridge = {
  id: SECRET_SHELL_ID,
  code: 'CY-00',
  module: 'mod-01',
  shellColor: 'gold',
  isSecret: true,
  title: {
    pt: 'SHELL.ROM // Terminal Retrô',
    en: 'SHELL.ROM // Retro Terminal',
  },
  badge: {
    pt: 'EDIÇÃO DOURADA · SYS',
    en: 'GOLD EDITION · SYS',
  },
  shortDesc: {
    pt: 'Cartucho secreto de diagnóstico desbloqueado via Konami Code. Abre o prompt retrô com comandos, pintura de cartuchos e segredos 16-bit.',
    en: 'Secret diagnostic cartridge unlocked via Konami Code. Opens the retro prompt with commands, cartridge shell painting, and 16-bit secrets.',
  },
  decisionTitle: {
    pt: 'COMANDOS SECRETOS',
    en: 'SECRET COMMANDS',
  },
  decision: {
    pt: 'Use help, whoami, ls, open cy-01, paint cy-01 orange, zelda, chrono ou lock direto no terminal retrô.',
    en: 'Run help, whoami, ls, open cy-01, paint cy-01 orange, zelda, chrono, or lock inside the retro prompt.',
  },
  context: { pt: '', en: '' },
  results: { pt: '', en: '' },
  stack: ['CLI', 'DIAGNOSTICS', 'PAINT', '16-BIT'],
  githubUrl: 'https://github.com/cesaryuri',
  diagram: {
    pt: {
      input: { label: 'KONAMI CODE' },
      core: { label: 'CY-00 // SHELL.ROM', accent: true },
      branches: [{ label: 'CLI' }],
      output: { label: 'DIAGNOSTIC' },
    },
    en: {
      input: { label: 'KONAMI CODE' },
      core: { label: 'CY-00 // SHELL.ROM', accent: true },
      branches: [{ label: 'CLI' }],
      output: { label: 'DIAGNOSTIC' },
    },
  },
};
