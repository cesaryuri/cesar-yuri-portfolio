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
      pt: 'Aplicação full-stack para auditorias de privacidade em projetos IoT, com API Node.js/TypeScript (Express, Zod, bcrypt e JWT), banco PostgreSQL e interface web em React e TypeScript.',
      en: 'Full-stack application for privacy audits in IoT projects, with a Node.js/TypeScript API (Express, Zod, bcrypt, and JWT), PostgreSQL database, and React/TypeScript web interface.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'A API REST em Express, Prisma e PostgreSQL utiliza validação de esquemas com Zod, senhas protegidas com bcrypt e autenticação JWT; o frontend em React e TypeScript conduz o fluxo de auditoria e geração de relatórios.',
      en: 'The REST API in Express, Prisma, and PostgreSQL uses Zod schema validation, bcrypt password hashing, and JWT authentication; the React and TypeScript frontend drives the audit workflow and report generation.',
    },
    context: {
      pt: 'A ferramenta de auditoria IoT foi desenvolvida em pesquisa CNPq/UFRPE sobre governança de dados e privacidade em dispositivos conectados.',
      en: 'The IoT audit tool was developed through CNPq/UFRPE research on data governance and privacy in connected devices.',
    },
    architectureNotes: {
      pt: [
        'Clean Architecture em 3 camadas: Domain (entidades, regras de negócio e casos de uso), Delivery (rotas HTTP / API REST) e Infrastructure (PostgreSQL, Prisma ORM e serviços externos).',
        'Ambiente reproduzível com Docker Compose subindo API, banco PostgreSQL e PGAdmin, com migrations versionadas via Prisma.',
        'Frontend desacoplado em React (LGPD-checklist-frontend) consumindo a API REST autenticada por JWT.',
      ],
      en: [
        '3-layer Clean Architecture: Domain (entities, business rules, and use cases), Delivery (HTTP / REST API routes), and Infrastructure (PostgreSQL, Prisma ORM, and external services).',
        'Reproducible Docker Compose setup running the API, PostgreSQL, and PGAdmin with versioned Prisma migrations.',
        'Decoupled React frontend (LGPD-checklist-frontend) consuming the JWT-authenticated REST API.',
      ],
    },
    engineeringHighlights: {
      pt: [
        'Pirâmide completa de testes automatizados: unitários (npm run test), integração ponta a ponta (test:e2e) e testes de arquitetura (test:arch) para garantir aderência às fronteiras da Clean Architecture.',
        'Modelagem orientada à conformidade com leis de proteção de dados (LGPD, GDPR, CCPA e ADPPA), rastreando requisitos por projeto e dispositivo.',
      ],
      en: [
        'Three-tier automated test suite: unit tests (npm run test), end-to-end integration tests (test:e2e), and architecture tests (test:arch) enforcing Clean Architecture boundaries.',
        'Compliance-driven domain modeling covering LGPD, GDPR, CCPA, and ADPPA requirements per project and device.',
      ],
    },
    results: {
      pt: 'A pesquisa comparativa mapeou mais de 40 requisitos entre LGPD, GDPR, CCPA e ADPPA e resultou em artigo publicado; esse trabalho fundamentou a checklist.',
      en: 'A comparative study mapped over 40 requirements across LGPD, GDPR, CCPA, and ADPPA and led to a published paper that informed the checklist.',
    },
    resultEvidences: {
      pt: [
        'Dois artigos científicos publicados nos anais do SBES (SBC) — mapeamento de requisitos e apresentação da ferramenta.',
        'Sistema web publicado em produção (lgpd-checklist.cin.ufpe.br) com vídeo demonstrativo arquivado no Zenodo.',
        'Suíte automatizada unificada (npm run test:all) cobrindo testes de unidade, integração E2E e regras arquiteturais.',
      ],
      en: [
        'Two peer-reviewed papers published in SBES (SBC) proceedings — requirements mapping and tool paper.',
        'Live web system hosted in production (lgpd-checklist.cin.ufpe.br) with demonstration video archived on Zenodo.',
        'Unified automated test suite (npm run test:all) covering unit, E2E integration, and architectural rules.',
      ],
    },
    stack: ['Node.js', 'TypeScript', 'Express', 'Zod', 'bcrypt', 'JWT', 'Prisma', 'PostgreSQL', 'React', 'Docker', 'Vitest', 'Supertest'],
    githubUrl: 'https://github.com/cesaryuri/LGPD-checklist-api',
    externalLinks: [
      {
        label: { pt: 'SISTEMA WEB', en: 'LIVE WEB APP' },
        url: 'https://lgpd-checklist.cin.ufpe.br',
      },
      {
        label: { pt: 'FRONTEND', en: 'FRONTEND' },
        url: 'https://github.com/cesaryuri/LGPD-checklist-frontend',
      },
      {
        label: { pt: 'ARTIGO SBES · FERRAMENTA', en: 'SBES TOOL PAPER' },
        url: 'https://sol.sbc.org.br/index.php/sbes/article/view/47269',
      },
      {
        label: { pt: 'ARTIGO SBES · REQUISITOS', en: 'SBES REQUIREMENTS PAPER' },
        url: 'https://sol.sbc.org.br/index.php/sbes/article/view/30416',
      },
      {
        label: { pt: 'VÍDEO · ZENODO', en: 'VIDEO · ZENODO' },
        url: 'https://zenodo.org/records/20368220?preview_file=Arquivo-Checklist-IoMT-Demonstrac%CC%A7a%CC%83o.mp4',
      },
    ],
    video: {
      src: 'https://zenodo.org/records/20368220/files/Arquivo-Checklist-IoMT-Demonstrac%CC%A7a%CC%83o.mp4',
      kind: 'video',
      title: {
        pt: 'Demonstração do sistema LGPD Checklist (IoMT)',
        en: 'LGPD Checklist (IoMT) System Demonstration',
      },
      caption: {
        pt: 'Vídeo demonstrativo do sistema em funcionamento (hospedado no Zenodo, carregado sob demanda).',
        en: 'Demonstration video of the live system (hosted on Zenodo, loaded on demand).',
      },
    },
    diagram: {
      pt: {
        input: { label: 'React / TS + Auth JWT', sub: 'Validação Zod · bcrypt' },
        core: { label: 'Express + TypeScript', sub: 'Clean Architecture', accent: true },
        branches: [
          { label: 'Prisma + Postgres', sub: 'Persistência Relacional' },
          { label: 'Vitest + Supertest', sub: 'Unit · E2E · Arch · Docker' },
        ],
        output: { label: 'Checklist LGPD/GDPR', sub: 'Auditoria Verificável' },
      },
      en: {
        input: { label: 'React / TS + JWT Auth', sub: 'Zod Validation · bcrypt' },
        core: { label: 'Express + TypeScript', sub: 'Clean Architecture', accent: true },
        branches: [
          { label: 'Prisma + Postgres', sub: 'Relational DB' },
          { label: 'Vitest + Supertest', sub: 'Unit · E2E · Arch · Docker' },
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
      pt: 'PGMI: Monitoramento industrial IoT',
      en: 'PGMI: Industrial IoT Monitoring',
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
    problem: {
      pt: 'Voltado à agricultura familiar, o sistema busca oferecer ao produtor acompanhamento prático do status atual do solo e recomendações de manejo com base em sensores inteligentes, sem exigir configuração técnica complexa em campo.',
      en: 'Designed for family farming, the system provides growers with practical soil-status monitoring and care recommendations from smart sensors without requiring complex field setup.',
    },
    architectureNotes: {
      pt: [
        'Firmware embarcado (Raspberry Pi Pico W em MicroPython): realiza leitura dos sensores agronômicos via RS-485 e expõe modo Access Point + servidor socket HTTP no primeiro pareamento.',
        'Backend REST (Node.js / JavaScript no Heroku + PostgreSQL na AWS): recebe e armazena o histórico de medições por cultura e dispositivo.',
        'Aplicativo Flutter (App-Agrotech): gerencia o pareamento inicial do Wi-Fi, exibe o status atual do solo e aplica regras de recomendação para manejo.',
      ],
      en: [
        'Embedded firmware (Raspberry Pi Pico W in MicroPython): acquires agronomic sensor readings over RS-485 and exposes an Access Point + HTTP socket server for initial Wi-Fi provisioning.',
        'REST backend (Node.js / JavaScript on Heroku + PostgreSQL on AWS): ingests and stores historical measurements by crop and sensor.',
        'Flutter app (App-Agrotech): handles initial Wi-Fi provisioning, displays live soil status, and applies management recommendation rules.',
      ],
    },
    results: {
      pt: 'Além do monitoramento e do histórico agrícola, o app interpreta combinações dos parâmetros do solo e apresenta recomendações personalizadas ao agricultor. O projeto integra configuração por socket, firmware, Flutter, API REST e banco PostgreSQL.',
      en: 'Alongside monitoring and agricultural history, the app interprets combinations of soil parameters and presents personalized recommendations to farmers. The project integrates socket-based setup, firmware, Flutter, a REST API, and PostgreSQL.',
    },
    stack: ['Raspberry Pi Pico W', 'MicroPython', 'RS-485', 'Socket HTTP', 'Flutter', 'API REST', 'JavaScript', 'Node.js', 'Heroku', 'PostgreSQL', 'AWS'],
    githubUrl: 'https://github.com/cesaryuri/App-Agrotech',
    externalLinks: [
      {
        label: { pt: 'BACKEND API', en: 'BACKEND API' },
        url: 'https://github.com/cesaryuri/Backend-Projeto-Agrotech',
      },
      {
        label: { pt: 'FIRMWARE PICO W', en: 'PICO W FIRMWARE' },
        url: 'https://github.com/cesaryuri/Soil-sensor-analyzer-with-Raspberry-Pi-Pico-W-IoT',
      },
    ],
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
