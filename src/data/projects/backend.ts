import { ProjectCartridge } from '../../types/portfolio';

export const BACKEND_PROJECTS: ProjectCartridge[] = [
  {
    id: 'lgpd-checklist-api',
    code: 'CY-05',
    module: 'mod-02',
    shellColor: 'blue',
    title: {
      pt: 'LGPD Checklist API',
      en: 'LGPD Checklist API',
    },
    badge: { pt: 'API TESTADA', en: 'TESTED API' },
    shortDesc: {
      pt: 'Ferramenta full-stack para auditar requisitos LGPD e GDPR em projetos IoT, com API REST, autenticação e testes automatizados.',
      en: 'Full-stack tool for auditing LGPD and GDPR requirements in IoT projects, with a REST API, authentication, and automated tests.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Fastify, Prisma e PostgreSQL estruturam a API; Docker padroniza a execução e Vitest cobre as regras de domínio.',
      en: 'Fastify, Prisma, and PostgreSQL structure the API; Docker standardizes execution, and Vitest covers domain rules.',
    },
    context: {
      pt: 'A ferramenta de auditoria IoT foi desenvolvida em pesquisa CNPq/UFRPE sobre governança de dados e privacidade em dispositivos conectados.',
      en: 'The IoT audit tool was developed through CNPq/UFRPE research on data governance and privacy in connected devices.',
    },
    results: {
      pt: 'A pesquisa comparativa mapeou mais de 40 requisitos entre LGPD, GDPR, CCPA e ADPPA e resultou em artigo publicado; esse trabalho fundamentou a checklist.',
      en: 'A comparative study mapped over 40 requirements across LGPD, GDPR, CCPA, and ADPPA and led to a published paper that informed the checklist.',
    },
    stack: ['Node.js', 'TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'Docker', 'Vitest'],
    githubUrl: 'https://github.com/cesaryuri/LGPD-checklist-api',
    externalLinks: [
      {
        label: { pt: 'ARTIGO PUBLICADO', en: 'PUBLISHED PAPER' },
        url: 'https://sol.sbc.org.br/index.php/sbes/article/view/30416',
      },
    ],
    diagram: {
      pt: {
        input: { label: 'HTTP / Auth JWT', sub: 'Rotas REST' },
        core: { label: 'Fastify + TypeScript', sub: 'Regras de Auditoria', accent: true },
        branches: [
          { label: 'Prisma + Postgres', sub: 'Persistência Relacional' },
          { label: 'Vitest + Docker', sub: 'Testes & Container' },
        ],
        output: { label: 'Checklist LGPD/GDPR', sub: 'Auditoria Verificável' },
      },
      en: {
        input: { label: 'HTTP / Auth', sub: 'REST Endpoints' },
        core: { label: 'Fastify + TypeScript', sub: 'Audit Rules', accent: true },
        branches: [
          { label: 'Prisma + Postgres', sub: 'Relational DB' },
          { label: 'Vitest + Docker', sub: 'Tests & Container' },
        ],
        output: { label: 'LGPD/GDPR Audit', sub: 'Verified Compliance' },
      },
    },
  },
  {
    id: 'pgmi-industrial-iot',
    code: 'CY-06',
    module: 'mod-02',
    title: {
      pt: 'PGMI — Monitoramento industrial IoT',
      en: 'PGMI — Industrial IoT Monitoring',
    },
    badge: { pt: 'PONTA A PONTA', en: 'END-TO-END' },
    shortDesc: {
      pt: 'Plataforma para monitorar, em tempo real, a corrente elétrica de equipamentos industriais.',
      en: 'Platform for real-time monitoring of electrical current in industrial equipment.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Leituras do sensor ACS712 no ESP32 seguem por MQTT até uma API em TypeScript, o PostgreSQL e o aplicativo Flutter.',
      en: 'ACS712 readings from an ESP32 travel over MQTT to a TypeScript API, PostgreSQL, and a Flutter app.',
    },
    context: {
      pt: 'A plataforma acompanha sensores e equipamentos, registra corrente elétrica via MQTT e organiza alertas e manutenções para equipes técnicas.',
      en: 'The platform tracks sensors and equipment, records current readings over MQTT, and organizes alerts and maintenance for technical teams.',
    },
    results: {
      pt: 'O app Flutter reúne cadastro de sensores e máquinas, documentos técnicos e agendamento de manutenções, conectado ao fluxo de telemetria.',
      en: 'The Flutter app brings together sensor and equipment records, technical documents, and maintenance scheduling alongside the telemetry pipeline.',
    },
    stack: ['Node.js', 'TypeScript', 'MQTT', 'Prisma', 'PostgreSQL', 'ESP32', 'Flutter'],
    githubUrl: undefined,
    diagram: {
      pt: {
        input: { label: 'ESP32 + ACS712', sub: 'Leitura de Corrente' },
        core: { label: 'Broker MQTT', sub: 'Mosquitto Pub/Sub', accent: true },
        branches: [
          { label: 'API Node.js / TS', sub: 'Ingestão & Regras' },
          { label: 'PostgreSQL', sub: 'Séries & Manutenção' },
        ],
        output: { label: 'App Flutter', sub: 'Painel em Tempo Real' },
      },
      en: {
        input: { label: 'ESP32 + ACS712', sub: 'Current Sensing' },
        core: { label: 'MQTT Broker', sub: 'Mosquitto Pub/Sub', accent: true },
        branches: [
          { label: 'Node.js / TS API', sub: 'Ingestion & Logic' },
          { label: 'PostgreSQL', sub: 'Telemetry Storage' },
        ],
        output: { label: 'Flutter App', sub: 'Real-Time Dashboard' },
      },
    },
  },
  {
    id: 'agrotech-soil-monitor',
    code: 'CY-09',
    module: 'mod-03',
    title: {
      pt: 'Monitor Agrícola IoT · AgroTech',
      en: 'AgroTech IoT Soil Monitor',
    },
    badge: { pt: 'SENSOR · APP · NUVEM', en: 'SENSOR · APP · CLOUD' },
    shortDesc: {
      pt: 'Sistema de monitoramento de solo com Raspberry Pi Pico W, comunicação RS-485, app Flutter e backend em nuvem.',
      en: 'Soil-monitoring system with a Raspberry Pi Pico W, RS-485 communication, a Flutter app, and a cloud backend.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O Pico W lê os parâmetros do sensor via RS-485; o app Flutter configura e calibra o dispositivo por Socket, e o backend Node.js grava o histórico no PostgreSQL.',
      en: 'The Pico W reads sensor values over RS-485; the Flutter app configures and calibrates the device through a socket, while a Node.js backend stores history in PostgreSQL.',
    },
    context: {
      pt: 'Projeto de monitoramento voltado à agricultura familiar, integrando firmware MicroPython, aplicativo móvel e serviços de backend para acompanhar parâmetros do solo.',
      en: 'Soil monitoring project for family farming, integrating MicroPython firmware, a mobile app, and backend services to track soil parameters.',
    },
    results: {
      pt: 'O fluxo reúne leituras de umidade, temperatura, pH e condutividade, calibração pelo app Flutter e armazenamento no PostgreSQL em nuvem.',
      en: 'The system brings together moisture, temperature, pH, and conductivity readings, Flutter-based calibration, and cloud PostgreSQL storage.',
    },
    stack: ['Raspberry Pi Pico W', 'MicroPython', 'RS-485', 'Flutter', 'Socket', 'Node.js', 'PostgreSQL', 'AWS'],
    githubUrl: undefined,
    diagram: {
      pt: {
        input: { label: 'Sensor de Solo', sub: 'RS-485 · Leitura Agronômica' },
        core: { label: 'Raspberry Pi Pico W', sub: 'MicroPython · Wi-Fi', accent: true },
        branches: [
          { label: 'App Flutter', sub: 'Configuração via Socket' },
          { label: 'Node.js + PostgreSQL', sub: 'API · Histórico na AWS' },
        ],
        output: { label: 'Monitoramento do Solo', sub: 'Umidade · Temperatura · pH · Condutividade' },
      },
      en: {
        input: { label: 'Soil Sensor', sub: 'RS-485 · Agronomic Readings' },
        core: { label: 'Raspberry Pi Pico W', sub: 'MicroPython · Wi-Fi', accent: true },
        branches: [
          { label: 'Flutter App', sub: 'Socket Configuration' },
          { label: 'Node.js + PostgreSQL', sub: 'API · AWS History' },
        ],
        output: { label: 'Soil Monitoring', sub: 'Moisture · Temperature · pH · Conductivity' },
      },
    },
  },
];
