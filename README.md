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
- [x] Fase 1 — Fundamentos (em revisão)
- [ ] Fase 2 — Captura de lacunas (hover, foco, erro, mobile, ícones, logo)
- [ ] Fase 3 — Átomos
- [ ] Fase 4 — Moléculas e organismos
- [ ] Fase 5 — Templates e entrega
