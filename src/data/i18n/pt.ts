import { UiCopy } from '../../types/portfolio';

export const PT_COPY: UiCopy = {
  status: 'DISPONÍVEL · ESTÁGIO / JR',
  nav: {
    home: '01. CONSOLE',
    engineering: '02. BASE & TRAJETÓRIA',
    lab: '03. BANCADA',
    contact: '04. CONTATO',
  },
  heroTag: 'ENGENHARIA DA COMPUTAÇÃO · UFRPE · ALUNO PESQUISADOR DE IA, VINCULADO AO NEES',
  heroTitle: 'Do baixo nível à IA aplicada.',
  heroSub:
    'Construo sistemas que conectam IA aplicada, backend e hardware real.',
  heroBio:
    'Estudante de Engenharia da Computação na UFRPE e aluno pesquisador de IA, vinculado ao NEES. Desenvolvo aplicações com IA generativa — RAG, LangGraph e tool calling — e backends com Node.js e Python, apoiado por uma base prática em sistemas embarcados, IoT e robótica.',
  ctaPrimary: 'EXPLORAR PROJETOS',
  ctaGithub: 'GitHub (@cesaryuri)',
  consoleHeader: 'CY-16 // CONSOLE MODULAR',
  consoleHint: '▲▼ PROJETO · ◀▶ RESUMO/DECISÃO · SELECT MÓDULO · A ABRIR PROJETO · START BANDEJA',
  consoleSpecs: [
    { k: 'NEES (CNPq)', v: 'Pesquisa em IA' },
    { k: '9º RCX 2024', v: 'Sumô autônomo 3 kg' },
    { k: 'BASE DE ENGENHARIA', v: 'SO · Arquitetura · Embarcados' },
    { k: "REC'N'PLAY 2026", v: 'LiFi Experience' },
  ],
  projectsKicker: '// 01. BANDEJA DE CARTUCHOS',
  projectsTitle: 'Projetos e sistemas construídos',
  projectsSub:
    'Filtre por módulo, clique em um cartucho para encaixá-lo no console e use “Ver projeto” para abrir os detalhes.',
  filterAll: 'TODOS',
  activeSlotLabel: 'LEITOR ATIVO // SLOT 01',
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
      desc: 'Do sinal no osciloscópio ao plano de execução SQL: procuro entender o mecanismo antes de adicionar abstrações.',
    },
    {
      ch: 'CH-02',
      title: 'SIMPLICIDADE FUNCIONAL',
      desc: 'Código claro, pouca complexidade desnecessária e foco no que resolve o problema. Sem métricas inventadas.',
    },
    {
      ch: 'CH-03',
      title: 'PENSAMENTO MODULAR',
      desc: 'Divido sistemas em partes bem definidas, testáveis e fáceis de evoluir sem comprometer o conjunto.',
    },
  ],
  questKicker: '// 03. EEPROM // QUEST LOG 16-BIT',
  questTitle: 'Trajetória & Marcos',
  quests: [
    {
      tag: 'PESQUISA',
      title: 'Aluno pesquisador de IA, vinculado ao NEES',
      desc: 'Desenvolvimento de um assistente RAG para WhatsApp e de um agente Text-to-SQL para relatórios gerenciais.',
      tags: ['CNPq', 'LangGraph', 'FAISS', 'Meta API'],
    },
    {
      tag: 'LIDERANÇA · ATÉ 05/2026',
      title: 'Líder de Desenvolvimento — Autobots UFRPE',
      desc: 'Coordenação técnica de mecânica, eletrônica e firmware em robótica competitiva. A equipe conquistou o 9º lugar nacional no Sumô Autônomo de 3 kg na RCX 2024, em São Paulo.',
      tags: ['9º Nacional · RCX 2024', 'Sumô 3 kg', 'C++ / Firmware'],
    },
    {
      tag: 'PUBLICAÇÃO & EVENTOS · 2025–2026',
      title: "Artigo de comunicação óptica Li-Fi e REC'n'Play",
      desc: "Redação e revisão técnica de um enlace óptico com laser de 650 nm. O projeto foi submetido ao REC'n'Play 2026.",
      tags: ['Artigo 5p', 'Laser 650 nm', 'EasyEDA', "REC'n'Play"],
    },
    {
      tag: 'FORMAÇÃO · PREVISÃO 2027/2028',
      title: 'Engenharia da Computação — UFRPE (UABJ)',
      desc: 'Formação com ênfase em Sistemas Operacionais, Arquitetura de Computadores e Sistemas Embarcados. Técnico em Desenvolvimento de Sistemas; Oracle Next Education em Java e Spring.',
      tags: ['UFRPE · UABJ', 'Sistemas Embarcados', 'ONE · Java/Spring'],
    },
  ],
  labKicker: '// 04. EXPANSION PAKS & FORA DO CÓDIGO',
  labTitle: 'Bancada & Referências',
  labs: [
    {
      code: 'EXP-01',
      status: 'CONCEITO',
      title: 'Debugger físico para MicroPython',
      desc: 'Conceito de uma ferramenta programável para validar pinos analógicos e digitais, frequência e protocolos de microcontroladores.',
    },
    {
      code: 'EXP-02',
      status: 'BANCADA',
      title: 'Áudio DIY e eletrônica analógica',
      desc: 'Amplificador de baixo de 15″ e caixa Bluetooth. Na caixa, ajustei a resposta do potenciômetro linear de 2,2 kΩ para aproximá-la de uma curva logarítmica.',
    },
    {
      code: 'EXP-03',
      status: 'IoT',
      title: 'Automação e sistemas físicos',
      desc: 'Integração de dispositivos IoT em rede local e diagnóstico prático de sistemas de controle hidráulico.',
    },
  ],
  offDutyTitle: 'FORA DO CÓDIGO // REFERÊNCIAS',
  offDutyText:
    'Fora do código, gosto de música e síntese sonora, eletrônica maker e da engenharia modular dos videogames clássicos — de SNES a Zelda e Chrono Trigger.',
  offDutyBadges: ['♪ SÍNTESE & ÁUDIO', '⚡ ELETRÔNICA MAKER', '◆ VIDEOGAMES CLÁSSICOS'],
  contactKicker: '// 04. CONTATO · DISPONÍVEL PARA OPORTUNIDADES',
  contactTitle: 'Vamos construir algo sólido juntos?',
  contactSub:
    'Busco uma oportunidade de estágio ou uma posição júnior em IA aplicada, backend ou sistemas embarcados e IoT.',
  footerNote: '© 2026 Cesar Yuri · Belo Jardim / Recife, PE · Construído de forma modular.',
  modalContext: 'CONTEXTO E PROBLEMA',
  modalDecision: 'DECISÃO DE ENGENHARIA',
  modalResults: 'RESULTADOS E APRENDIZADOS',
  modalArch: 'DIAGRAMA DE ARQUITETURA',
  modalClose: 'FECHAR [ESC]',
};
