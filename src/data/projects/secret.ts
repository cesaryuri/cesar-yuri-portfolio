import { ProjectCartridge } from '../../types/portfolio';

export const SECRET_SHELL_ID = 'cy-00-shell';
export const SECRET_MARIO_ID = 'cy-1up-jump';
export const SECRET_SYNTH_ID = 'cy-88-synth';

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

export const SECRET_MARIO_PROJECT: ProjectCartridge = {
  id: SECRET_MARIO_ID,
  code: 'CY-1UP',
  module: 'mod-01',
  shellColor: 'red',
  isSecret: true,
  title: {
    pt: 'JUMP.ROM // 1-UP Runner',
    en: 'JUMP.ROM // 1-UP Runner',
  },
  badge: {
    pt: 'MINI-JOGO · 1-UP',
    en: 'MINI-GAME · 1-UP',
  },
  shortDesc: {
    pt: 'Mini-runner pixelado 60fps rodando direto no LCD do Game Boy (16-bit e DMG). Aperte [A] ou Espaço para pular canos e coletar moedas!',
    en: '60fps pixel runner running right inside the Game Boy LCD (16-bit & DMG). Press [A] or Space to jump pipes and collect coins!',
  },
  decisionTitle: {
    pt: 'CONTROLES DO JOGO',
    en: 'GAME CONTROLS',
  },
  decision: {
    pt: 'Use o botão [A] do Game Boy, Espaço ou seta ▲ para pular. Funciona em 16-bit e no modo clássico DMG verde!',
    en: 'Use the Game Boy [A] button, Space, or ▲ to jump. Works in both 16-bit and classic green DMG mode!',
  },
  context: { pt: '', en: '' },
  results: { pt: '', en: '' },
  stack: ['CANVAS', '60FPS', 'WEB AUDIO', 'DMG'],
  githubUrl: 'https://github.com/cesaryuri',
  diagram: {
    pt: {
      input: { label: '5× GAME BOY' },
      core: { label: 'CY-1UP // JUMP.ROM', accent: true },
      branches: [{ label: 'CANVAS 60FPS' }],
      output: { label: 'LCD' },
    },
    en: {
      input: { label: '5× GAME BOY' },
      core: { label: 'CY-1UP // JUMP.ROM', accent: true },
      branches: [{ label: 'CANVAS 60FPS' }],
      output: { label: 'LCD' },
    },
  },
};

export const SECRET_SYNTH_PROJECT: ProjectCartridge = {
  id: SECRET_SYNTH_ID,
  code: 'CY-88',
  module: 'mod-03',
  shellColor: 'translucent',
  isSecret: true,
  title: {
    pt: 'SYNTH.ROM // Chiptune 8-bit',
    en: 'SYNTH.ROM // 8-bit Chiptune',
  },
  badge: {
    pt: 'ÁUDIO · WEB SYNTH',
    en: 'AUDIO · WEB SYNTH',
  },
  shortDesc: {
    pt: 'Mini-sintetizador 8-bit em Web Audio API rodando direto no LCD do Game Boy. Toque com o mouse ou teclas A–K e alterne ondas SQR / TRI / SAW.',
    en: 'Real 8-bit Web Audio synthesizer running inside the Game Boy LCD. Play with mouse or keys A–K and switch SQR / TRI / SAW waveforms.',
  },
  decisionTitle: {
    pt: 'CONTROLES DO SYNTH',
    en: 'SYNTH CONTROLS',
  },
  decision: {
    pt: 'Teclas A–K tocam a oitava C5–C6; botão [A] alterna a forma de onda (SQR/TRI/SAW) e presets disparam arpejos chiptune.',
    en: 'Keys A–K play C5–C6; button [A] cycles waveforms (SQR/TRI/SAW) and presets trigger chiptune arpeggios.',
  },
  context: { pt: '', en: '' },
  results: { pt: '', en: '' },
  stack: ['WEB AUDIO', 'SQR/TRI/SAW', 'CHIPTUNE', '8-BIT'],
  githubUrl: 'https://github.com/cesaryuri',
  diagram: {
    pt: {
      input: { label: '3× SPEAKER' },
      core: { label: 'CY-88 // SYNTH.ROM', accent: true },
      branches: [{ label: 'WEB AUDIO API' }],
      output: { label: 'CHIPTUNE' },
    },
    en: {
      input: { label: '3× SPEAKER' },
      core: { label: 'CY-88 // SYNTH.ROM', accent: true },
      branches: [{ label: 'WEB AUDIO API' }],
      output: { label: 'CHIPTUNE' },
    },
  },
};
