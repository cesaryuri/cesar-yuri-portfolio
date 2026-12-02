import { ProjectCartridge } from '../../types/portfolio';

export const EMBEDDED_PROJECTS: ProjectCartridge[] = [
  {
    id: 'smart-public-lighting',
    code: 'CY-10',
    module: 'mod-03',
    title: { pt: 'Iluminação pública inteligente', en: 'Smart Public Lighting' },
    badge: { pt: 'PESQUISA CNPq · IoT', en: 'CNPq RESEARCH · IoT' },
    shortDesc: {
      pt: 'Sistema de iluminação pública IoT com ESP32, sensores de luminosidade e presença, backend Node.js em JavaScript e aplicativo Flutter.',
      en: 'IoT public-lighting system with ESP32, ambient-light and presence sensors, a JavaScript/Node.js backend, and a Flutter app.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O ESP32 publica as leituras por MQTT; o backend REST em JavaScript/Node.js, hospedado no Heroku, persiste os dados no FreeDB e os disponibiliza ao aplicativo Flutter.',
      en: 'The ESP32 publishes readings over MQTT; a JavaScript/Node.js REST backend on Heroku stores them in FreeDB and serves the Flutter app.',
    },
    context: {
      pt: 'Projeto de pesquisa CNPq/UFRPE aplicado a cidades inteligentes, com foco em observar luminosidade e presença para acompanhar o funcionamento da iluminação.',
      en: 'CNPq/UFRPE smart-city research focused on sensing ambient light and presence to monitor public-lighting operation.',
    },
    results: {
      pt: 'Fluxo completo de telemetria entre sensores, ESP32, MQTT, API Node.js, banco FreeDB e aplicativo Flutter para acompanhamento.',
      en: 'End-to-end telemetry flow across sensors, ESP32, MQTT, a Node.js API, FreeDB storage, and a Flutter monitoring app.',
    },
    stack: ['ESP32', 'Sensores de luminosidade', 'Sensores de presença', 'MQTT', 'JavaScript', 'Node.js', 'API REST', 'FreeDB', 'Heroku', 'Flutter'],
    diagram: {
      pt: {
        input: { label: 'Luminosidade + Presença', sub: 'Sensores do ambiente' },
        core: { label: 'ESP32', sub: 'Leitura e telemetria MQTT', accent: true },
        branches: [
          { label: 'Broker MQTT', sub: 'Mensagens IoT' },
          { label: 'Node.js · JavaScript', sub: 'API no Heroku · FreeDB' },
        ],
        output: { label: 'App Flutter', sub: 'Acompanhamento em tempo real' },
      },
      en: {
        input: { label: 'Ambient Light + Presence', sub: 'Environmental sensors' },
        core: { label: 'ESP32', sub: 'Sensing and MQTT telemetry', accent: true },
        branches: [
          { label: 'MQTT Broker', sub: 'IoT messages' },
          { label: 'Node.js · JavaScript', sub: 'Heroku API · FreeDB' },
        ],
        output: { label: 'Flutter App', sub: 'Real-time monitoring' },
      },
    },
  },
  {
    id: 'modbus-supervisory-system',
    code: 'CY-11',
    module: 'mod-03',
    title: { pt: 'Supervisório industrial Modbus', en: 'Modbus Industrial Supervisory System' },
    badge: { pt: 'AUTOMAÇÃO · RS-485', en: 'AUTOMATION · RS-485' },
    shortDesc: {
      pt: 'Leitura de sensores por Modbus RTU, tradução dos dados para CLP e supervisão local em uma IHM.',
      en: 'Sensor acquisition over Modbus RTU, data mapping for a PLC, and local supervision through an HMI.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O Arduino consulta sensores pela camada física RS-485/Modbus RTU e converte os valores para sinais PWM compatíveis com a interface do CLP.',
      en: 'An Arduino polls sensors over the RS-485 physical layer using Modbus RTU, then maps values to PWM signals compatible with the PLC interface.',
    },
    context: {
      pt: 'Sistema de automação para supervisão de variáveis de processo em uma instalação isolada, sem depender de internet ou serviços externos.',
      en: 'Automation system for supervising process variables in an isolated installation, without relying on internet access or external services.',
    },
    results: {
      pt: 'Fluxo embarcado entre sensores, comunicação industrial, sinais para CLP e visualização local em tempo real pela IHM.',
      en: 'Embedded data flow from sensors through industrial communication and PLC signals to real-time local HMI visualization.',
    },
    stack: ['Arduino', 'Modbus RTU', 'RS-485', 'PWM', 'CLP', 'IHM'],
    diagram: {
      pt: {
        input: { label: 'Sensores', sub: 'Variáveis de processo' },
        core: { label: 'Arduino', sub: 'Mestre Modbus RTU', accent: true },
        branches: [
          { label: 'RS-485', sub: 'Barramento industrial' },
          { label: 'PWM → CLP', sub: 'Mapeamento dos dados' },
        ],
        output: { label: 'IHM Local', sub: 'Supervisão em tempo real' },
      },
      en: {
        input: { label: 'Sensors', sub: 'Process variables' },
        core: { label: 'Arduino', sub: 'Modbus RTU master', accent: true },
        branches: [
          { label: 'RS-485', sub: 'Industrial bus' },
          { label: 'PWM → PLC', sub: 'Data mapping' },
        ],
        output: { label: 'Local HMI', sub: 'Real-time supervision' },
      },
    },
  },
  {
    id: 'lifi-optical',
    code: 'CY-03',
    module: 'mod-03',
    wide: true,
    shellColor: 'green',
    title: {
      pt: 'Comunicação óptica Li-Fi',
      en: 'Li-Fi Optical Communication',
    },
    badge: { pt: 'ARTIGO DE 5 PÁGINAS · HARDWARE', en: '5-PAGE PAPER · HARDWARE' },
    shortDesc: {
      pt: "Enlace de dados com laser de 650 nm, documentado em artigo técnico de cinco páginas e submetido ao REC'n'Play 2026.",
      en: "650 nm laser data link documented in a five-page technical paper and submitted to REC'n'Play 2026.",
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Testes revelaram saturação no fotodiodo BPW34; o projeto usa OOK, Manchester e CRC-8 na transmissão.',
      en: 'Testing revealed saturation in the BPW34 photodiode; the design uses OOK, Manchester encoding, and CRC-8.',
    },
    context: {
      pt: 'Projeto de telecomunicações e eletrônica, do esquemático e da PCB no EasyEDA ao firmware no ESP32-C3.',
      en: 'Telecommunications and electronics project spanning the schematic and EasyEDA PCB through to ESP32-C3 firmware.',
    },
    results: {
      pt: "Artigo de cinco páginas finalizado. O ajuste óptico aumentou a taxa de leitura, e a demonstração foi preparada para o REC'n'Play 2026.",
      en: "Five-page paper completed. Optical alignment improved the read rate, and a demonstration was prepared for REC'n'Play 2026.",
    },
    stack: ['ESP32-C3', 'Laser 650 nm', 'BPW34', 'MCP6002 TIA', 'EasyEDA', 'CRC-8'],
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
    id: 'autobots-sumo',
    code: 'CY-07',
    module: 'mod-03',
    title: {
      pt: 'Robôs autônomos de sumô — Autobots',
      en: 'Autonomous Sumo Robots — Autobots',
    },
    badge: { pt: '9º LUGAR · RCX 2024', en: '9TH PLACE · RCX 2024' },
    shortDesc: {
      pt: 'Liderança de desenvolvimento em robôs de Sumô 3 kg e Mini Sumô 500 g, com hardware e firmware próprios.',
      en: 'Development lead for 3 kg Sumo and 500 g Mini Sumo robots with custom hardware and firmware.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O firmware C++ combina memória direcional e busca contínua; o robô usa chassi Isogrid impresso em 3D e pneus de silicone Shore 15A.',
      en: 'C++ firmware combines directional memory with continuous search; the robot uses a 3D-printed Isogrid chassis and Shore 15A silicone tires.',
    },
    context: {
      pt: 'Coordenação técnica de mecânica, eletrônica, PCBs no EasyEDA e estratégia de controle autônomo na equipe Autobots UFRPE.',
      en: 'Technical coordination of mechanics, electronics, EasyEDA PCBs, and autonomous control strategy for the Autobots UFRPE team.',
    },
    results: {
      pt: '9º lugar nacional no Sumô Autônomo de 3 kg na RoboCore Experience (RCX 2024), em São Paulo.',
      en: '9th place nationally in 3 kg Autonomous Sumo at RoboCore Experience (RCX 2024) in São Paulo.',
    },
    stack: ['C++', 'ESP32', 'ATmega328P', 'EasyEDA', 'Impressão 3D', 'Silicone Shore 15A'],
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
      pt: 'Calha Parshall IoT',
      en: 'Parshall Flume IoT',
    },
    badge: { pt: 'IoT · HARDWARE', en: 'IoT · HARDWARE' },
    shortDesc: {
      pt: 'Sistema de medição de nível e vazão que conecta sensor, ESP32, API Node.js e interface Flutter Web para consultar o histórico remotamente.',
      en: 'Level and flow monitoring system connecting a sensor, ESP32, Node.js API, and Flutter Web interface for remote access to readings.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O ESP32 calcula as leituras do VL53L0X com referência temporal do RTC DS3231 e envia os dados à API REST em JavaScript/Node.js, hospedada no Heroku; o MySQL mantém o histórico.',
      en: 'The ESP32 processes VL53L0X readings with timestamps from the DS3231 RTC and sends them to a JavaScript/Node.js REST API on Heroku; MySQL stores the history.',
    },
    context: {
      pt: 'Medição contínua e sem contato do nível e da vazão, com registro temporal para acompanhar o comportamento hidráulico.',
      en: 'Continuous, non-contact level and flow measurement with timestamps for tracking hydraulic behavior.',
    },
    results: {
      pt: 'O fluxo integra aquisição física, cálculo embarcado, envio à API e persistência em MySQL. A interface Flutter Web, publicada no Vercel, consulta o histórico servido pelo backend no Heroku.',
      en: 'The system connects physical sensing, embedded calculations, API ingestion, and MySQL persistence. A Flutter Web interface on Vercel queries historical data served by the Heroku backend.',
    },
    stack: ['ESP32', 'VL53L0X ToF', 'RTC DS3231', 'API REST', 'JavaScript', 'Node.js · Heroku', 'MySQL', 'Flutter Web · Vercel'],
    diagram: {
      pt: {
        input: { label: 'VL53L0X Laser ToF', sub: 'Medição Sem Contato' },
        core: { label: 'ESP32 + RTC DS3231', sub: 'Cálculo & Timestamp', accent: true },
        branches: [
          { label: 'Node.js · JavaScript', sub: 'API no Heroku' },
          { label: 'Banco MySQL', sub: 'Histórico de Vazão' },
        ],
        output: { label: 'Flutter Web · Vercel', sub: 'Consulta do Histórico' },
      },
      en: {
        input: { label: 'VL53L0X Laser ToF', sub: 'Non-Contact Level' },
        core: { label: 'ESP32 + DS3231 RTC', sub: 'Flow & Timestamp', accent: true },
        branches: [
          { label: 'Node.js · JavaScript', sub: 'Heroku REST API' },
          { label: 'MySQL DB', sub: 'Flow History' },
        ],
        output: { label: 'Flutter Web · Vercel', sub: 'Historical Data View' },
      },
    },
  },
];
