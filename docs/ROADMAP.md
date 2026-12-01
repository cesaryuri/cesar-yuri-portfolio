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

## Frente 4 — Refinamento Real dos Cartuchos 3D
- [ ] Adicionar volume físico/lateral 3D em perspectiva real nos cartuchos
- [ ] Aprimorar topo chanfrado estilo SNES, acabamento do label impresso e micro-animação de encaixe no Active Reader
