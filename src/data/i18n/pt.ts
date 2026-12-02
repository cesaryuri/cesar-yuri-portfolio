import { UiCopy } from '../../types/portfolio';

export const PT_COPY: UiCopy = {
  status: 'DISPONÍVEL · ESTÁGIO / JR',
  nav: {
    home: '01. CONSOLE',
    engineering: '02. BASE & LOG',
    lab: '03. BANCADA',
    contact: '04. CONTATO',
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
  consoleHint: '▲▼ PROJETOS · ◀▶ RESUMO/DECISÃO · SELECT TROCAR MÓDULO · A ABRIR PROJETO · START BANDEJA',
  consoleSpecs: [
    { k: 'NEES (CNPq)', v: 'Pesquisa em IA' },
    { k: '9º RCX 2024', v: 'Sumô Autônomo 3kg' },
    { k: 'BASE DE ENGENHARIA', v: 'SO · Arq · Embarcados' },
    { k: "REC'N'PLAY 2026", v: 'LiFi Experience' },
  ],
  projectsKicker: '// 01. CARTRIDGE BAY',
  projectsTitle: 'Projetos & Sistemas Construídos',
  projectsSub:
    'Filtre por módulo, clique em um cartucho para encaixá-lo no console e use “Ver projeto” para abrir os detalhes.',
  filterAll: 'TODOS',
  activeSlotLabel: 'ACTIVE CARTRIDGE READER // SLOT 01',
  inspectCase: 'VER PROJETO',
  insertLabel: 'ENCAIXAR',
  pluggedLabel: 'ENCAIXADO',
  trayLabel: 'BANDEJA DE CARTUCHOS',
  paginationPrev: 'ANTERIOR',
  paginationNext: 'PRÓXIMO',
  paginationBank: 'BANCO',
  patchbayKicker: '// 02. HARDWARE PATCHBAY',
  patchbayTitle: 'Princípios & Stack',
  viewModuleProjects: 'Ver projetos',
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
      tags: ['CNPq', 'LangGraph', 'FAISS', 'Meta API'],
    },
    {
      tag: 'ATÉ 05/2026 · LIDERANÇA',
      title: 'Líder de Desenvolvimento — Autobots UFRPE',
      desc: 'Gestão técnica de mecânica, eletrônica e firmware em robótica competitiva; 9º lugar nacional na categoria Sumô Autônomo 3kg na RCX 2024 em São Paulo.',
      tags: ['9º Nacional · RCX 2024', 'Sumô 3kg', 'C++ / Firmware'],
    },
    {
      tag: '2025–2026 · PUBLICAÇÃO & EVENTOS',
      title: "Artigo Científico Li-Fi (5p) & REC'n'Play 2026",
      desc: 'Redação e revisão técnica de link óptico com laser 650nm; participação no Fórum Sistemas Embarcados/IoT e Arena Robótica Recife.',
      tags: ['Artigo 5p', 'Laser 650nm', 'EasyEDA', "REC'n'Play"],
    },
    {
      tag: '2027/2028 · FORMAÇÃO',
      title: 'Engenharia da Computação — UFRPE (UABJ)',
      desc: 'Formação com foco em Sistemas Operacionais, Arquitetura de Computadores e Sistemas Embarcados · Técnico em Desenvolvimento de Sistemas · Oracle Next Education (Java/Spring).',
      tags: ['UFRPE · UABJ', 'Sistemas Embarcados', 'ONE · Java/Spring'],
    },
  ],
  labKicker: '// 04. EXPANSION PAKS & OFF-DUTY',
  labTitle: 'Bancada & Referências',
  labs: [
    {
      code: 'EXP-01',
      status: 'CONCEITO',
      title: 'Debugger Físico MicroPython',
      desc: 'Proposta de ferramenta física programável para validar pinos analógicos/digitais, frequência e protocolos de microcontroladores.',
    },
    {
      code: 'EXP-02',
      status: 'BANCADA',
      title: 'Áudio DIY & Eletrônica Analógica',
      desc: 'Amplificador de baixo 15" e caixa Bluetooth com ajuste de curva de potenciômetro (resistor 2,2k linear para resposta logarítmica).',
    },
    {
      code: 'EXP-03',
      status: 'IOT',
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
