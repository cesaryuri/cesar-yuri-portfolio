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
      pt: 'Aplicação full-stack para auditorias de privacidade em projetos IoT, com API Node.js/TypeScript, banco PostgreSQL e interfaces em React e Flutter.',
      en: 'Full-stack application for privacy audits in IoT projects, with a Node.js/TypeScript API, PostgreSQL database, and React and Flutter interfaces.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'A API REST usa Fastify, Prisma e PostgreSQL para organizar autenticação e regras de auditoria; React e Flutter oferecem interfaces para acessar o fluxo.',
      en: 'The REST API uses Fastify, Prisma, and PostgreSQL for authentication and audit rules; React and Flutter provide interfaces to the workflow.',
    },
    context: {
      pt: 'A ferramenta de auditoria IoT foi desenvolvida em pesquisa CNPq/UFRPE sobre governança de dados e privacidade em dispositivos conectados.',
      en: 'The IoT audit tool was developed through CNPq/UFRPE research on data governance and privacy in connected devices.',
    },
    results: {
      pt: 'A pesquisa comparativa mapeou mais de 40 requisitos entre LGPD, GDPR, CCPA e ADPPA e resultou em artigo publicado; esse trabalho fundamentou a checklist.',
      en: 'A comparative study mapped over 40 requirements across LGPD, GDPR, CCPA, and ADPPA and led to a published paper that informed the checklist.',
    },
    stack: ['Node.js', 'TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'React', 'Flutter', 'Docker', 'Vitest'],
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
      pt: 'Plataforma IoT ponta a ponta para acompanhar máquinas e sensores: firmware ESP32, mensageria MQTT, API Node.js com TypeScript, PostgreSQL e app Flutter.',
      en: 'End-to-end IoT platform for monitoring machines and sensors, from ESP32 firmware and MQTT to a Node.js/TypeScript API, PostgreSQL, and Flutter app.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Leituras do sensor ACS712 no ESP32 seguem por MQTT até o backend Node.js com TypeScript e o app Flutter; o serviço foi publicado no Heroku e o banco PostgreSQL ficou na AWS.',
      en: 'ACS712 readings from an ESP32 travel over MQTT to a Node.js/TypeScript backend and Flutter app; the service was deployed on Heroku with PostgreSQL on AWS.',
    },
    context: {
      pt: 'O sistema reúne telemetria de corrente, cadastro de equipamentos, documentos técnicos e manutenção. O banco relacional modela usuários, máquinas, sensores, leituras, documentos, alertas e responsáveis.',
      en: 'The system brings together current telemetry, equipment records, technical documents, and maintenance. Its relational schema models users, machines, sensors, readings, documents, alerts, and assigned technicians.',
    },
    results: {
      pt: 'API REST e modelo relacional implementados com Prisma, incluindo migrations para evoluir o esquema. O app Flutter reúne operações de cadastro, consulta de documentos e agendamento de manutenções.',
      en: 'A REST API and relational model built with Prisma, with migrations to evolve the schema. The Flutter app supports records management, document lookup, and maintenance scheduling.',
    },
    stack: ['Node.js', 'TypeScript', 'MQTT', 'Prisma', 'PostgreSQL', 'AWS', 'Heroku', 'ESP32', 'Flutter'],
    githubUrl: undefined,
    diagram: {
      pt: {
        input: { label: 'ESP32 + ACS712', sub: 'Leitura de Corrente' },
        core: { label: 'Broker MQTT', sub: 'Mosquitto Pub/Sub', accent: true },
        branches: [
          { label: 'API Node.js / TS', sub: 'Ingestão & Regras' },
          { label: 'PostgreSQL · AWS', sub: 'Séries & Manutenção' },
        ],
        output: { label: 'App Flutter', sub: 'Painel em Tempo Real' },
      },
      en: {
        input: { label: 'ESP32 + ACS712', sub: 'Current Sensing' },
        core: { label: 'MQTT Broker', sub: 'Mosquitto Pub/Sub', accent: true },
        branches: [
          { label: 'Node.js / TS API', sub: 'Ingestion & Logic' },
          { label: 'PostgreSQL · AWS', sub: 'Telemetry Storage' },
        ],
        output: { label: 'Flutter App', sub: 'Real-Time Dashboard' },
      },
    },
  },
  {
    id: 'agrotech-soil-monitor',
    code: 'CY-09',
    module: 'mod-02',
    title: {
      pt: 'Monitor Agrícola IoT · AgroTech',
      en: 'AgroTech IoT Soil Monitor',
    },
    badge: { pt: 'APP · API · APOIO À DECISÃO', en: 'APP · API · DECISION SUPPORT' },
    shortDesc: {
      pt: 'Sistema agrícola conectado que reúne leituras do solo, app Flutter e recomendações personalizadas para orientar o agricultor.',
      en: 'Connected agricultural system combining soil readings, a Flutter app, and personalized recommendations to guide farmers.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O app combina as leituras dos sensores e aplica regras de decisão para apresentar recomendações adequadas às condições observadas no solo. Na configuração inicial, o Pico W abre um ponto de acesso e um servidor socket HTTP para o Flutter enviar as credenciais de Wi-Fi.',
      en: 'The app combines sensor readings and applies decision rules to suggest actions suited to the observed soil conditions. During first-time setup, the Pico W opens an access point and HTTP socket server so the Flutter app can send Wi-Fi credentials.',
    },
    context: {
      pt: 'O Pico W lê umidade, temperatura, pH e condutividade por RS-485. O sistema conecta firmware MicroPython, configuração e análise no app Flutter, API Node.js/JavaScript no Heroku e histórico em PostgreSQL na AWS.',
      en: 'The Pico W reads moisture, temperature, pH, and conductivity over RS-485. The system connects MicroPython firmware, setup and analysis in the Flutter app, a JavaScript/Node.js API on Heroku, and historical data in PostgreSQL on AWS.',
    },
    results: {
      pt: 'Além do monitoramento e do histórico agrícola, o app interpreta combinações dos parâmetros do solo e apresenta recomendações personalizadas ao agricultor. O projeto integra configuração por socket, firmware, Flutter, API REST e banco PostgreSQL.',
      en: 'Alongside monitoring and agricultural history, the app interprets combinations of soil parameters and presents personalized recommendations to farmers. The project integrates socket-based setup, firmware, Flutter, a REST API, and PostgreSQL.',
    },
    stack: ['Raspberry Pi Pico W', 'MicroPython', 'RS-485', 'Socket HTTP', 'Flutter', 'API REST', 'JavaScript', 'Node.js · Heroku', 'PostgreSQL · AWS'],
    githubUrl: undefined,
    diagram: {
      pt: {
        input: { label: 'Sensor de Solo', sub: 'RS-485 · Leitura Agronômica' },
        core: { label: 'Raspberry Pi Pico W', sub: 'MicroPython · Wi-Fi', accent: true },
        branches: [
          { label: 'App Flutter', sub: 'Configuração · Recomendações' },
          { label: 'Node.js + PostgreSQL', sub: 'API Heroku · Banco AWS' },
        ],
        output: { label: 'Análise para o Agricultor', sub: 'Leituras · Recomendações de manejo' },
      },
      en: {
        input: { label: 'Soil Sensor', sub: 'RS-485 · Agronomic Readings' },
        core: { label: 'Raspberry Pi Pico W', sub: 'MicroPython · Wi-Fi', accent: true },
        branches: [
          { label: 'Flutter App', sub: 'Setup · Recommendations' },
          { label: 'Node.js + PostgreSQL', sub: 'Heroku API · AWS Database' },
        ],
        output: { label: 'Farmer Guidance', sub: 'Readings · Soil-care recommendations' },
      },
    },
  },
];
