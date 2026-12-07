# VW Pilot Design System

Documentação viva do design system do portal VW Pilot, em atomic design
(fundamentos → átomos → moléculas → organismos → templates). Mesma arquitetura
do projeto DELTA (Zodiak): React 19 + TypeScript + Vite + Tailwind 4.

## Rodar

```
npm install   # só se a pasta node_modules não existir
npm run dev   # abre em http://localhost:5173
```

## Onde fica cada coisa

- `src/styles/tokens.css` — todos os tokens (`--vwp-*`), primitivos e semânticos
- `src/styles/fonts.css` — @font-face de VWHead e VWText
- `public/fonts/` — coloque aqui os arquivos das fontes da marca (ver LEIA-ME.txt)
- `src/data/` — valores exibidos na documentação (cores, tipografia, layout, auditoria, navegação)
- `src/components/tokens/` — páginas de fundamentos
- `src/components/shell/` — menu lateral e moldura da documentação

## Origem dos valores

Base: "VW Pilot — Inventário de fundamentos visuais" (03/12/2026), estilos
computados de 6 telas do portal a 1536 px. Cada valor é marcado como
**medido**, **consolidado** ou **proposto**.

## Andamento

- [x] Fase 0 — Estrutura
- [x] Fase 1 — Fundamentos
- [x] Fase 2 — Captura de lacunas (grid, estados, ícones, logo)
- [x] Fase 3 — Átomos (12)
- [x] Fase 4 — Moléculas (7) e organismos (7)
- [x] Fase 5 — Templates (Home, Veículos para entrega, Detalhes), exportação de tokens e guia de migração

## Exportar tokens

Página "Exportar tokens" na documentação: CSS, W3C Design Tokens (Figma / Tokens
Studio), JSON simples e tema do Tailwind 4, todos gerados a partir de
`src/styles/tokens.css` (`src/lib/tokens.ts`).
