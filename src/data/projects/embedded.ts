import { ProjectCartridge } from '../../types/portfolio';

export const EMBEDDED_PROJECTS: ProjectCartridge[] = [
  {
    id: 'lifi-optical',
    code: 'CY-03',
    module: 'mod-03',
    wide: true,
    shellColor: 'green',
    title: {
      pt: 'Comunicação Óptica Li-Fi ("LiFi Experience")',
      en: 'Li-Fi Optical Communication ("LiFi Experience")',
    },
    badge: { pt: 'ARTIGO 5P · HARDWARE', en: '5P PAPER · HARDWARE' },
    shortDesc: {
      pt: "Link de transmissão de dados via laser 650nm documentado em artigo científico de 5 páginas e submetido ao REC'n'Play 2026.",
      en: "Visible-light laser (650nm) data transmission link documented in a 5-page scientific paper and submitted to REC'n'Play 2026.",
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
      pt: "Artigo científico de 5 páginas revisado e finalizado, aumento expressivo na taxa de sinal após ajuste óptico e demonstração interativa estruturada para o REC'n'Play 2026.",
      en: "Completed 5-page technical paper, major signal throughput gain after optical conditioning, and interactive demo prepared for REC'n'Play 2026.",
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
];
