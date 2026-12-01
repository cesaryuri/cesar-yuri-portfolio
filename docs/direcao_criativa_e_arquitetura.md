# Direção Criativa & Arquitetura do Portfólio — Cesar Yuri
**Fases 3 e 4: Identidade Visual (Retro-Hardware Modular) + Mapa do Site + Estratégia das 3 Vertentes**

---

## 1. Resolvendo o Dilema: Mercado vs. Paixão (A Arquitetura dos 3 Módulos)

O seu dilema (*"o que o mercado tem disponível que eu sei vs. o que eu realmente amo — hardware/baixo nível"*) **não é uma fraqueza; é o seu maior diferencial competitivo**, desde que organizado com hierarquia clara.

A solução estrutural é tratar o seu portfólio como um **Chassi Modular** (inspirado nos consoles clássicos onde encaixar um módulo expande o sistema) composto por **3 Vertentes / Módulos acoplados**:

| Módulo | Nome no Portfólio | Papel Estratégico | Projetos Principais |
| :--- | :--- | :--- | :--- |
| **`MOD-01`** | **IA Aplicada & Agentes** | **Porta de entrada de mercado** (alta demanda + experiência real no NEES e arquitetura híbrida) | 1. **Agente Híbrido RAG + Text-to-SQL com Tool Calling** (Empório da Música / Artefact)<br>2. Assistente WhatsApp Multi-usuário com RAG (NEES)<br>3. Agente Corporativo Text-to-SQL para Relatórios (NEES) |
| **`MOD-02`** | **Engenharia Backend & APIs** | **Base de software em produção** (Node.js, TypeScript, Python, SQL, testes) | 1. LGPD-checklist-api (Fastify, Prisma, Docker, Vitest)<br>2. PGMI — Backend IoT Industrial (Node, MQTT, Postgres)<br>3. Backend Cloud Assíncrono Mobile/IoT (Node, AWS) |
| **`MOD-03`** | **Baixo Nível, Embarcados & IoT** | **Raiz técnica & superpoder** (o que separa você de devs genéricos e abre portas em P&D/Hardware) | 1. Sistema de Comunicação Óptica Li-Fi + Artigo 5p (REC'n'Play)<br>2. Robôs Autônomos Sumô 3kg — 9º lugar RCX 2024 (Autobots)<br>3. Monitoramento Hidráulico Calha Parshall IoT (ESP32 + ToF) |
| **`LAB`** | **Bancada & Experimentos** | **Personalidade & curiosidade real** (sem inflar como produto finalizado) | Debugger Físico MicroPython (conceito), Áudio DIY (amp 15" + curva 2,2k), Setup MIDI Portátil (SMK-37 + DX7) |

> [!TIP]
> **Por que isso funciona para qualquer recrutador?**
> - Quem procura **Backend / AI Engineer** já vê de cara `MOD-01` e `MOD-02` com sistemas reais, banco de dados, Docker e testes — e olha o `MOD-03` como prova de que você entende computação de verdade por baixo dos panos.
> - Quem procura **IoT / Embarcados / P&D** (como ITEMM, IBM, Microsoft) vê no `MOD-03` hardware físico real, artigo científico, osciloscópio e competição nacional.

---

## 2. Direção Criativa — "Retro-Hardware Modular" (Linha 1)

### 2.1. Conceito & Referências Estéticas
- **Conceito:** *Tactile Engineering / Retro-Hardware Modular.* A sensação de um **equipamento clássico bem construído** (SNES / Super Famicom + Teenage Engineering OP-1 + datasheet técnico moderno).
- **O que EVITAR:** Dark mode genérico com glow neon roxo/azul, gradientes de IA "futurista", clichês de LinkedIn ("apaixonado por transformar ideias em código"), excesso de efeitos que atrapalham a leitura.
- **O que ABRAÇAR:**
  - Grid estruturado e visível (linhas finas de `1px`, aparência de placa/blueprint/chassis).
  - Cards com cara de **módulos/cartuchos físicos** (cantos levemente arredondados `4px–8px`, borda nítida, etiqueta técnica tipo `MOD-01 // AI`, indicador de status tipo LED: `● PRODUÇÃO`, `● PESQUISA`, `● HARDWARE`, `● CONCEITO`).
  - Microdetalhes em **pixel art / ícones 1-bit ou 16-bit sutis** (ex.: ícones pequenos de chip, cartucho, terminal, sinal óptico — charme retrô sem virar fantasia).
  - Interação tátil: botões com sombra sólida deslocada (`2px 2px 0px`), efeito de "clique mecânico" ao pressionar.

### 2.2. Paleta de Cores (Proposta para o Figma)
Sugestão **Light Mode "Warm Hardware" (estilo SNES / Teenage Engineering)** — se destaca imediatamente entre 95% dos portfólios dark mode de devs — com opção de alternar para **Dark Mode "CRT / Oscilloscope"**:

| Token | Hex (Light — Principal) | Uso |
| :--- | :--- | :--- |
| `--bg-chassis` | `#F4F3EE` | Fundo principal (off-white quente de plástico retrô / papel técnico) |
| `--bg-module` | `#FFFFFF` | Superfície dos cards / módulos encaixados |
| `--bg-recessed` | `#E8E6DF` | Áreas rebaixadas (slots de filtro, blocos de código, tags) |
| `--border-hard` | `#1C1C1A` | Bordas principais de alto contraste e sombras sólidas (`2px 2px 0`) |
| `--border-grid` | `#D4D1C7` | Linhas sutis de grid e divisores internos |
| `--text-primary` | `#181816` | Títulos e texto principal |
| `--text-secondary` | `#57554E` | Descrições, metadados, subtítulos |
| `--accent-mod1` | `#E05A2B` | **Laranja Teenage Engineering / Famicom** — CTA principal & `MOD-01 (IA)` |
| `--accent-mod2` | `#2B5CE0` | **Azul SNES / Blueprint** — `MOD-02 (Backend)` & links técnicos |
| `--accent-mod3` | `#1E8E5A` | **Verde PCB / Zelda Rupee / Osciloscópio** — `MOD-03 (Embarcados/IoT)` & status `ONLINE` |
| `--accent-warn` | `#D9A404` | **Amarelo Triforce / LED âmbar** — destaques pontuais e tags `LAB` |

*(Caso prefira começar direto em **Dark Mode** estilo bancada/osciloscópio — `#111210` + `#1A1C19` + os mesmos 3 acentos Laranja/Azul/Verde — basta me avisar que inverto os tokens!)*

### 2.3. Tipografia
- **Display / Títulos:** `Space Grotesk` (ou `IBM Plex Sans`) — geométrica, técnica, limpa, cara de engenharia moderna.
- **Corpo de Texto:** `Inter` ou `IBM Plex Sans` — leitura confortável e zero ruído.
- **Labels, Tags, Códigos de Módulo e Métricas:** `JetBrains Mono` (ou `IBM Plex Mono`) — reforça a estética de firmware, datasheet e console técnico.
- **Micro-acento retrô (opcional, uso muito pontual):** `Silkscreen` ou `Press Start 2P` apenas em um mini badge/easter-egg (nunca em parágrafos ou títulos longos).

---

## 3. Arquitetura de Informação (Mapa de Seções da Página)

Estrutura pensada para **1 página principal (Landing modular)** + **Modal/Drawer ou página de detalhe de Case** (para não poluir a tela principal e manter profundidade técnica para quem quiser clicar).

### Seção 0 — Top Bar ("System Header")
- Esquerda: `CESAR_YURI // SYS.v1` + LED verde pulsante (`● DISPONÍVEL PARA ESTÁGIO / JR`).
- Centro: Navegação limpa em monospace (`[01. MÓDULOS]`, `[02. TRAJETÓRIA]`, `[03. BANCADA]`, `[04. CONTATO]`).
- Direita: Botão compacto `CV.PDF` + links diretos `GitHub` / `LinkedIn`.

### Seção 1 — Hero ("Mainboard / Especificação do Sistema")
- **Layout:** Grid 2 colunas (60% texto/ação | 40% card visual "System Specs / Console Modular").
- **Tag superior:** `ENGENHARIA DA COMPUTAÇÃO · UFRPE · PESQUISADOR ADJUNTO AO NEES`
- **Headline (H1):**
  > **Do baixo nível à IA aplicada.**
  > Construo sistemas modulares que conectam backend, LLMs e hardware real.
- **Subheadline:**
  > Estudante de Engenharia da Computação (UFRPE) e pesquisador de IA adjunto ao NEES. Trabalho com **IA Generativa (RAG/LangGraph)** e **Backend (Node.js/Python)** — apoiado por uma base sólida em **Sistemas Embarcados, IoT e Robótica**.
- **CTAs:** `[ Ver Módulos & Projetos ↓ ]` (primário laranja) · `[ Falar Comigo / LinkedIn ]` (secundário com borda sólida).
- **Coluna Direita (Visual "System Card"):** Um painel estilizado como console modular SNES/Teenage Engineering mostrando os **3 Slots Encaixados** (`MOD-01 AI` · `MOD-02 BACKEND` · `MOD-03 EMBEDDED`), com etiquetas reais de engenharia (`NEES CNPq · 9º RCX 2024 · SO/Arq/Embarcados · REC'n'Play 2026`).

### Seção 2 — Módulos & Projetos ("Cartridge Bay" — O Coração do Site)
- **Barra de Controle (Filtro Modular):**
  `[ TODOS ]` · `[ 01. IA & AGENTES ]` · `[ 02. BACKEND ]` · `[ 03. EMBARCADOS & IoT ]`
- **Grid de Cards (2 ou 3 colunas):**
  Cada card parece um módulo/cartucho com:
  - Header técnico: `MOD-01` + badge de maturidade (`PRODUÇÃO / NEES`, `ARTIGO + HARDWARE`, `COMPETIÇÃO`, `API TESTADA`).
  - Título do projeto + 1 frase objetiva do problema resolvido.
  - Destaque técnico real (ex.: *"Separação de escopo via estado de conversa"*, *"Correção de saturação óptica no fotodiodo"*, *"9º lugar nacional na RCX 2024"*).
  - Stack em pílulas monospace (`Python`, `LangGraph`, `PostgreSQL`).
  - Ações: `[ Ver Arquitetura → ]` + `[ GitHub ]`.
- **Detalhe do Case (ao clicar):** Problema real → Decisões de engenharia (o "porquê", não só a stack) → Arquitetura/Diagrama → Resultados e aprendizados honestos.

### Seção 3 — Como Eu Trabalho & Base Técnica ("Architecture & Stack")
- **Bloco Esquerdo (3 Princípios de Engenharia):**
  1. **Sem caixas-pretas:** Da leitura de sinal no osciloscópio ao SQL no banco — entendo o que acontece por baixo.
  2. **Simplicidade funcional:** Código limpo e direto, sem *over-engineering* nem métricas infladas.
  3. **Pensamento modular:** Sistemas divididos em peças claras, testáveis e fáceis de evoluir.
- **Bloco Direito (Stack organizada nos 3 Módulos):**
  - `MOD-01 IA:` Python, LangChain, LangGraph, RAG, FAISS, Gemini/OpenAI APIs, Ollama, DeepEval.
  - `MOD-02 BACKEND:` Node.js, TypeScript, Fastify, Flask, Prisma, PostgreSQL, MySQL, Docker, Vitest, n8n.
  - `MOD-03 EMBARCADOS & IoT:` C/C++, ESP32, Arduino, MicroPython, MQTT, EasyEDA (PCB), Eletrônica Analógica/Digital.

### Seção 4 — Trajetória & Marcos ("System Log / Timeline")
Timeline limpa em formato de log técnico (sem textão):
- **Pesquisador de Graduação (CNPq) — adjunto ao NEES:** Desenvolvimento de assistente RAG no WhatsApp (Meta API) e agente Text-to-SQL para gestão.
- **Líder de Desenvolvimento — Autobots UFRPE (até 05/2026):** Robôs autônomos de sumô e seguidores de linha; **9º lugar nacional (Sumô 3kg) na RCX 2024**.
- **Publicação & Eventos (2025–2026):** Artigo científico de 5 páginas sobre comunicação óptica Li-Fi; submissão *"LiFi Experience"* (REC'n'Play 2026).
- **Formação:** Engenharia da Computação (UFRPE, prev. 2027/2028) · Técnico em Desenvolvimento de Sistemas · Oracle Next Education (Java/Spring).

### Seção 5 — Bancada & Lado Humano ("Lab & Off-Duty")
Uma faixa mais leve e compacta que humaniza sem perder o rigor:
- **Na Bancada (Lab):** Debugger físico em MicroPython (conceito), amplificador de baixo DIY com ajuste de curva de potenciômetro (2,2k), automação residencial.
- **Fora do Código:** Música e síntese sonora, eletrônica maker na bancada e a engenharia modular dos consoles clássicos — SNES, *Zelda* e *Chrono Trigger*.

### Seção 6 — Contato ("I/O Ports / Footer")
- Direto ao ponto: *"Buscando oportunidade de Estágio ou Desenvolvedor Júnior em IA Aplicada, Backend ou IoT/Embarcados."*
- Botões grandes e clicáveis (estilo portas de conexão): `Email`, `LinkedIn`, `GitHub (@cesaryuri)`, `Baixar CV`.

---

## 4. Próximo Passo (Fase 5 — Geração no Figma via MCP)

Assim que você aprovar (ou ajustar) este blueprint:
1. Eu gero o **Prompt Mestre otimizado para o Figma MCP** (com frames desktop + mobile, auto-layout, tokens exatos de cor/tipografia, componentes de card modular e toda a copy real já preenchida) pronto para você colar no Claude com o Figma MCP.
2. Depois que o Figma gerar a primeira versão, a gente revisa juntos e parte para o código.
