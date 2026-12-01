export type Lang = 'pt' | 'en';
export type ModuleId = 'mod-01' | 'mod-02' | 'mod-03';

export interface ArchNode {
  label: string;
  sub?: string;
  accent?: boolean;
}

export interface ArchDiagram {
  input: ArchNode;
  core: ArchNode;
  branches: ArchNode[];
  output: ArchNode;
}

export interface ProjectCartridge {
  id: string;
  code: string;
  module: ModuleId;
  featured?: boolean;
  wide?: boolean;
  title: Record<Lang, string>;
  badge: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  decisionTitle: Record<Lang, string>;
  decision: Record<Lang, string>;
  context: Record<Lang, string>;
  results: Record<Lang, string>;
  stack: string[];
  githubUrl: string;
  diagram: Record<Lang, ArchDiagram>;
}

export const MODULES_META: Record<
  ModuleId,
  {
    code: string;
    buttonLetter: string;
    colorVar: string;
    softVar: string;
    name: Record<Lang, string>;
    shortName: Record<Lang, string>;
    tags: string;
    stack: string[];
  }
> = {
  'mod-01': {
    code: 'MOD-01',
    buttonLetter: 'A',
    colorVar: 'var(--mod-ai)',
    softVar: 'var(--mod-ai-soft)',
    name: { pt: 'IA Aplicada & Agentes', en: 'Applied AI & Agents' },
    shortName: { pt: 'IA & AGENTES', en: 'AI & AGENTS' },
    tags: 'RAG · Text-to-SQL · Tool Calling · LangGraph',
    stack: [
      'Python',
      'LangChain',
      'LangGraph',
      'RAG',
      'FAISS',
      'Tool Calling',
      'Gemini / OpenAI APIs',
      'Ollama',
      'DeepEval',
    ],
  },
  'mod-02': {
    code: 'MOD-02',
    buttonLetter: 'X',
    colorVar: 'var(--mod-be)',
    softVar: 'var(--mod-be-soft)',
    name: { pt: 'Backend & APIs', en: 'Backend & APIs' },
    shortName: { pt: 'BACKEND', en: 'BACKEND' },
    tags: 'Node.js · TypeScript · Python · Docker',
    stack: [
      'Node.js',
      'TypeScript',
      'Fastify',
      'Flask',
      'Prisma ORM',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Docker',
      'Vitest',
      'n8n',
    ],
  },
  'mod-03': {
    code: 'MOD-03',
    buttonLetter: 'Y',
    colorVar: 'var(--mod-hw)',
    softVar: 'var(--mod-hw-soft)',
    name: { pt: 'Embarcados & IoT', en: 'Embedded & IoT' },
    shortName: { pt: 'EMBARCADOS & IoT', en: 'EMBEDDED & IoT' },
    tags: 'ESP32 · C/C++ · PCB · Li-Fi · Robótica',
    stack: [
      'C / C++',
      'ESP32',
      'Arduino',
      'MicroPython',
      'MQTT',
      'EasyEDA (PCB)',
      'Eletrônica Analógica/Digital',
      'Linux',
    ],
  },
};

export const PROJECTS: ProjectCartridge[] = [
  {
    id: 'artefact-hybrid-agent',
    code: 'CY-01',
    module: 'mod-01',
    featured: true,
    title: {
      pt: 'Agente Híbrido RAG + Text-to-SQL',
      en: 'Hybrid RAG + Text-to-SQL Agent',
    },
    badge: {
      pt: 'DESTAQUE · ARTEFACT',
      en: 'FEATURED · ARTEFACT',
    },
    shortDesc: {
      pt: 'Sistema de IA Generativa para o Empório da Música combinando busca semântica em documentos e consultas SQL estruturadas.',
      en: 'Generative AI system for Empório da Música combining semantic document retrieval with structured SQL database queries.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Orquestração via Tool Calling para o agente decidir dinamicamente quando buscar em base vetorial (RAG) e quando consultar o SQLite via SQL.',
      en: 'Tool Calling orchestration enabling the agent to dynamically decide between vector search (RAG) and structured SQLite queries.',
    },
    context: {
      pt: 'Desenvolvido como solução de engenharia de IA para um domínio real de negócios (Empório da Música), onde perguntas dos usuários misturam regras/catálogo em texto livre e dados tabulares precisos de estoque e vendas.',
      en: 'Built as an AI Engineering solution for a music store domain (Empório da Música), where user queries mix unstructured documentation with structured catalog and inventory data.',
    },
    results: {
      pt: 'Arquitetura híbrida limpa com migração de CSV para SQLite, ferramentas desacopladas por responsabilidade e documentação técnica completa justificando cada escolha.',
      en: 'Clean hybrid architecture migrating raw CSVs to SQLite, decoupled tools by responsibility, and thorough technical documentation justifying each architectural choice.',
    },
    stack: ['Python', 'Tool Calling', 'RAG', 'Text-to-SQL', 'SQLite', 'APIs'],
    githubUrl: 'https://github.com/cesaryuri',
    diagram: {
      pt: {
        input: { label: 'Pergunta do Usuário', sub: 'Linguagem Natural' },
        core: { label: 'LLM Tool Router', sub: 'Decisão Dinâmica', accent: true },
        branches: [
          { label: 'RAG / Vetorial', sub: 'Documentos & Contexto' },
          { label: 'Text-to-SQL', sub: 'Consultas no SQLite' },
        ],
        output: { label: 'Resposta Fundamentada', sub: 'Dados + Contexto' },
      },
      en: {
        input: { label: 'User Query', sub: 'Natural Language' },
        core: { label: 'LLM Tool Router', sub: 'Dynamic Routing', accent: true },
        branches: [
          { label: 'RAG / Vector Store', sub: 'Unstructured Docs' },
          { label: 'Text-to-SQL', sub: 'SQLite Queries' },
        ],
        output: { label: 'Grounded Answer', sub: 'Data + Context' },
      },
    },
  },
  {
    id: 'nees-whatsapp-rag',
    code: 'CY-02',
    module: 'mod-01',
    wide: true,
    title: {
      pt: 'Assistente Virtual WhatsApp com RAG',
      en: 'Multi-User WhatsApp RAG Assistant',
    },
    badge: { pt: 'PESQUISA · NEES', en: 'RESEARCH · NEES' },
    shortDesc: {
      pt: 'Assistente multi-usuário integrado à API Oficial do WhatsApp (Meta) para suporte contextualizado em bases documentais.',
      en: 'Multi-user assistant integrated with Meta WhatsApp Cloud API for contextualized support over institutional documentation.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Controle de escopo por perfil gerenciado via estado da conversa e prompt, evitando complexidade artificial no banco vetorial, com concorrência em Flask.',
      en: 'Profile-based access managed via conversation state and prompt instructions rather than over-engineered vector filters, with concurrent Flask webhooks.',
    },
    context: {
      pt: 'Desenvolvido adjunto ao NEES (Núcleo de Excelência em Tecnologias Sociais) para atender usuários finais e equipes de suporte diretamente pelo WhatsApp.',
      en: 'Built affiliated with NEES (Center of Excellence in Social Technologies) to serve end-users and support teams directly on WhatsApp.',
    },
    results: {
      pt: 'Pipeline multi-usuário operacional com memória por janela (LangChain + FAISS + Gemini) e avaliação honesta sem métricas fabricadas.',
      en: 'Working multi-user pipeline with windowed memory (LangChain + FAISS + Gemini) and rigorous, uninflated evaluation.',
    },
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'Gemini', 'Meta API'],
    githubUrl: 'https://github.com/cesaryuri',
    diagram: {
      pt: {
        input: { label: 'WhatsApp Meta API', sub: 'Webhooks Multi-usuário' },
        core: { label: 'Flask + State Manager', sub: 'Threads & Perfil', accent: true },
        branches: [
          { label: 'FAISS Vector DB', sub: 'Busca Semântica' },
          { label: 'Memória de Janela', sub: 'Contexto por Usuário' },
        ],
        output: { label: 'Gemini LLM', sub: 'Resposta no WhatsApp' },
      },
      en: {
        input: { label: 'Meta WhatsApp API', sub: 'Multi-user Webhooks' },
        core: { label: 'Flask + State Manager', sub: 'Threads & Profile', accent: true },
        branches: [
          { label: 'FAISS Vector DB', sub: 'Semantic Search' },
          { label: 'Window Memory', sub: 'Per-User Context' },
        ],
        output: { label: 'Gemini LLM', sub: 'WhatsApp Reply' },
      },
    },
  },
  {
    id: 'lifi-optical',
    code: 'CY-03',
    module: 'mod-03',
    wide: true,
    title: {
      pt: 'Comunicação Óptica Li-Fi ("LiFi Experience")',
      en: 'Li-Fi Optical Communication ("LiFi Experience")',
    },
    badge: { pt: 'ARTIGO 5P · HARDWARE', en: '5P PAPER · HARDWARE' },
    shortDesc: {
      pt: 'Link de transmissão de dados via laser 650nm documentado em artigo científico de 5 páginas e submetido ao REC\'n\'Play 2026.',
      en: 'Visible-light laser (650nm) data transmission link documented in a 5-page scientific paper and submitted to REC\'n\'Play 2026.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Diagnóstico empírico de saturação no fotodiodo BPW34 (incidência parcial elevou a taxa de leitura) + protocolo OOK/Manchester com CRC-8.',
      en: 'Empirically diagnosed BPW34 photodiode saturation (partial beam alignment boosted read rate) paired with OOK/Manchester encoding and CRC-8.',
    },
    context: {
      pt: 'Projeto completo de telecomunicações e eletrônica analógica/digital, indo do esquemático e PCB customizada no EasyEDA até o firmware no ESP32-C3.',
      en: 'End-to-end telecommunications and analog/digital electronics project, from custom EasyEDA PCBs to ESP32-C3 firmware.',
    },
    results: {
      pt: 'Artigo científico de 5 páginas revisado e finalizado, aumento expressivo na taxa de sinal após ajuste óptico e demonstração interativa estruturada para o REC\'n\'Play 2026.',
      en: 'Completed 5-page technical paper, major signal throughput gain after optical conditioning, and interactive demo prepared for REC\'n\'Play 2026.',
    },
    stack: ['ESP32-C3', 'Laser 650nm', 'BPW34', 'MCP6002 TIA', 'EasyEDA', 'CRC-8'],
    githubUrl: 'https://github.com/cesaryuri',
    diagram: {
      pt: {
        input: { label: 'ESP32-C3 TX', sub: 'OOK + Manchester + CRC-8' },
        core: { label: 'Laser 650nm + MOSFET', sub: 'Canal Óptico', accent: true },
        branches: [
          { label: 'Fotodiodo BPW34', sub: 'Filtro + Controle Saturação' },
          { label: 'MCP6002 (TIA)', sub: 'Amplificação Analógica' },
        ],
        output: { label: 'ESP32-C3 RX', sub: 'Decodificação & Integridade' },
      },
      en: {
        input: { label: 'ESP32-C3 TX', sub: 'OOK + Manchester + CRC-8' },
        core: { label: '650nm Laser + MOSFET', sub: 'Optical Channel', accent: true },
        branches: [
          { label: 'BPW34 Photodiode', sub: 'Optical Conditioning' },
          { label: 'MCP6002 (TIA)', sub: 'Transimpedance Amp' },
        ],
        output: { label: 'ESP32-C3 RX', sub: 'Decoding & CRC Check' },
      },
    },
  },
  {
    id: 'nees-text-to-sql',
    code: 'CY-04',
    module: 'mod-01',
    title: {
      pt: 'Agente Corporativo Text-to-SQL',
      en: 'Corporate Text-to-SQL Analytics Agent',
    },
    badge: { pt: 'PESQUISA · NEES', en: 'RESEARCH · NEES' },
    shortDesc: {
      pt: 'Ferramenta analítica independente voltada a gestores para gerar relatórios de alocação de creches via linguagem natural.',
      en: 'Dedicated analytics agent enabling managers to generate daycare allocation reports from PostgreSQL via natural language.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Separação clara de produto (gestores vs. chatbot de suporte) e orquestração multi-etapas com grafos de estado no LangGraph.',
      en: 'Clear product separation (managers vs. support chatbot) orchestrated with stateful multi-step graphs in LangGraph.',
    },
    context: {
      pt: 'Desenvolvido adjunto ao NEES para permitir consultas analíticas confiáveis sobre views e tabelas relacionais de filas escolares sem escrita manual de SQL.',
      en: 'Developed affiliated with NEES to enable reliable analytical queries over school queue views and relational tables without manual SQL.',
    },
    results: {
      pt: 'Pipeline automatizado de tradução NL-to-SQL e geração de relatórios estruturados via interface Streamlit.',
      en: 'Automated NL-to-SQL pipeline and structured report generation delivered through an interactive Streamlit interface.',
    },
    stack: ['Python', 'LangGraph', 'LangChain', 'PostgreSQL', 'Streamlit'],
    githubUrl: 'https://github.com/cesaryuri',
    diagram: {
      pt: {
        input: { label: 'Gestor / Streamlit', sub: 'Pergunta Analítica' },
        core: { label: 'Grafo LangGraph', sub: 'Validação & Estado', accent: true },
        branches: [
          { label: 'Gerador SQL', sub: 'Schema & Views' },
          { label: 'PostgreSQL', sub: 'Execução Segura' },
        ],
        output: { label: 'Relatório Estruturado', sub: 'Indicadores & Tabelas' },
      },
      en: {
        input: { label: 'Manager / Streamlit', sub: 'Analytics Prompt' },
        core: { label: 'LangGraph State', sub: 'Validation Flow', accent: true },
        branches: [
          { label: 'SQL Generator', sub: 'Schema & Views' },
          { label: 'PostgreSQL', sub: 'Safe Execution' },
        ],
        output: { label: 'Structured Report', sub: 'Metrics & Tables' },
      },
    },
  },
  {
    id: 'lgpd-checklist-api',
    code: 'CY-05',
    module: 'mod-02',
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
    id: 'autobots-sumo',
    code: 'CY-07',
    module: 'mod-03',
    title: {
      pt: 'Robôs Autônomos Sumô — Autobots',
      en: 'Autonomous Sumo Robots — Autobots',
    },
    badge: { pt: '9º RCX 2024', en: '9TH RCX 2024' },
    shortDesc: {
      pt: 'Liderança de desenvolvimento em robótica competitiva (Sumô 3kg e Mini Sumô 500g) com hardware e firmware próprios.',
      en: 'Development leadership in competitive robotics (3kg Autonomous Sumo & 500g Mini Sumo) with custom hardware and firmware.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Firmware C++ com memória direcional de giro e busca em movimento contínuo; chassi 3D Isogrid e pneus moldados em silicone Shore 15A.',
      en: 'C++ firmware with directional turn memory and continuous sweep search; Isogrid 3D-printed chassis and custom Shore 15A silicone tires.',
    },
    context: {
      pt: 'Coordenação técnica de mecânica, eletrônica, PCBs no EasyEDA e estratégia de controle autônomo na equipe Autobots UFRPE.',
      en: 'Technical leadership across mechanics, electronics, EasyEDA PCBs, and autonomous control strategy for Autobots UFRPE.',
    },
    results: {
      pt: '9º lugar nacional na categoria Sumô Autônomo 3kg na RoboCore Experience (RCX 2024) em São Paulo.',
      en: '9th place nationally in 3kg Autonomous Sumo at RoboCore Experience (RCX 2024) in São Paulo.',
    },
    stack: ['C++', 'ESP32', 'ATmega328P', 'EasyEDA', 'Impressão 3D', 'Silicone 15A'],
    githubUrl: 'https://github.com/cesaryuri',
    diagram: {
      pt: {
        input: { label: 'Sensores IR + QRE', sub: '5 Obstáculo + Borda' },
        core: { label: 'Firmware C++ Autônomo', sub: 'Memória Direcional', accent: true },
        branches: [
          { label: 'Ponte H (Bridged)', sub: 'Alta Corrente' },
          { label: 'Tração Shore 15A', sub: 'Chassi Isogrid 3D' },
        ],
        output: { label: 'Reação em Arena', sub: '9º Lugar RCX 2024' },
      },
      en: {
        input: { label: 'IR + QRE Sensors', sub: '5 Opponent + Edge' },
        core: { label: 'C++ Control Firmware', sub: 'Directional Memory', accent: true },
        branches: [
          { label: 'Bridged H-Bridge', sub: 'High Current Drive' },
          { label: 'Shore 15A Tires', sub: 'Isogrid 3D Chassis' },
        ],
        output: { label: 'Arena Response', sub: '9th Place RCX 2024' },
      },
    },
  },
  {
    id: 'parshall-iot',
    code: 'CY-08',
    module: 'mod-03',
    title: {
      pt: 'Calha Parshall IoT (Telemetria Hídrica)',
      en: 'Parshall Flume IoT (Hydraulic Telemetry)',
    },
    badge: { pt: 'IOT · HARDWARE', en: 'IOT · HARDWARE' },
    shortDesc: {
      pt: 'Sistema embarcado de medição de nível e vazão hidráulica com sincronização temporal dedicada e visualização remota.',
      en: 'Embedded water level and flow telemetry system with dedicated hardware timekeeping and remote mobile visualization.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Sensor laser Time-of-Flight (VL53L0X) combinado a módulo RTC DS3231 para precisão temporal, integrado a backend Node.js/MySQL.',
      en: 'Time-of-Flight laser sensor (VL53L0X) paired with DS3231 RTC for timestamp integrity, wired to a Node.js/MySQL backend.',
    },
    context: {
      pt: 'Medição contínua de nível e vazão em calha Parshall com foco em confiabilidade de leitura sem contato físico com a água.',
      en: 'Non-contact continuous level and flow measurement in a Parshall flume with reliable temporal logging.',
    },
    results: {
      pt: 'Sistema funcional de telemetria hídrica integrado do sensor laser ao aplicativo cliente.',
      en: 'Operational hydraulic telemetry system integrated from laser sensor to mobile client.',
    },
    stack: ['ESP32', 'VL53L0X ToF', 'RTC DS3231', 'Node.js', 'MySQL', 'Flutter'],
    githubUrl: 'https://github.com/cesaryuri',
    diagram: {
      pt: {
        input: { label: 'VL53L0X Laser ToF', sub: 'Medição Sem Contato' },
        core: { label: 'ESP32 + RTC DS3231', sub: 'Cálculo & Timestamp', accent: true },
        branches: [
          { label: 'Backend Node.js', sub: 'Sequelize REST' },
          { label: 'Banco MySQL', sub: 'Histórico de Vazão' },
        ],
        output: { label: 'App Flutter', sub: 'Monitoramento Remoto' },
      },
      en: {
        input: { label: 'VL53L0X Laser ToF', sub: 'Non-Contact Level' },
        core: { label: 'ESP32 + DS3231 RTC', sub: 'Flow & Timestamp', accent: true },
        branches: [
          { label: 'Node.js Backend', sub: 'Sequelize REST' },
          { label: 'MySQL DB', sub: 'Flow History' },
        ],
        output: { label: 'Flutter App', sub: 'Remote Monitoring' },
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

export const UI_COPY = {
  pt: {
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
  },
  en: {
    status: 'AVAILABLE · INTERN / JR',
    nav: {
      modules: '01. MODULES',
      patchbay: '02. PATCHBAY',
      questlog: '03. QUEST LOG',
      lab: '04. LAB',
      contact: '05. I/O PORTS',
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
    consoleHint: 'CLICK A MODULE OR A/X/Y BUTTON',
    consoleSpecs: [
      { k: 'NEES (CNPq)', v: 'AI Research' },
      { k: '9TH RCX 2024', v: '3kg Autonomous Sumo' },
      { k: 'CORE FOUNDATION', v: 'OS · Arch · Embedded' },
      { k: "REC'N'PLAY 2026", v: 'LiFi Experience' },
    ],
    projectsKicker: '// 01. CARTRIDGE BAY',
    projectsTitle: 'Projects & Systems Built',
    projectsSub:
      'Click any cartridge in the tray to plug it into the active reader and inspect its architecture.',
    filterAll: 'ALL',
    activeSlotLabel: 'ACTIVE CARTRIDGE READER // SLOT 01',
    inspectCase: 'Inspect Full Case',
    insertLabel: 'INSERT',
    pluggedLabel: 'PLUGGED IN READER',
    trayLabel: 'CARTRIDGE TRAY // SELECT A CARTRIDGE TO INSERT',
    patchbayKicker: '// 02. HARDWARE PATCHBAY',
    patchbayTitle: 'Principles & Stack',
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
      },
      {
        tag: 'UNTIL 05/2026 · LEADERSHIP',
        title: 'Development Lead — Autobots UFRPE',
        desc: 'Technical leadership across mechanics, electronics, and firmware in competitive robotics; 9th place nationally in 3kg Autonomous Sumo at RCX 2024 (São Paulo).',
      },
      {
        tag: '2025–2026 · PUBLICATION & EVENTS',
        title: "Li-Fi Technical Paper (5p) & REC'n'Play 2026",
        desc: 'Technical writing and hardware design of a 650nm optical link; participant in Embedded/IoT Forum and Arena Robótica Recife.',
      },
      {
        tag: '2027/2028 · EDUCATION',
        title: 'B.Sc. in Computer Engineering — UFRPE (UABJ)',
        desc: 'Focused on Operating Systems, Computer Architecture, and Embedded Systems · Systems Development Technician · Oracle Next Education (Java/Spring).',
      },
    ],
    labKicker: '// 04. EXPANSION PAKS & OFF-DUTY',
    labTitle: 'Workbench & References',
    labs: [
      {
        code: 'EXP-01',
        title: 'MicroPython Physical Debugger (Concept)',
        desc: 'Programmable hardware tool concept to automatically validate analog/digital pins, frequency, and MCU protocols.',
      },
      {
        code: 'EXP-02',
        title: 'DIY Audio & Analog Electronics',
        desc: '15" bass amp and custom Bluetooth speaker with linear-to-log potentiometer curve correction (2.2k resistor).',
      },
      {
        code: 'EXP-03',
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
  },
} as const;
