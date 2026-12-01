import { UiCopy } from '../../types/portfolio';

export const PT_COPY: UiCopy = {
  status: 'DISPONÍVEL · ESTÁGIO / JR',
  nav: {
    modules: '01. MÓDULOS',
    patchbay: '02. PATCHBAY',
    questlog: '03. QUEST LOG',
    lab: '04. LAB',
    contact: '05. I/O PORTS',
  },
  heroTag: 'ENGENHARIA DA COMPUTAÇÃO · UFRPE · PESQUISADOR ADJUNTO AO NEES',
  heroTitle: 'Do baixo nível à IA aplicada.',
  heroSub:
    'Construo sistemas modulares que conectam agentes de IA, backend robusto e hardware real.',
  heroBio:
    'Estudante de Engenharia da Computação (UFRPE) e pesquisador de IA adjunto ao NEES. Atuo no desenvolvimento de aplicações com IA Generativa (RAG, LangGraph, Tool Calling) e Backend (Node.js/Python) — sustentado por uma base sólida em Sistemas Embarcados, IoT e Robótica.',
  ctaPrimary: 'Explorar Cartuchos',
  ctaGithub: 'GitHub (@cesaryuri)',
  consoleHeader: 'CY-16 // MODULAR CONSOLE',
  consoleHint: 'CLIQUE NUM MÓDULO OU BOTÃO A/X/Y',
  consoleSpecs: [
    { k: 'NEES (CNPq)', v: 'Pesquisa em IA' },
    { k: '9º RCX 2024', v: 'Sumô Autônomo 3kg' },
    { k: 'BASE DE ENGENHARIA', v: 'SO · Arq · Embarcados' },
    { k: "REC'N'PLAY 2026", v: 'LiFi Experience' },
  ],
  projectsKicker: '// 01. CARTRIDGE BAY',
  projectsTitle: 'Projetos & Sistemas Construídos',
  projectsSub:
    'Clique em qualquer cartucho na bandeja para encaixá-lo no leitor ativo e inspecionar sua arquitetura.',
  filterAll: 'TODOS',
  activeSlotLabel: 'ACTIVE CARTRIDGE READER // SLOT 01',
  inspectCase: 'Ver Case Completo',
  insertLabel: 'INSERT',
  pluggedLabel: 'PLUGADO NO LEITOR',
  trayLabel: 'CARTRIDGE TRAY // SELECIONE UM CARTUCHO PARA ENCAIXAR',
  paginationPrev: 'ANTERIOR',
  paginationNext: 'PRÓXIMO',
  paginationBank: 'BANCO',
  patchbayKicker: '// 02. HARDWARE PATCHBAY',
  patchbayTitle: 'Princípios & Stack',
  principles: [
    {
      ch: 'CH-01',
      title: 'SEM CAIXAS-PRETAS',
      desc: 'Da leitura de sinal no osciloscópio ao plano de execução no SQL: entendo o mecanismo real antes de abstrair.',
    },
    {
      ch: 'CH-02',
      title: 'SIMPLICIDADE FUNCIONAL',
      desc: 'Código limpo, mínimo de boilerplate, zero métricas inventadas e foco no que resolve o problema real.',
    },
    {
      ch: 'CH-03',
      title: 'PENSAMENTO MODULAR',
      desc: 'Sistemas divididos em peças claras, testáveis isoladamente e fáceis de expandir sem quebrar o todo.',
    },
  ],
  questKicker: '// 03. EEPROM // QUEST LOG 16-BIT',
  questTitle: 'Trajetória & Marcos',
  quests: [
    {
      tag: 'ATUAL · PESQUISA',
      title: 'Pesquisador de Graduação (CNPq) adjunto ao NEES',
      desc: 'Desenvolvimento de assistente virtual RAG integrado à API Oficial do WhatsApp e agente corporativo Text-to-SQL para relatórios gerenciais.',
    },
    {
      tag: 'ATÉ 05/2026 · LIDERANÇA',
      title: 'Líder de Desenvolvimento — Autobots UFRPE',
      desc: 'Gestão técnica de mecânica, eletrônica e firmware em robótica competitiva; 9º lugar nacional na categoria Sumô Autônomo 3kg na RCX 2024 em São Paulo.',
    },
    {
      tag: '2025–2026 · PUBLICAÇÃO & EVENTOS',
      title: "Artigo Científico Li-Fi (5p) & REC'n'Play 2026",
      desc: 'Redação e revisão técnica de link óptico com laser 650nm; participação no Fórum Sistemas Embarcados/IoT e Arena Robótica Recife.',
    },
    {
      tag: '2027/2028 · FORMAÇÃO',
      title: 'Engenharia da Computação — UFRPE (UABJ)',
      desc: 'Formação com foco em Sistemas Operacionais, Arquitetura de Computadores e Sistemas Embarcados · Técnico em Desenvolvimento de Sistemas · Oracle Next Education (Java/Spring).',
    },
  ],
  labKicker: '// 04. EXPANSION PAKS & OFF-DUTY',
  labTitle: 'Bancada & Referências',
  labs: [
    {
      code: 'EXP-01',
      title: 'Debugger Físico MicroPython (Conceito)',
      desc: 'Proposta de ferramenta física programável para validar pinos analógicos/digitais, frequência e protocolos de microcontroladores.',
    },
    {
      code: 'EXP-02',
      title: 'Áudio DIY & Eletrônica Analógica',
      desc: 'Amplificador de baixo 15" e caixa Bluetooth com ajuste de curva de potenciômetro (resistor 2,2k linear para resposta logarítmica).',
    },
    {
      code: 'EXP-03',
      title: 'Automação & Sistemas Físicos',
      desc: 'Integração de dispositivos IoT em rede local e diagnóstico prático de controle hidráulico.',
    },
  ],
  offDutyTitle: 'OFF-DUTY // REFERÊNCIAS',
  offDutyText:
    'Fora do código: música e síntese sonora, eletrônica maker na bancada e a engenharia modular dos consoles clássicos — SNES, Zelda e Chrono Trigger.',
  offDutyBadges: ['♪ SÍNTESE & ÁUDIO', '⚡ BANCADA MAKER', '◆ CONSOLES 16-BIT'],
  contactKicker: '// 05. I/O PORTS · OPEN FOR OPPORTUNITIES',
  contactTitle: 'Vamos construir algo sólido juntos?',
  contactSub:
    'Buscando oportunidade de Estágio ou Desenvolvedor Júnior em IA Aplicada, Backend ou Sistemas Embarcados / IoT.',
  footerNote: '© 2026 Cesar Yuri · Belo Jardim / Recife, PE · Built modularly.',
  modalContext: 'CONTEXTO & PROBLEMA',
  modalDecision: 'DECISÃO DE ENGENHARIA',
  modalResults: 'RESULTADOS & APRENDIZADOS',
  modalArch: 'DIAGRAMA DE ARQUITETURA',
  modalClose: 'FECHAR [ESC]',
};
