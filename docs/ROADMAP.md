# Roadmap de Evolução — Portfólio Cesar Yuri

Este documento registra as frentes incrementais de evolução do portfólio na branch `develop`, priorizando arquitetura limpa (SOLID), commits atômicos e identidade autoral **Retro-Hardware Modular + Retro-Gamer 16-bit (SNES)**.

---

## Frente 1 — Refatoração Arquitetural & SOLID *(Concluída)*
- [x] Definir plano de modularização e commits atômicos
- [x] **SRP (Tipos):** Isolar contratos de domínio em `src/types/portfolio.ts`
- [x] **SRP + OCP (Dados):** Quebrar `portfolio.ts` em `data/modules.ts`, `data/projects/{ai,backend,embedded}.ts` e `data/i18n/{pt,en}.ts`
- [x] **DIP (Serviços):** Abstrair persistência em `src/services/storage.ts`
- [x] **ISP + SRP (UI):** Extrair primitivos reutilizáveis em `src/components/ui/` (`RockerSwitch`, `SectionHeader`, `StackPills`)
- [x] **Estilos Modulares:** Quebrar `global.css` em folhas menores por domínio (`base.css`, `topbar.css`, `console.css`, `cartridge.css`, `sections.css`, `modal.css`)

## Frente 2 — Dark Mode "Matte Retro-Hardware" *(Concluída)*
- [x] Substituir preto azulado + cores neon por plástico grafite fosco quente (estilo N64 Charcoal / Sega Genesis / Teenage Engineering Dark)
- [x] Ajustar contrastes, sombras físicas e remover efeitos de glow artificial

## Frente 3 — Paginação & Experiência de Navegação *(Concluída)*
- [x] **Paginação da Bandeja (Opção B):** Paginação física na Bandeja de Cartuchos (`◀ PREV` / `NEXT ▶`, 3 cartuchos por página + indicador de banco estilo console)
- [x] **Paginação Completa da Página (Opção A):** Navegação por telas estilo console (`00. Console`, `01. Módulos`, `02. Patchbay`, `03. Quest Log`, `04. Lab`, `05. I/O Ports`) sincronizada com hash de URL e barra inferior física de paginação

## Frente 4 — Refinamento Real dos Cartuchos 3D *(Concluída)*
- [x] Silhueta física de Cartucho Game Boy (notch diagonal no canto superior direito, grip ribs sutis, baixo-relevo oval `CY-16 PAK` e triângulo `▼` gravado na base)
- [x] Perspectiva 3D interativa sutil no mouse (`useCardTilt3D`) com reflexo acetinado no label em baixo-relevo e micro-animação de encaixe no Active Reader

## Frente 5 — Console Game Boy 3D Interativo & Encaixe de Cartucho *(Concluída)*
- [x] Refatorar console em subcomponentes SOLID (`GameBoyConsole`, `ConsoleScreen`, `ConsoleControls`, `useConsoleState`)
- [x] Construir carcaça 3D estilo Game Boy Color (canto inferior direito arredondado, espessura 3D, 2 botões `B/A`, D-Pad funcional, `SELECT/START`)
- [x] Adicionar slot superior com cartucho físico animado (eject → boot flash → insert) + suporte a teclado e modos de tela (`MENU` / `SPECS`)

## Frente 6 — Roteiro Narrativo entre Telas & UX *(Concluída)*
- [x] Consolidar navegação em 4 páginas enxutas (`01. Console & Cartuchos`, `02. Base & Trajetória`, `03. Bancada & Lab`, `04. Contato`)
- [x] Unir Game Boy 3D + Bandeja Paginada de Cartuchos na Página 01 com design idêntico do cartucho conectado ao topo do console e detalhes completos/fluxograma no Case Modal

## Frente 7 — Polimento de UX, Onboarding & Navegação *(Concluída)*
- [x] UX base: compactar vão da Página 02 (`Base & Log`), `◀ Case Anterior / Próximo ▶` no Modal, botão copiar e-mail na Página 04 e barra inferior limpa no Desktop
- [x] Esquemático horizontal automático de 4 estágios (`ArchDiagramView`) + componente opcional `ProjectMediaFrame`
- [x] Tilt 3D sutil (`2°`) sincronizado no Game Boy + cartucho plugado no topo
- [x] **7.1 — Onboarding "Sem Cartucho / Standby":** console inicia desligado e sem cartucho no topo, fluxo de ejeção + slot vazio na bandeja, cavidade `B/A` fiel ao Game Boy e paginação interna `1/2` no LCD
- [x] **7.2 — Navegação mais clara (Desktop & Mobile):** TopBar enxuto com `Home` + `Contato` + `CV.PDF` e Dock flutuante inferior no estilo clássico `PageNavigator`

## Frente 8 — Padronização Visual (3 Camadas) & UX das Telas *(Concluída)*
> Regra de superfícies: Bancada (`--bg-chassis`) → Carcaça de Hardware (`--bg-shell`) → Folha/Etiqueta de Leitura (`--bg-surface`).
- [x] **8.1 — `CaseModal`:** corrigir scrollbar (scroll só no miolo, header/footer fixos, travar scroll do `body`), moldura em carcaça `--bg-shell` e `Contexto + Resultados` em 2 colunas
- [x] **8.2 — Página 02 (`Stack & Log`):** padronizar `Patchbay` nas 3 camadas, atalho direto de cada módulo da stack para os projetos filtrados e tags de impacto no `Quest Log`
- [x] **8.3 — Página 03 (`Bancada / Lab`):** remover faixa recortada `.lab-band`, dar acabamento de Expansion Paks físicos e harmonizar `Off-Duty`
- [x] **8.4 — Página 04 (`Contato / I/O Ports`):** moldura estilo painel traseiro de console (`I/O_BACKPANEL`) + resumo prático para recrutadores

## Frente 9 — Cartucho Especial de Sistema & Easter Eggs *(Concluída)*
- [x] **9.1 — Cartucho Utilitário / Guia (`CY-00 // SHELL.ROM`):** cartucho especial dourado encaixável no Game Boy que abre um **Prompt de Comando Retrô** interativo (`help`, `whoami`, `ls`, `open cy-01`, `paint`, `guide`, `zelda`, `chrono`, `clear`, `lock`)
- [x] **9.2 — Segredos de dev apaixonado:** desbloqueio via Konami Code no D-Pad/teclado, 4 pistas gravadas `PCB-01..04` nas páginas, carcaças coloridas estilo N64/GBC e referências sutis a *Zelda* / *Chrono Trigger* / *SNES*

## Frente 10 — Conteúdo Real, SEO & Publicação *(Última — Faxina & Produção)*
- [ ] **10.1 — Links reais dos projetos:** URLs específicas de cada repositório, artigo ou demo em `src/data/projects/{ai,backend,embedded}.ts`
- [ ] **10.2 — Mídia real nos Cases (`ProjectMediaFrame`):** adicionar fotos/prints reais em `public/projects/` (PCB do Li-Fi, robô na RCX 2024, telas dos agentes de IA)
- [ ] **10.3 — `CV.PDF` real:** colocar currículo em `public/` e ligar no botão `CV.PDF` do TopBar e Contato
- [ ] **10.4 — Favicon & Open Graph:** favicon retrô + meta tags `og:title` / `og:description` para preview bonito no LinkedIn e WhatsApp
- [ ] **10.5 — Release:** Pull Request `develop → main` e deploy em produção (Vercel / Netlify / GitHub Pages)

## Pós-Release / v1.1 *(Ideias Salvas)*
- [ ] **`synth` no `CY-00`:** síntese chiptune 8-bit em tempo real via Web Audio API (onda quadrada/triângulo, sem MP3)
- [ ] **`run` / `vm` no `CY-00`:** mini-interpretador 8-bit de registradores/expressões no terminal retrô
- [ ] **2º Cartucho Secreto (`SYS`):** cartucho extra interativo na aba secreta (ex.: mini-VM visual ou playground retrô)
