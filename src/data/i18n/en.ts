import { UiCopy } from '../../types/portfolio';

export const EN_COPY: UiCopy = {
  status: 'OPEN TO INTERNSHIPS · JR',
  nav: {
    home: '01. CONSOLE',
    engineering: '02. ENGINEERING & LOG',
    lab: '03. WORKBENCH',
    contact: '04. CONTACT',
  },
  heroTag: 'COMPUTER ENGINEERING · UFRPE · AI STUDENT RESEARCHER, AFFILIATED WITH NEES',
  heroTitle: 'From low-level to applied AI.',
  heroSub:
    'I build systems connecting applied AI, backend engineering, and real hardware.',
  heroBio:
    'Computer Engineering student at UFRPE and AI student researcher, affiliated with NEES. I build generative AI applications using RAG, LangGraph, and tool calling, alongside Node.js and Python backends, grounded in practical experience with embedded systems, IoT, and robotics.',
  ctaPrimary: 'EXPLORE PROJECTS',
  ctaGithub: 'GitHub (@cesaryuri)',
  consoleHeader: 'CY-16 // MODULAR CONSOLE',
  consoleHint: '▲▼ PROJECT · ◀▶ SUMMARY/DECISION · SELECT MODULE · A OPEN PROJECT · START TRAY',
  consoleSpecs: [
    { k: 'NEES (CNPq)', v: 'AI research' },
    { k: '9th RCX 2024', v: '3 kg autonomous sumo' },
    { k: 'ENGINEERING FOUNDATION', v: 'OS · Architecture · Embedded' },
    { k: "REC'N'PLAY 2026", v: 'LiFi Experience' },
  ],
  projectsKicker: '// 01. CARTRIDGE BAY',
  projectsTitle: 'Projects and systems built',
  projectsSub:
    'Filter by module, click a cartridge to load it into the console, then choose “View project” to open its details.',
  filterAll: 'ALL',
  activeSlotLabel: 'ACTIVE READER // SLOT 01',
  inspectCase: 'VIEW PROJECT',
  insertLabel: 'INSERT',
  pluggedLabel: 'LOADED',
  trayLabel: 'CARTRIDGE TRAY',
  paginationPrev: 'PREVIOUS',
  paginationNext: 'NEXT',
  paginationBank: 'BANK',
  patchbayKicker: '// 02. HARDWARE PATCHBAY',
  patchbayTitle: 'Principles & Stack',
  viewModuleProjects: 'View projects',
  principles: [
    {
      ch: 'CH-01',
      title: 'NO BLACK BOXES',
      desc: 'From oscilloscope signals to SQL query plans, I aim to understand the underlying mechanism before adding abstractions.',
    },
    {
      ch: 'CH-02',
      title: 'FUNCTIONAL SIMPLICITY',
      desc: 'Clear code, minimal unnecessary complexity, and a focus on solving the problem. No invented metrics.',
    },
    {
      ch: 'CH-03',
      title: 'MODULAR THINKING',
      desc: 'I divide systems into well-defined, testable parts that can evolve without compromising the whole.',
    },
  ],
  questKicker: '// 03. EEPROM // 16-BIT QUEST LOG',
  questTitle: 'Timeline & Milestones',
  quests: [
    {
      tag: 'RESEARCH',
      title: 'AI student researcher, affiliated with NEES',
      desc: 'Building a WhatsApp RAG assistant and a Text-to-SQL agent for management reports.',
      tags: ['CNPq', 'LangGraph', 'FAISS', 'Meta API'],
    },
    {
      tag: 'LEADERSHIP · UNTIL 05/2026',
      title: 'Development Lead — Autobots UFRPE',
      desc: 'Technical leadership across mechanics, electronics, and firmware in competitive robotics. The team placed 9th nationally in 3 kg Autonomous Sumo at RCX 2024 in São Paulo.',
      tags: ['9th Nationally · RCX 2024', '3 kg Sumo', 'C++ / Firmware'],
    },
    {
      tag: 'PUBLICATION & EVENTS · 2025–2026',
      title: "Li-Fi optical communication paper and REC'n'Play",
      desc: "Technical writing and review of a 650 nm laser optical link. The project was submitted to REC'n'Play 2026.",
      tags: ['5-Page Paper', '650 nm Laser', 'EasyEDA', "REC'n'Play"],
    },
    {
      tag: 'EDUCATION · EXPECTED 2027/2028',
      title: 'Computer Engineering — UFRPE (UABJ)',
      desc: 'Focus on Operating Systems, Computer Architecture, and Embedded Systems. Systems Development Technician; Oracle Next Education in Java and Spring.',
      tags: ['UFRPE · UABJ', 'Embedded Systems', 'ONE · Java/Spring'],
    },
  ],
  labKicker: '// 04. EXPANSION PAKS & OFF-DUTY',
  labTitle: 'Workbench & Interests',
  labs: [
    {
      code: 'EXP-01',
      status: 'CONCEPT',
      title: 'MicroPython hardware debugger',
      desc: 'A programmable hardware tool concept for checking microcontroller analog and digital pins, frequency, and protocols.',
    },
    {
      code: 'EXP-02',
      status: 'WORKBENCH',
      title: 'DIY audio and analog electronics',
      desc: '15″ bass amplifier and Bluetooth speaker. In the speaker, I adjusted the 2.2 kΩ linear potentiometer response to approximate a logarithmic curve.',
    },
    {
      code: 'EXP-03',
      status: 'IoT',
      title: 'Automation and physical systems',
      desc: 'Local-network IoT device integration and hands-on diagnostics of hydraulic control systems.',
    },
  ],
  offDutyTitle: 'OFF-DUTY // INTERESTS',
  offDutyText:
    'Outside of code, I enjoy music and sound synthesis, maker electronics, and the modular engineering of classic games and consoles — from the SNES to Zelda and Chrono Trigger.',
  offDutyBadges: ['♪ SYNTH & AUDIO', '⚡ MAKER ELECTRONICS', '◆ CLASSIC GAMES'],
  contactKicker: '// 04. CONTACT · OPEN TO OPPORTUNITIES',
  contactTitle: 'Let’s build something solid together.',
  contactSub:
    'I’m looking for an internship or junior role in applied AI, backend engineering, or embedded systems and IoT.',
  footerNote: '© 2026 Cesar Yuri · Belo Jardim / Recife, Brazil · Built modularly.',
  modalContext: 'CONTEXT & PROBLEM',
  modalDecision: 'ENGINEERING DECISION',
  modalResults: 'RESULTS & LEARNINGS',
  modalArch: 'ARCHITECTURE DIAGRAM',
  modalClose: 'CLOSE [ESC]',
};
