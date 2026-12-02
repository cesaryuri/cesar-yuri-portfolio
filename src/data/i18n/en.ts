import { UiCopy } from '../../types/portfolio';

export const EN_COPY: UiCopy = {
  status: 'AVAILABLE · INTERN / JR',
  nav: {
    home: '01. CONSOLE',
    engineering: '02. BASE & LOG',
    lab: '03. LAB',
    contact: '04. CONTACT',
  },
  heroTag: 'COMPUTER ENGINEERING · UFRPE · AI RESEARCHER AFFILIATED WITH NEES',
  heroTitle: 'From low-level to applied AI.',
  heroSub:
    'I build modular systems connecting AI agents, reliable backends, and real hardware.',
  heroBio:
    'Computer Engineering student (UFRPE) and AI researcher affiliated with NEES. Focused on Generative AI applications (RAG, LangGraph, Tool Calling) and Backend Engineering (Node.js/Python) — grounded in Embedded Systems, IoT, and Robotics.',
  ctaPrimary: 'Explore Cartridges',
  ctaGithub: 'GitHub (@cesaryuri)',
  consoleHeader: 'CY-16 // MODULAR CONSOLE',
  consoleHint: '▲▼ PROJECTS · ◀▶ SUMMARY/DECISION · SELECT CHANGE MODULE · A OPEN PROJECT · START TRAY',
  consoleSpecs: [
    { k: 'NEES (CNPq)', v: 'AI Research' },
    { k: '9TH RCX 2024', v: '3kg Autonomous Sumo' },
    { k: 'CORE FOUNDATION', v: 'OS · Arch · Embedded' },
    { k: "REC'N'PLAY 2026", v: 'LiFi Experience' },
  ],
  projectsKicker: '// 01. CARTRIDGE BAY',
  projectsTitle: 'Projects & Systems Built',
  projectsSub:
    'Filter by module, click a cartridge to load it into the console, then choose “View project” to open its details.',
  filterAll: 'ALL',
  activeSlotLabel: 'ACTIVE CARTRIDGE READER // SLOT 01',
  inspectCase: 'VIEW PROJECT',
  insertLabel: 'INSERT',
  pluggedLabel: 'LOADED',
  trayLabel: 'CARTRIDGE TRAY',
  paginationPrev: 'PREV',
  paginationNext: 'NEXT',
  paginationBank: 'BANK',
  patchbayKicker: '// 02. HARDWARE PATCHBAY',
  patchbayTitle: 'Principles & Stack',
  viewModuleProjects: 'View projects',
  principles: [
    {
      ch: 'CH-01',
      title: 'NO BLACK BOXES',
      desc: 'From oscilloscope traces to SQL query plans: I understand the underlying mechanism before adding abstractions.',
    },
    {
      ch: 'CH-02',
      title: 'FUNCTIONAL SIMPLICITY',
      desc: 'Clean code, minimal boilerplate, zero inflated metrics, and focus on solving the real problem.',
    },
    {
      ch: 'CH-03',
      title: 'MODULAR THINKING',
      desc: 'Systems broken into clear, independently testable pieces that evolve without breaking the whole.',
    },
  ],
  questKicker: '// 03. EEPROM // 16-BIT QUEST LOG',
  questTitle: 'Timeline & Milestones',
  quests: [
    {
      tag: 'CURRENT · RESEARCH',
      title: 'Undergraduate AI Researcher (CNPq) affiliated with NEES',
      desc: 'Building a multi-user WhatsApp RAG assistant (Meta Cloud API) and a corporate Text-to-SQL analytics agent for management reports.',
      tags: ['CNPq', 'LangGraph', 'FAISS', 'Meta API'],
    },
    {
      tag: 'UNTIL 05/2026 · LEADERSHIP',
      title: 'Development Lead — Autobots UFRPE',
      desc: 'Technical leadership across mechanics, electronics, and firmware in competitive robotics; 9th place nationally in 3kg Autonomous Sumo at RCX 2024 (São Paulo).',
      tags: ['9th Nationally · RCX 2024', '3kg Sumo', 'C++ / Firmware'],
    },
    {
      tag: '2025–2026 · PUBLICATION & EVENTS',
      title: "Li-Fi Technical Paper (5p) & REC'n'Play 2026",
      desc: 'Technical writing and hardware design of a 650nm optical link; participant in Embedded/IoT Forum and Arena Robótica Recife.',
      tags: ['5p Paper', '650nm Laser', 'EasyEDA', "REC'n'Play"],
    },
    {
      tag: '2027/2028 · EDUCATION',
      title: 'B.Sc. in Computer Engineering — UFRPE (UABJ)',
      desc: 'Focused on Operating Systems, Computer Architecture, and Embedded Systems · Systems Development Technician · Oracle Next Education (Java/Spring).',
      tags: ['UFRPE · UABJ', 'Embedded Systems', 'ONE · Java/Spring'],
    },
  ],
  labKicker: '// 04. EXPANSION PAKS & OFF-DUTY',
  labTitle: 'Workbench & References',
  labs: [
    {
      code: 'EXP-01',
      status: 'CONCEPT',
      title: 'MicroPython Physical Debugger',
      desc: 'Programmable hardware tool concept to automatically validate analog/digital pins, frequency, and MCU protocols.',
    },
    {
      code: 'EXP-02',
      status: 'BENCH',
      title: 'DIY Audio & Analog Electronics',
      desc: '15" bass amp and custom Bluetooth speaker with linear-to-log potentiometer curve correction (2.2k resistor).',
    },
    {
      code: 'EXP-03',
      status: 'IOT',
      title: 'Automation & Physical Systems',
      desc: 'Local-network IoT device integration and hands-on hydraulic control diagnostics.',
    },
  ],
  offDutyTitle: 'OFF-DUTY // REFERENCES',
  offDutyText:
    'Outside of code: music & sound synthesis, maker electronics on the bench, and the modular engineering of classic consoles — SNES, Zelda, and Chrono Trigger.',
  offDutyBadges: ['♪ SYNTH & AUDIO', '⚡ MAKER BENCH', '◆ 16-BIT CONSOLES'],
  contactKicker: '// 05. I/O PORTS · OPEN FOR OPPORTUNITIES',
  contactTitle: "Let's build something solid together?",
  contactSub:
    'Looking for an Internship or Junior Engineer role in Applied AI, Backend Engineering, or Embedded Systems / IoT.',
  footerNote: '© 2026 Cesar Yuri · Belo Jardim / Recife, Brazil · Built modularly.',
  modalContext: 'CONTEXT & PROBLEM',
  modalDecision: 'ENGINEERING DECISION',
  modalResults: 'RESULTS & LEARNINGS',
  modalArch: 'ARCHITECTURE DIAGRAM',
  modalClose: 'CLOSE [ESC]',
};
