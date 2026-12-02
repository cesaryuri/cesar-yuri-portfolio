import { ProjectCartridge } from '../../types/portfolio';

export const EMBEDDED_PROJECTS: ProjectCartridge[] = [
  {
    id: 'smart-public-lighting',
    code: 'CY-10',
    module: 'mod-03',
    title: { pt: 'Iluminação pública inteligente', en: 'Smart Public Lighting' },
    badge: { pt: 'PESQUISA CNPq · IoT', en: 'CNPq RESEARCH · IoT' },
    shortDesc: {
      pt: 'Sistema conectado para monitorar iluminação pública com sensores de luminosidade e presença, MQTT e painel em tempo real.',
      en: 'Connected public-lighting system using ambient-light and presence sensors, MQTT, and a real-time dashboard.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'A telemetria via MQTT separa a leitura dos sensores da visualização; uma API REST alimenta o painel web com o estado dos pontos de iluminação.',
      en: 'MQTT telemetry separates sensor acquisition from visualization; a REST API supplies the web dashboard with each lighting point’s state.',
    },
    context: {
      pt: 'Projeto de pesquisa CNPq/UFRPE aplicado a cidades inteligentes, com foco em observar luminosidade e presença para acompanhar o funcionamento da iluminação.',
      en: 'CNPq/UFRPE smart-city research focused on sensing ambient light and presence to monitor public-lighting operation.',
    },
    results: {
      pt: 'Integração de sensores, ESP32, mensageria MQTT, backend REST e painel web de acompanhamento em tempo real.',
      en: 'Integration of sensors, ESP32, MQTT messaging, a REST backend, and a real-time monitoring dashboard.',
    },
    stack: ['ESP32', 'Sensores de luminosidade', 'Sensores de presença', 'MQTT', 'API REST', 'Painel web'],
    diagram: {
      pt: {
        input: { label: 'Luminosidade + Presença', sub: 'Sensores do ambiente' },
        core: { label: 'ESP32', sub: 'Leitura e telemetria MQTT', accent: true },
        branches: [
          { label: 'Broker MQTT', sub: 'Mensagens IoT' },
          { label: 'Backend REST', sub: 'Estado dos pontos' },
        ],
        output: { label: 'Painel Web', sub: 'Acompanhamento em tempo real' },
      },
      en: {
        input: { label: 'Ambient Light + Presence', sub: 'Environmental sensors' },
        core: { label: 'ESP32', sub: 'Sensing and MQTT telemetry', accent: true },
        branches: [
          { label: 'MQTT Broker', sub: 'IoT messages' },
          { label: 'REST Backend', sub: 'Lighting-point status' },
        ],
        output: { label: 'Web Dashboard', sub: 'Real-time monitoring' },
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
      pt: 'Sistema embarcado para medir nível e vazão em uma calha Parshall, registrar horários e acompanhar os dados remotamente.',
      en: 'Embedded system for measuring level and flow in a Parshall flume, recording timestamps, and viewing data remotely.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O ESP32 combina o sensor ToF VL53L0X ao relógio RTC DS3231 e envia os dados a um backend Node.js com MySQL.',
      en: 'An ESP32 combines the VL53L0X ToF sensor with a DS3231 RTC and sends data to a Node.js and MySQL backend.',
    },
    context: {
      pt: 'Medição contínua e sem contato do nível e da vazão, com registro temporal para acompanhar o comportamento hidráulico.',
      en: 'Continuous, non-contact level and flow measurement with timestamps for tracking hydraulic behavior.',
    },
    results: {
      pt: 'Telemetria integrada do sensor ao aplicativo cliente para monitoramento remoto.',
      en: 'Telemetry integrated from the sensor to the client app for remote monitoring.',
    },
    stack: ['ESP32', 'VL53L0X ToF', 'RTC DS3231', 'Node.js', 'MySQL', 'Flutter'],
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
];
