import { ProjectCartridge } from '../../types/portfolio';

export const BACKEND_PROJECTS: ProjectCartridge[] = [
  {
    id: 'lgpd-checklist-api',
    code: 'CY-05',
    module: 'mod-02',
    shellColor: 'blue',
    title: {
      pt: 'LGPD Checklist API',
      en: 'LGPD Compliance Checklist API',
    },
    badge: { pt: 'API TESTADA', en: 'TESTED API' },
    shortDesc: {
      pt: 'API REST estruturada para auditoria e acompanhamento de conformidade com LGPD/GDPR com autenticação e testes.',
      en: 'Structured REST API for LGPD/GDPR data protection compliance audits with user authentication and automated tests.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Arquitetura enxuta em Fastify + Prisma ORM, containerizada com Docker e validada com suíte automatizada em Vitest.',
      en: 'Lean Fastify + Prisma ORM architecture, containerized with Docker and backed by an automated Vitest test suite.',
    },
    context: {
      pt: 'Serviço backend focado em clareza de domínio, segurança de acesso e facilidade de deploy em contêineres.',
      en: 'Backend service focused on clean domain modeling, access control, and reproducible container deployments.',
    },
    results: {
      pt: 'API modular, tipada de ponta a ponta em TypeScript e coberta por testes automatizados.',
      en: 'Modular, end-to-end TypeScript API with automated test coverage.',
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
      pt: 'PGMI — Manutenção Industrial IoT',
      en: 'PGMI — Industrial Maintenance IoT',
    },
    badge: { pt: 'END-TO-END', en: 'END-TO-END' },
    shortDesc: {
      pt: 'Plataforma ponta a ponta para monitoramento de corrente elétrica de equipamentos industriais em tempo real.',
      en: 'End-to-end platform for real-time electrical current telemetry of industrial machinery.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Pipeline desacoplado do sensor ACS712 no ESP32 via broker MQTT (Mosquitto) até API TypeScript/PostgreSQL e app Flutter.',
      en: 'Decoupled pipeline from ACS712 sensors on ESP32 through MQTT (Mosquitto) to a TypeScript/PostgreSQL API and Flutter app.',
    },
    context: {
      pt: 'Integra camada física de medição elétrica, mensageria leve para IoT, persistência relacional e visualização mobile para equipes de manutenção.',
      en: 'Bridges physical current sensing, lightweight IoT messaging, relational persistence, and mobile visualization.',
    },
    results: {
      pt: 'Telemetria contínua operando do hardware embarcado até a interface móvel.',
      en: 'Continuous telemetry pipeline running from embedded hardware to mobile client.',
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
      pt: 'Backend Cloud Assíncrono (Mobile + IoT)',
      en: 'Async Cloud Backend (Mobile + IoT)',
    },
    badge: { pt: 'CLOUD', en: 'CLOUD' },
    shortDesc: {
      pt: 'Serviço em nuvem para ingestão e gerenciamento de leituras de sensores IoT integrados a aplicação mobile.',
      en: 'Cloud service ingesting and managing IoT sensor streams connected to a mobile client application.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Uso do modelo de leitura assíncrona nativa do Node.js (em vez de threads) para lidar com I/O de sensores com baixo overhead.',
      en: 'Leveraged Node.js native non-blocking async I/O (rather than threads) to handle concurrent sensor reads with low overhead.',
    },
    context: {
      pt: 'Um dos projetos fundacionais da minha transição para arquitetura backend e cloud integrada a dispositivos físicos.',
      en: 'One of the foundational projects bridging my embedded background into cloud backend engineering.',
    },
    results: {
      pt: 'Serviço hospedado em nuvem (AWS / Heroku) com ingestão assíncrona estável para dados de sensores.',
      en: 'Cloud-hosted service (AWS / Heroku) delivering reliable async sensor data ingestion.',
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
