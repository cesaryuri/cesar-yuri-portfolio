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

## Frente 7 — Polimento de UX, Onboarding & Navegação *(Próxima)*
- [x] UX base: compactar vão da Página 02 (`Base & Log`), `◀ Case Anterior / Próximo ▶` no Modal, botão copiar e-mail na Página 04 e barra inferior limpa no Desktop
- [x] Esquemático horizontal automático de 4 estágios (`ArchDiagramView`) + componente opcional `ProjectMediaFrame`
- [x] Tilt 3D sutil (`2°`) sincronizado no Game Boy + cartucho plugado no topo
- [ ] **7.1 — Onboarding "Sem Cartucho / Standby":** console inicia desligado e sem cartucho no topo, exibindo convite claro para escolher um cartucho na bandeja (auto-liga com animação `insert → CY-BIOS boot` no 1º clique)
- [ ] **7.2 — Navegação mais clara (Desktop & Mobile):** ajustar rótulos das abas para leitura imediata por recrutadores (`01. Projetos`, `02. Stack & Trajetória`, `03. Lab`, `04. Contato`) e adicionar faixa compacta de abas visível no topo no Mobile

## Frente 8 — Cartucho Especial de Sistema & Easter Eggs *(Personalidade & Brilho)*
- [ ] **8.1 — Cartucho Utilitário / Guia (`CY-00 // SHELL.ROM`):** cartucho especial estilo *Diagnostic / GameShark* que abre um **Prompt de Comando Retrô** interativo (`help`, `whoami`, `ls`, `guide`, `open cy-01`, `zelda`, `chrono`, `clear`)
- [ ] **8.2 — Segredos de dev apaixonado:** Konami Code no D-Pad/teclado e referências sutis a *Zelda* / *Chrono Trigger* / *SNES* sem poluir a interface profissional

## Frente 9 — Conteúdo Real, SEO & Publicação *(Lançamento)*
- [ ] **9.1 — Links reais dos projetos:** URLs específicas de cada repositório, artigo ou demo em `src/data/projects/{ai,backend,embedded}.ts`
- [ ] **9.2 — Mídia real nos Cases (`ProjectMediaFrame`):** adicionar fotos/prints reais em `public/projects/` (PCB do Li-Fi, robô na RCX 2024, telas dos agentes de IA)
- [ ] **9.3 — `CV.PDF` real:** colocar currículo em `public/` e ligar no botão `CV.PDF` do TopBar e Contato
- [ ] **9.4 — Favicon & Open Graph:** favicon retrô + meta tags `og:title` / `og:description` para preview bonito no LinkedIn e WhatsApp
- [ ] **9.5 — Release:** Pull Request `develop → main` e deploy em produção (Vercel / Netlify / GitHub Pages)
