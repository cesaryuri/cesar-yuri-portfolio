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
    shellColor: 'green',
    title: {
      pt: 'Li-Fi · Comunicação Óptica (LiChat)',
      en: 'Li-Fi · Optical Communication (LiChat)',
    },
    badge: { pt: 'CHAT ÓPTICO · ARTIGO PUBLICADO', en: 'OPTICAL CHAT · PUBLISHED PAPER' },
    shortDesc: {
      pt: 'Sistema Li-Fi offline com PCBs próprias, dois ESP32, laser de 650 nm e app Flutter (LiChat) para envio de texto, emojis e imagens por luz visível.',
      en: 'Offline Li-Fi system with custom PCBs, two ESP32 boards, a 650 nm laser, and a Flutter app (LiChat) for sending text, emojis, and images over visible light.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Separamos o sistema em três camadas (física OOK, enlace com fragmentação e CRC-8, e aplicação no app LiChat) e reprojetamos o estágio analógico do receptor para rejeitar luz ambiente antes da leitura digital no ESP32.',
      en: 'We split the system into three layers (OOK physical, link layer with fragmentation and CRC-8, and the LiChat app) and redesigned the receiver analog front-end to reject ambient light before digital capture on the ESP32.',
    },
    context: {
      pt: 'Projeto desenvolvido em equipe na disciplina de Princípios da Comunicação (UFRPE), integrando eletrônica analógica e digital, fabricação de PCBs, firmware embarcado e aplicativo móvel para validar transmissão de dados sem radiofrequência.',
      en: 'Team project built for the Principles of Communication course (UFRPE), combining analog and digital electronics, custom PCB design, embedded firmware, and a mobile app to validate RF-free data transmission.',
    },
    problem: {
      pt: 'A luz ambiente (lâmpadas e claridade indireta) saturava o amplificador inicial do receptor e degradava os pulsos do laser, limitando a taxa de transmissão e elevando erros de leitura em ambiente interno.',
      en: 'Ambient lighting (indoor lamps and indirect daylight) saturated the initial receiver amplifier and distorted the laser pulses, limiting throughput and increasing bit errors indoors.',
    },
    architectureNotes: {
      pt: [
        'Aplicação (LiChat em Flutter): conecta por rede Wi-Fi local diretamente aos módulos ESP32, funcionando totalmente offline para envio de texto, emojis e imagens compactadas.',
        'Transmissor óptico (PCB própria): o ESP32 recebe os dados via socket local, monta os quadros e aciona um laser vermelho de 650 nm em modulação OOK através de chaveamento rápido com MOSFET BS170.',
        'Receptor óptico (PCB própria): o fotodiodo BPW34 capta as variações luminosas com barreira física e filtro óptico vermelho, passando por amplificador de transimpedância (MCP6002), filtro passa-alta e Schmitt Trigger (74HC14) até o ESP32.',
        'Protocolo de enlace próprio: inclui sincronização, fragmentação de mensagens, ordenação de pacotes e checagem de integridade por CRC-8 antes da remontagem.',
      ],
      en: [
        'Application (LiChat in Flutter): connects over local Wi-Fi directly to the ESP32 nodes, operating fully offline for text, emojis, and compressed images.',
        'Optical transmitter (custom PCB): the ESP32 receives data over a local socket, builds frames, and drives a 650 nm red laser using OOK modulation via fast BS170 MOSFET switching.',
        'Optical receiver (custom PCB): a BPW34 photodiode with physical baffling and a red optical filter feeds a transimpedance amplifier (MCP6002), high-pass filter, and Schmitt Trigger (74HC14) into the ESP32.',
        'Custom link protocol: handles synchronization, message fragmentation, packet ordering, and CRC-8 integrity verification before reassembly.',
      ],
    },
    engineeringHighlights: {
      pt: [
        'Reprojeto do front-end analógico: substituir o amplificador operacional inicial (TL082) pelo MCP6002 e combinar filtro passa-alta, Schmitt Trigger 74HC14 e filtragem óptica reduziu a saturação por luz ambiente e dobrou a taxa teórica do enlace.',
        'Diagnóstico e calibração em tempo real no app: o LiChat inclui modo de alinhamento do feixe, medidor de sinal, contador de erros de CRC e ajuste dinâmico de tempo de bit, intervalo entre pacotes e payload direto no hardware.',
        'Transmissão robusta até com reflexão indireta: nos ensaios em bancada, o enlace manteve comunicação funcional tanto em linha de visada direta quanto refletido em superfície metálica.',
      ],
      en: [
        'Analog front-end redesign: replacing the initial op-amp (TL082) with an MCP6002 alongside high-pass filtering, a 74HC14 Schmitt Trigger, and optical filtering curbed ambient-light saturation and doubled theoretical throughput.',
        'Live diagnostics and hardware tuning in the app: LiChat includes a beam alignment mode, live signal indicator, CRC error counter, and runtime tuning of bit duration, inter-packet spacing, and payload size.',
        'Resilient link under indirect reflection: bench tests confirmed working communication both in direct line-of-sight and bounced off metallic reflective surfaces.',
      ],
    },
    results: {
      pt: 'Com as otimizações no receptor, o tempo de bit caiu de 100 μs (~10 kb/s) para 50 μs (~20 kb/s teóricos), dobrando a velocidade e aumentando a estabilidade do chat óptico. Os resultados foram publicados em artigo.',
      en: 'Receiver optimizations reduced bit duration from 100 μs (~10 kb/s) to 50 μs (~20 kb/s theoretical), doubling link speed and improving optical chat stability. The results were published in a paper.',
    },
    resultEvidences: {
      pt: [
        'Evolução medida em bancada: redução do tempo de bit de 100 μs para 50 μs (+100% na taxa teórica) após a migração de TL082 para MCP6002 + filtro passa-alta + 74HC14.',
        'Hardware completo integrado em duas placas de circuito impresso dedicadas (TX e RX) com suportes mecânicos para alinhamento do laser e do fotodiodo.',
        'Envio ponta a ponta de texto, emojis e imagens compactadas totalmente offline pelo app LiChat, com verificação de integridade por CRC-8.',
      ],
      en: [
        'Measured bench improvement: bit duration cut from 100 μs to 50 μs (+100% theoretical rate) after migrating from TL082 to MCP6002 + high-pass filter + 74HC14.',
        'Complete hardware integrated onto two custom PCBs (TX and RX) with mechanical mounts for aligning the laser and photodiode.',
        'End-to-end offline transmission of text, emojis, and compressed images via the LiChat app with CRC-8 integrity verification.',
      ],
    },
    learnings: {
      pt: [
        'Em enlaces ópticos de baixo custo, o gargalo raramente é o microcontrolador: o condicionamento analógico e a rejeição de luz ambiente definem o limite prático de velocidade e estabilidade.',
        'Ferramentas de diagnóstico integradas ao app (alinhamento, leitura de sinal e ajuste de parâmetros sem regravar firmware) aceleram muito a depuração de hardware em bancada.',
        'Próximos passos naturais mapeados nos testes incluem modulação com relógio embutido (como Manchester), envio binário direto no lugar de Base64 e canais independentes para operação Full-Duplex.',
      ],
      en: [
        'In low-cost optical links, the microcontroller is rarely the bottleneck: analog signal conditioning and ambient-light rejection set the practical ceiling for speed and reliability.',
        'Built-in diagnostic tools in the app (alignment aid, live signal readout, and runtime tuning without reflashing firmware) dramatically speed up hardware bench debugging.',
        'Natural next steps identified in testing include self-clocking modulation (such as Manchester), direct binary framing instead of Base64, and independent channels for full-duplex operation.',
      ],
    },
    stack: ['Flutter', 'Wi-Fi Local', 'Sockets TCP', 'ESP32', 'Laser 650 nm', 'BS170', 'BPW34', 'MCP6002 TIA', '74HC14', 'OOK', 'CRC-8', 'EasyEDA'],
    media: {
      src: '/projects/lifi/hardware-rx-final.png',
      alt: {
        pt: 'Placa receptora Li-Fi finalizada com ESP32, estágio analógico e suporte do fotodiodo BPW34',
        en: 'Finished Li-Fi receiver PCB with ESP32, analog front-end, and BPW34 photodiode mount',
      },
      caption: {
        pt: 'Módulo receptor (RX) finalizado em PCB própria: fotodiodo BPW34 com barreira óptica, TIA MCP6002, filtro passa-alta, 74HC14 e ESP32.',
        en: 'Finished receiver (RX) module on a custom PCB: baffled BPW34 photodiode, MCP6002 TIA, high-pass filter, 74HC14, and ESP32.',
      },
    },
    gallery: [
      {
        src: '/projects/lifi/hardware-tx-final.png',
        alt: {
          pt: 'Placa transmissora Li-Fi finalizada com ESP32, MOSFET BS170 e laser de 650 nm',
          en: 'Finished Li-Fi transmitter PCB with ESP32, BS170 MOSFET, and 650 nm laser',
        },
        caption: {
          pt: 'Módulo transmissor (TX) finalizado em PCB própria com ESP32, alimentação step-down, MOSFET BS170 e suporte do laser de 650 nm.',
          en: 'Finished transmitter (TX) module on a custom PCB with ESP32, step-down power stage, BS170 MOSFET, and 650 nm laser mount.',
        },
      },
      {
        src: '/projects/lifi/pcb-tx-3d.jpg',
        alt: {
          pt: 'Simulação 3D da PCB do transmissor Li-Fi',
          en: '3D PCB render of the Li-Fi transmitter board',
        },
        caption: {
          pt: 'Simulação 3D da placa transmissora (TX) projetada como shield dedicado para ESP32 WROOM.',
          en: '3D render of the transmitter (TX) board designed as a dedicated ESP32 WROOM shield.',
        },
      },
      {
        src: '/projects/lifi/pcb-rx-3d.jpg',
        alt: {
          pt: 'Simulação 3D da PCB do receptor Li-Fi',
          en: '3D PCB render of the Li-Fi receiver board',
        },
        caption: {
          pt: 'Simulação 3D da placa receptora (RX) integrando amplificação analógica, filtragem e Schmitt Trigger.',
          en: '3D render of the receiver (RX) board integrating analog amplification, filtering, and Schmitt Trigger.',
        },
      },
      {
        src: '/projects/lifi/app-chat.png',
        alt: {
          pt: 'Tela principal de chat do aplicativo LiChat em Flutter',
          en: 'Main chat screen of the LiChat Flutter app',
        },
        caption: {
          pt: 'Tela principal do app LiChat em Flutter (modo TX), preparada para envio offline de mensagens de texto, emojis e arquivos pelo enlace óptico.',
          en: 'Main screen of the LiChat Flutter app (TX mode), ready for offline text, emoji, and file transmission over the optical link.',
        },
      },
      {
        src: '/projects/lifi/app-diagnostic.png',
        alt: {
          pt: 'Tela de diagnóstico Li-Fi do aplicativo LiChat em Flutter',
          en: 'Li-Fi diagnostics screen in the LiChat Flutter app',
        },
        caption: {
          pt: 'Tela de Diagnóstico do app LiChat: medidor de sinal em tempo real, contador de erros de CRC, modo de alinhamento e console do gateway.',
          en: 'LiChat diagnostics screen: live signal meter, CRC error counter, beam alignment mode, and gateway console.',
        },
      },
      {
        src: '/projects/lifi/app-config.png',
        alt: {
          pt: 'Tela de configurações de hardware do aplicativo LiChat em Flutter',
          en: 'Hardware configuration screen in the LiChat Flutter app',
        },
        caption: {
          pt: 'Configurações de hardware em tempo real no LiChat: ajuste de duração do bit óptico, intervalo entre pacotes e tamanho do payload.',
          en: 'Runtime hardware tuning in LiChat: optical bit duration, inter-packet spacing, and payload size controls.',
        },
      },
    ],
    diagram: {
      pt: {
        input: { label: 'App LiChat (Flutter)', sub: 'Wi-Fi Local · Socket TCP' },
        core: { label: 'ESP32 TX', sub: 'OOK · Fragmentação · CRC-8', accent: true },
        branches: [
          { label: 'BS170 + Laser 650 nm', sub: 'Transmissão óptica' },
          { label: 'BPW34 · MCP6002 · 74HC14', sub: 'Condicionamento + ESP32 RX' },
        ],
        output: { label: 'App LiChat (RX)', sub: 'Texto · Emojis · Imagens' },
      },
      en: {
        input: { label: 'LiChat App (Flutter)', sub: 'Local Wi-Fi · TCP Socket' },
        core: { label: 'ESP32 TX', sub: 'OOK · Framing · CRC-8', accent: true },
        branches: [
          { label: 'BS170 + 650 nm Laser', sub: 'Optical transmission' },
          { label: 'BPW34 · MCP6002 · 74HC14', sub: 'Conditioning + ESP32 RX' },
        ],
        output: { label: 'LiChat App (RX)', sub: 'Text · Emojis · Images' },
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
