# Roadmap de Evolução — Portfólio Cesar Yuri

Este documento registra as frentes incrementais de evolução do portfólio na branch `develop`, priorizando arquitetura limpa (SOLID), commits atômicos e identidade autoral **Retro-Hardware Modular + Retro-Gamer 16-bit (SNES)**.

---

## Frente 1 — Refatoração Arquitetural & SOLID *(Em andamento)*
- [x] Definir plano de modularização e commits atômicos
- [ ] **SRP (Tipos):** Isolar contratos de domínio em `src/types/portfolio.ts`
- [ ] **SRP + OCP (Dados):** Quebrar `portfolio.ts` em `data/modules.ts`, `data/projects/{ai,backend,embedded}.ts` e `data/i18n/{pt,en}.ts`
- [ ] **DIP (Serviços):** Abstrair persistência em `src/services/storage.ts`
- [ ] **ISP + SRP (UI):** Extrair primitivos reutilizáveis em `src/components/ui/` (`RockerSwitch`, `SectionHeader`, `StackPills`)
- [ ] **Estilos Modulares:** Quebrar `global.css` em folhas menores por domínio (`base.css`, `topbar.css`, `console.css`, `cartridge.css`, `sections.css`, `modal.css`)

## Frente 2 — Dark Mode "Matte Retro-Hardware" (Sem cara de IA Neon)
- [ ] Substituir preto azulado + cores neon por plástico grafite fosco quente (estilo N64 Charcoal / Sega Genesis / Teenage Engineering Dark)
- [ ] Ajustar contrastes, sombras físicas e remover efeitos de glow artificial

## Frente 3 — Paginação & Experiência de Navegação
- [ ] **Prioridade (Opção B):** Paginação física na Bandeja de Cartuchos (`◀ PREV` / `NEXT ▶`, 3 cartuchos por página + indicador de página estilo console)
- [ ] **Experimento (Opção A):** Testar em branch separada um modo de navegação por telas estilo console (`Console/Home`, `Cartuchos`, `Base & Log`, `Lab & Contato`) para comparar UX

## Frente 4 — Refinamento Real dos Cartuchos 3D
- [ ] Adicionar volume físico/lateral 3D em perspectiva real nos cartuchos
- [ ] Aprimorar topo chanfrado estilo SNES, acabamento do label impresso e micro-animação de encaixe no Active Reader
