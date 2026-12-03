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
      pt: 'Li-Fi',
      en: 'Li-Fi',
    },
    badge: { pt: 'CHAT ÓPTICO · ARTIGO PUBLICADO', en: 'OPTICAL CHAT · PUBLISHED PAPER' },
    shortDesc: {
      pt: 'Chat em Flutter para enviar texto, emojis e imagens codificadas em Base64 por um enlace óptico entre dois ESP32.',
      en: 'Flutter chat for sending text, emojis, and Base64-encoded images over an optical link between two ESP32 boards.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O app Flutter conecta por Wi-Fi e socket ao ESP32 transmissor ou receptor. O ESP32 TX envia os dados por um laser de 650 nm; o ESP32 RX recebe o sinal pelo fotodiodo BPW34 e pelo amplificador MCP6002. Nos testes, foi observada saturação no BPW34.',
      en: 'The Flutter app connects over Wi-Fi and a socket to the transmitter or receiver ESP32. The TX board sends data through a 650 nm laser; the RX board receives it through a BPW34 photodiode and MCP6002 amplifier. Testing revealed saturation in the BPW34.',
    },
    context: {
      pt: 'Projeto desenvolvido na disciplina de Princípios da Comunicação, integrando um chat em Flutter, sockets Wi-Fi e transmissão óptica entre ESP32.',
      en: 'Project developed for the Principles of Communication course, integrating a Flutter chat, Wi-Fi sockets, and optical transmission between ESP32 boards.',
    },
    results: {
      pt: 'O enlace atingiu taxa bruta medida de aproximadamente 20 kb/s, cerca de 50 μs por bit. Os resultados foram publicados em artigo.',
      en: 'The link reached a measured raw rate of about 20 kb/s, around 50 μs per bit. The results were published in a paper.',
    },
    stack: ['Flutter', 'Wi-Fi', 'Sockets', 'Base64', 'ESP32', 'Laser 650 nm', 'BPW34', 'MCP6002 TIA', 'OOK', 'Manchester', 'CRC-8', 'EasyEDA'],
    diagram: {
      pt: {
        input: { label: 'App Flutter', sub: 'Chat · Wi-Fi · Socket · Base64' },
        core: { label: 'ESP32 TX', sub: 'OOK + Manchester + CRC-8', accent: true },
        branches: [
          { label: 'Laser 650 nm', sub: 'Transmissão óptica' },
          { label: 'ESP32 RX · BPW34', sub: 'MCP6002 · Recepção óptica' },
        ],
        output: { label: 'Chat Flutter', sub: 'Texto · Emojis · Imagens' },
      },
      en: {
        input: { label: 'Flutter App', sub: 'Chat · Wi-Fi · Socket · Base64' },
        core: { label: 'ESP32 TX', sub: 'OOK + Manchester + CRC-8', accent: true },
        branches: [
          { label: '650 nm Laser', sub: 'Optical transmission' },
          { label: 'ESP32 RX · BPW34', sub: 'MCP6002 · Optical reception' },
        ],
        output: { label: 'Flutter Chat', sub: 'Text · Emojis · Images' },
      },
    },
  },
  {
    id: 'autobots-sumo',
    code: 'CY-07',
    module: 'mod-03',
    title: {
      pt: 'Robôs autônomos de sumô da Autobots',
      en: 'Autonomous Sumo Robots at Autobots',
    },
    badge: { pt: '9º LUGAR · RCX 2024', en: '9TH PLACE · RCX 2024' },
    shortDesc: {
      pt: 'Liderança de desenvolvimento em robôs de Sumô 3 kg e Mini Sumô 500 g, com hardware e firmware próprios.',
      en: 'Development lead for 3 kg Sumo and 500 g Mini Sumo robots with custom hardware and firmware.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Nas diferentes versões, usei C com Atmel AVR e C++ com o framework Arduino no ESP32. O firmware C++ combina memória direcional e busca contínua; o robô usa chassi Isogrid impresso em 3D e pneus de silicone Shore 15A.',
      en: 'Across different versions, I used C with Atmel AVR and C++ with the Arduino framework on ESP32. The C++ firmware combines directional memory with continuous search; the robot uses a 3D-printed Isogrid chassis and Shore 15A silicone tires.',
    },
    context: {
      pt: 'Coordenação técnica de mecânica, eletrônica, PCBs no EasyEDA e estratégia de controle autônomo na equipe Autobots UFRPE.',
      en: 'Technical coordination of mechanics, electronics, EasyEDA PCBs, and autonomous control strategy for the Autobots UFRPE team.',
    },
    results: {
      pt: '9º lugar nacional no Sumô Autônomo de 3 kg na RoboCore Experience (RCX 2024), em São Paulo.',
      en: '9th place nationally in 3 kg Autonomous Sumo at RoboCore Experience (RCX 2024) in São Paulo.',
    },
    stack: ['C', 'Atmel AVR', 'C++', 'Arduino', 'ESP32', 'ATmega328P', 'EasyEDA', 'Impressão 3D', 'Silicone Shore 15A'],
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
      pt: 'Sistema de medição de nível e vazão com sensor, ESP32 e comunicação LoRa entre dois módulos, além de API Node.js e interface Flutter Web.',
      en: 'Level and flow monitoring system with a sensor, ESP32, a LoRa link between two modules, a Node.js API, and a Flutter Web interface.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Dois módulos LoRa fazem a comunicação sem fio do sistema. O ESP32 calcula as leituras do VL53L0X com referência temporal do RTC DS3231 e envia os dados à API REST em JavaScript/Node.js, hospedada no Heroku; o MySQL mantém o histórico.',
      en: 'Two LoRa modules provide the system’s wireless link. The ESP32 processes VL53L0X readings with timestamps from the DS3231 RTC and sends the data to a JavaScript/Node.js REST API on Heroku; MySQL stores the history.',
    },
    context: {
      pt: 'Medição contínua e sem contato do nível e da vazão, com registro temporal para acompanhar o comportamento hidráulico.',
      en: 'Continuous, non-contact level and flow measurement with timestamps for tracking hydraulic behavior.',
    },
    results: {
      pt: 'O fluxo integra aquisição física, cálculo embarcado, envio à API e persistência em MySQL. A interface Flutter Web, publicada no Vercel, consulta o histórico servido pelo backend no Heroku.',
      en: 'The system connects physical sensing, embedded calculations, API ingestion, and MySQL persistence. A Flutter Web interface on Vercel queries historical data served by the Heroku backend.',
    },
    stack: ['ESP32', 'LoRa', 'VL53L0X ToF', 'RTC DS3231', 'API REST', 'JavaScript', 'Node.js', 'Heroku', 'MySQL', 'Flutter', 'Vercel'],
    diagram: {
      pt: {
        input: { label: 'VL53L0X Laser ToF', sub: 'Medição Sem Contato' },
        core: { label: 'ESP32 + RTC DS3231', sub: 'LoRa · 2 módulos · Timestamp', accent: true },
        branches: [
          { label: 'Node.js · JavaScript', sub: 'API no Heroku' },
          { label: 'Banco MySQL', sub: 'Histórico de Vazão' },
        ],
        output: { label: 'Flutter Web · Vercel', sub: 'Consulta do Histórico' },
      },
      en: {
        input: { label: 'VL53L0X Laser ToF', sub: 'Non-Contact Level' },
        core: { label: 'ESP32 + DS3231 RTC', sub: 'LoRa · 2 modules · Timestamp', accent: true },
        branches: [
          { label: 'Node.js · JavaScript', sub: 'Heroku REST API' },
          { label: 'MySQL DB', sub: 'Flow History' },
        ],
        output: { label: 'Flutter Web · Vercel', sub: 'Historical Data View' },
      },
    },
  },
];
