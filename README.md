# Cesar Yuri — Retro-Hardware Modular Portfolio

Portfólio pessoal e técnico desenvolvido em **React, TypeScript e Vite**, construído sob a metáfora de **hardware modular retrô** (inspirado em *Game Boy*, *Super Nintendo* e *Teenage Engineering*), estruturando meus projetos em três vertentes principais: **IA Aplicada & Agentes (`MOD-01`)**, **Backend & APIs (`MOD-02`)** e **Sistemas Embarcados & IoT (`MOD-03`)**.

---

## Principais Funcionalidades

- **Console Game Boy 3D Interativo:** carcaça em CSS 3D com cartucho físico plugado no topo que acompanha o movimento do console, animação de `eject → boot → insert`, D-Pad clicável (com suporte às setas do teclado), botões `A / B`, `SELECT` (cicla módulos), `START` (vai para a bandeja) e duas chaves físicas (`ON/OFF` com standby/BIOS boot e `16B/DMG` alternando para o LCD verde clássico DMG-01).
- **Bandeja de Cartuchos 3D Paginada:** cartuchos com silhueta de Game Boy Pak (recorte diagonal no canto superior direito, ranhuras de grip, baixo-relevo oval `CY-16 PAK`, 10 pinos dourados) e perspectiva 3D suave seguindo o mouse (`useCardTilt3D`), exibidos em bancos de 3 cartuchos por página.
- **Roteiro em 4 Telas Paginadas:** `01. Console`, `02. Trajetória & Stack` (`Hardware Patchbay` + `Quest Log 16-bit`), `03. Sobre & Bancada` (`Expansion Paks` + `Off-Duty`) e `04. Contato` (`I/O Ports` com cópia rápida de e-mail).
- **Modal de Case Técnico:** detalhamento de contexto, decisão de engenharia, resultados, fluxograma de arquitetura e navegação sequencial (`Anterior / Próximo`).
- **Bilíngue & Dual Theme:** switch tátil `PT | EN` e alternância entre **Light Mode ("Warm Hardware")** e **Dark Mode ("Matte Retro-Hardware")** persistidos via adaptador de storage.

---

## Decisões de Arquitetura & SOLID

O código foi estruturado para evitar arquivos monolíticos e facilitar manutenção e evolução:

- **SRP (Single Responsibility Principle):** contratos de domínio isolados em `src/types/`, dados quebrados por vertente (`src/data/projects/{ai,backend,embedded}.ts`) e idioma (`src/data/i18n/{pt,en}.ts`), estilos separados por domínio (`src/styles/`) e primitivos reutilizáveis em `src/components/ui/`.
- **OCP (Open/Closed Principle):** adicionar um novo projeto, módulo ou idioma exige apenas incluir o objeto de dados correspondente — paginação, contadores e o console Game Boy adaptam-se automaticamente sem alterar componentes de UI.
- **DIP (Dependency Inversion Principle):** a persistência de tema e idioma no `usePreferences` depende da interface `StorageAdapter` (`src/services/storage.ts`), desacoplando o hook do `window.localStorage`.
- **CSS 3D Nativo em vez de WebGL/Three.js:** opção intencional por leveza, tempo de carregamento rápido (~66 kB gzip no bundle JS) e nitidez tipográfica para recrutadores em qualquer dispositivo.

---

## Estrutura de Pastas

```text
cesar-yuri-portfolio/
├── public/                               # Favicon, OG cards, CV e imagens dos projetos
├── src/
│   ├── components/
│   │   ├── case/                         # CaseHeaderSheet, CaseMediaGallery, CaseSectionSheet
│   │   ├── console/                      # GameBoyConsole, ConsoleScreen, ConsoleControls, MarioLcdGame, SynthLcdApp
│   │   ├── ui/                           # RockerSwitch, SectionHeader, StackPills, Paginations
│   │   ├── ArchDiagramView.tsx
│   │   ├── Cartridge3D.tsx
│   │   ├── CartridgeBay.tsx
│   │   ├── CaseModal.tsx
│   │   ├── ExpansionPaks.tsx
│   │   ├── HeroConsole.tsx
│   │   ├── IoPortsFooter.tsx
│   │   ├── PatchbaySection.tsx
│   │   ├── QuestLogSection.tsx
│   │   ├── SecretCartridge3D.tsx
│   │   ├── ShellModal.tsx
│   │   └── TopBar.tsx
│   ├── data/
│   │   ├── i18n/                         # Traduções PT e EN
│   │   ├── projects/                     # Cartuchos separados por módulo (ai, backend, embedded, secret)
│   │   ├── cartridgePresentation.ts      # Apresentação visual dos cartuchos
│   │   ├── modules.ts                    # Metadados e stacks dos 3 módulos
│   │   └── portfolio.ts                  # Barrel de exportação
│   ├── hooks/                            # usePreferences, usePageNavigation, useCardTilt3D, useConsoleState, useSecrets
│   ├── services/                         # storage.ts, retroAudio.ts, shellCommands.ts
│   ├── styles/                           # tokens, base, topbar, console, cartridge, sections, modal, shell
│   ├── types/                            # Contratos TypeScript de domínio
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Como Instalar e Rodar Localmente

### Pré-requisitos
- **Node.js** `>= 18`
- **npm** `>= 9`

### 1. Clonar o repositório
```bash
git clone https://github.com/cesaryuri/cesar-yuri-portfolio.git
cd cesar-yuri-portfolio
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Rodar o servidor de desenvolvimento
```bash
npm run dev
```
Acesse no navegador: `http://localhost:5173`

### 4. Rodar testes e build de produção
```bash
npm run test:run
npm run build
npm run preview
```

---

## Como Adicionar um Novo Cartucho (Projeto)

1. Abra o arquivo correspondente à vertente em `src/data/projects/` (`ai.ts`, `backend.ts` ou `embedded.ts`).
2. Adicione um novo objeto seguindo a interface `ProjectCartridge` (`src/types/portfolio.ts`) com o próximo código (ex.: `CY-10`), textos em `pt` e `en`, `stack` e `diagram`.
3. O novo cartucho aparecerá automaticamente nos filtros, na paginação da bandeja, no console Game Boy 3D e no `CaseModal`.

---

## Fluxo Git & Convenções

- **`main`:** branch estável de produção (atualizada exclusivamente via Pull Request da `develop`).
- **`develop`:** branch ativa de desenvolvimento com **commits atômicos** no padrão *Conventional Commits* (`feat`, `fix`, `refactor`, `style`, `docs`).

---

## Contato

- **GitHub:** [@cesaryuri](https://github.com/cesaryuri)
- **LinkedIn:** [linkedin.com/in/cesaryuri](https://www.linkedin.com/in/cesaryuri)
- **E-mail:** `cesaryurisam@gmail.com`
