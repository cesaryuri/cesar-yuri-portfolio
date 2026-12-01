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

## Frente 7 — Polimento de UX, Diagramas & Easter Eggs *(Em andamento)*
- [x] UX das demais telas: compactar vão da Página 02 (`Base & Log`), `◀ Case Anterior / Próximo ▶` no Modal, botão copiar e-mail na Página 04 e barra inferior limpa no Desktop com tabs no Mobile
- [ ] Aprimorar os diagramas de arquitetura no `CaseModal` (visual técnico SVG/fluxo mais limpo e legível)
- [ ] Easter Eggs & segredos sutis de dev apaixonado (prompt de comando / BIOS retrô, Konami Code no D-Pad/teclado, referências escondidas a *Zelda* / *Chrono Trigger*)
