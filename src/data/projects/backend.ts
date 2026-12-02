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
      pt: 'API REST para auditorias de conformidade com a LGPD e o GDPR, com autenticação e testes automatizados.',
      en: 'REST API for LGPD and GDPR compliance audits, with authentication and automated tests.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'A API usa Fastify e Prisma, roda em contêineres Docker e conta com testes automatizados em Vitest.',
      en: 'The API uses Fastify and Prisma, runs in Docker containers, and includes automated Vitest tests.',
    },
    context: {
      pt: 'Serviço backend organizado em torno do domínio de auditoria, do controle de acesso e de implantação reproduzível em contêineres.',
      en: 'Backend service organized around the audit domain, access control, and reproducible container deployments.',
    },
    results: {
      pt: 'API modular em TypeScript, com tipagem de ponta a ponta e cobertura de testes automatizados.',
      en: 'Modular TypeScript API with end-to-end typing and automated test coverage.',
    },
    stack: ['Node.js', 'TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'Docker', 'Vitest'],
    githubUrl: 'https://github.com/cesaryuri',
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
      pt: 'O sistema conecta medição elétrica, mensageria para IoT, armazenamento relacional e visualização móvel para equipes de manutenção.',
      en: 'The system connects electrical sensing, IoT messaging, relational storage, and mobile visualization for maintenance teams.',
    },
    results: {
      pt: 'Telemetria integrada do hardware embarcado à interface móvel.',
      en: 'Telemetry pipeline integrated from embedded hardware to the mobile interface.',
    },
    stack: ['Node.js', 'TypeScript', 'MQTT', 'Prisma', 'PostgreSQL', 'ESP32', 'Flutter'],
    githubUrl: 'https://github.com/cesaryuri',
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
    id: 'cloud-async-iot',
    code: 'CY-09',
    module: 'mod-02',
    title: {
      pt: 'Backend assíncrono em nuvem para Mobile e IoT',
      en: 'Async Cloud Backend for Mobile and IoT',
    },
    badge: { pt: 'NUVEM', en: 'CLOUD' },
    shortDesc: {
      pt: 'Serviço em nuvem para receber e gerenciar leituras de sensores IoT conectados a um aplicativo móvel.',
      en: 'Cloud service for ingesting and managing IoT sensor readings connected to a mobile app.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O Node.js usa I/O assíncrona para atender operações de sensores sem bloquear o processamento com threads dedicadas.',
      en: 'Node.js asynchronous I/O handles sensor operations without blocking processing with dedicated threads.',
    },
    context: {
      pt: 'Projeto que conecta a experiência com sistemas embarcados ao desenvolvimento de backends e serviços em nuvem.',
      en: 'Project connecting embedded-systems experience with backend and cloud service development.',
    },
    results: {
      pt: 'Serviço hospedado em AWS ou Heroku para receber dados de sensores de forma assíncrona.',
      en: 'Service hosted on AWS or Heroku for asynchronous sensor data ingestion.',
    },
    stack: ['Node.js', 'Async I/O', 'AWS', 'Heroku', 'IoT'],
    githubUrl: 'https://github.com/cesaryuri',
    diagram: {
      pt: {
        input: { label: 'Sensores IoT', sub: 'Fluxo Contínuo' },
        core: { label: 'Node.js Event Loop', sub: 'Leitura Assíncrona', accent: true },
        branches: [
          { label: 'Cloud Deploy', sub: 'AWS / Heroku' },
          { label: 'API REST', sub: 'Endpoints Leves' },
        ],
        output: { label: 'App Mobile', sub: 'Consumo em Nuvem' },
      },
      en: {
        input: { label: 'IoT Sensors', sub: 'Continuous Stream' },
        core: { label: 'Node.js Event Loop', sub: 'Non-Blocking I/O', accent: true },
        branches: [
          { label: 'Cloud Hosting', sub: 'AWS / Heroku' },
          { label: 'REST API', sub: 'Lightweight Routes' },
        ],
        output: { label: 'Mobile App', sub: 'Cloud Consumption' },
      },
    },
  },
];
