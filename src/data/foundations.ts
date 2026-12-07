import type { Origin } from './origin'

/* ─── Tipografia ─────────────────────────────────────────────────────────── */

export const FONT_FAMILIES = [
  {
    token: '--vwp-font-family-head',
    family: 'VWHead',
    cssVar: 'var(--vwp-font-family-head)',
    weights: [300, 700],
    use: 'Títulos de página, menu lateral, modelo do veículo, números do dashboard',
  },
  {
    token: '--vwp-font-family-text',
    family: 'VWText',
    cssVar: 'var(--vwp-font-family-text)',
    weights: [300, 400, 700],
    use: 'Corpo, rótulos, links, chips, campos, botões',
  },
]

export const FONT_WEIGHTS = [
  { token: '--vwp-font-weight-light', value: 300, label: 'Light' },
  { token: '--vwp-font-weight-regular', value: 400, label: 'Regular' },
  { token: '--vwp-font-weight-bold', value: 700, label: 'Bold' },
]

export type TextStyle = {
  name: string
  token: string
  family: 'head' | 'text'
  weight: number
  size: number
  lineHeight: number
  origin: Origin
  /** Combinações tamanho/entrelinha encontradas hoje no portal. */
  found: string
  example: string
}

export const TEXT_STYLES: TextStyle[] = [
  { name: 'display', token: '--vwp-type-display', family: 'head', weight: 300, size: 60, lineHeight: 72, origin: 'medido', found: '60/72', example: 'Veículos para entrega' },
  { name: 'heading.xl', token: '--vwp-type-heading-xl', family: 'head', weight: 300, size: 48, lineHeight: 56, origin: 'consolidado', found: '48/57,6 · 44/28,8 · 46', example: 'Dashboard de entrega' },
  { name: 'heading.lg', token: '--vwp-type-heading-lg', family: 'head', weight: 300, size: 40, lineHeight: 48, origin: 'medido', found: '40/48', example: 'Olá, Sergio' },
  { name: 'heading.md', token: '--vwp-type-heading-md', family: 'head', weight: 300, size: 32, lineHeight: 40, origin: 'consolidado', found: '32/40 · 32/20 · 32/41,6', example: 'Entrega de veículos' },
  { name: 'heading.sm', token: '--vwp-type-heading-sm', family: 'head', weight: 700, size: 24, lineHeight: 32, origin: 'consolidado', found: '24/28,8', example: 'Dados do cliente' },
  { name: 'title', token: '--vwp-type-title', family: 'text', weight: 700, size: 20, lineHeight: 28, origin: 'consolidado', found: '20/30 · 20/28 · 20/20 · 18/23,4 · 18,72/28,08', example: 'Liberar agendamento' },
  { name: 'body.lg', token: '--vwp-type-body-lg', family: 'text', weight: 400, size: 20, lineHeight: 30, origin: 'medido', found: '20/30', example: 'T-Cross Highline 200 TSI' },
  { name: 'body', token: '--vwp-type-body', family: 'text', weight: 400, size: 16, lineHeight: 24, origin: 'consolidado', found: '16/24 · 16/19,2 · 16/20 · 16/20,8 · 16/16', example: 'Ver detalhes da entrega' },
  { name: 'body.sm', token: '--vwp-type-body-sm', family: 'text', weight: 400, size: 14, lineHeight: 20, origin: 'consolidado', found: '14/21 · 14/19,2 · 14/20 · 14/18,2 · 14/14,4', example: 'Chassi 9BWZZZ…  ·  Aguardando preenchimento' },
  { name: 'caption', token: '--vwp-type-caption', family: 'text', weight: 400, size: 12, lineHeight: 16, origin: 'consolidado', found: '12/14,4 · 12/15,6 · 12/18', example: 'Ordenar por' },
]

/* ─── Espaçamento ────────────────────────────────────────────────────────── */

export type ScaleToken = { token: string; value: number; origin: Origin; note: string; count?: number }

export const SPACING: ScaleToken[] = [
  { token: '--vwp-space-1', value: 4, origin: 'medido', count: 103, note: 'Padding de chip, espaço entre ícone e texto' },
  { token: '--vwp-space-2', value: 8, origin: 'medido', count: 125, note: 'Gap entre cards e itens de lista' },
  { token: '--vwp-space-3', value: 12, origin: 'medido', count: 19, note: 'Padding vertical de item do dashboard' },
  { token: '--vwp-space-4', value: 16, origin: 'medido', count: 127, note: 'Padding interno de card e campo' },
  { token: '--vwp-space-6', value: 24, origin: 'medido', count: 19, note: 'Separação entre grupos' },
  { token: '--vwp-space-8', value: 32, origin: 'medido', count: 9, note: 'Padding horizontal de botão' },
  { token: '--vwp-space-10', value: 40, origin: 'medido', count: 8, note: 'Separação entre seções' },
  { token: '--vwp-space-16', value: 64, origin: 'medido', count: 3, note: 'Margem de topo de seção' },
  { token: '--vwp-space-30', value: 120, origin: 'medido', count: 2, note: 'Espaço antes do rodapé e de blocos grandes' },
]

export const OFF_SCALE_SPACING = [
  { found: '6 px', becomes: 'space-1 (4) ou space-2 (8)' },
  { found: '10 px', becomes: 'space-2 (8) ou space-3 (12)' },
  { found: '15 px', becomes: 'space-4 (16)' },
  { found: '26 px', becomes: 'space-6 (24)' },
  { found: '30 px', becomes: 'space-8 (32)' },
]

/* ─── Grid, breakpoints e medidas fixas ──────────────────────────────────── */

export const BREAKPOINTS = [
  { name: 'xs', value: 0, origin: 'proposto' as Origin, note: 'Celular. Padrão do sistema (mobile first).' },
  { name: 'sm', value: 768, origin: 'medido' as Origin, note: 'Tablet em pé. Aparece como min/max-width 768 e 769 nas folhas de estilo.' },
  { name: 'md', value: 1024, origin: 'consolidado' as Origin, note: 'O breakpoint mais usado do portal (86 regras). Encontrado como 1023 e 1024 px.' },
  { name: 'lg', value: 1264, origin: 'proposto' as Origin, note: 'Onde o conteúdo atinge 1200 px com 32 px de margem. Substitui o 1200 do portal.' },
  { name: 'xl', value: 1440, origin: 'medido' as Origin, note: 'Telas grandes. Só 3 regras no portal; o layout não muda, só as margens crescem.' },
]

/** Grid proposto, um por faixa de breakpoint. */
export const GRID_SPEC = [
  { range: 'xs · até 767 px', columns: 4, gutter: 16, margin: 16, max: 'fluido', example: 'Celular (375 px): 4 colunas de 74 px' },
  { range: 'sm · 768 a 1023 px', columns: 8, gutter: 24, margin: 24, max: 'fluido', example: 'Tablet (768 px): 8 colunas de 69 px' },
  { range: 'md · 1024 a 1263 px', columns: 12, gutter: 24, margin: 32, max: 'fluido', example: 'Notebook (1024 px): 12 colunas de 58 px' },
  { range: 'lg+ · a partir de 1264 px', columns: 12, gutter: 24, margin: 'auto (≥ 32)', max: '1200 px', example: 'Desktop (1440 px): 12 colunas de 78 px, margem de 120 px' },
]

/** Margem lateral medida (posição do título da página, em px) em cada tela e largura, 07/12/2026. */
export const MEASURED_MARGINS = [
  { page: 'Home', m375: '35', m768: '35', m1024: '0 ⚠', m1440: '112' },
  { page: 'Veículos para entrega', m375: '15', m768: '26', m1024: '40', m1440: '112' },
  { page: 'Detalhes de entrega', m375: '59', m768: '59', m1024: '75', m1440: '153' },
  { page: 'Sign&Drive', m375: '14', m768: '24', m1024: '24', m1440: '96' },
  { page: 'DEF', m375: '8', m768: '204 ⚠', m1024: '0 ⚠', m1440: '112' },
  { page: 'Mercado de troca', m375: '16', m768: '31', m1024: '41', m1440: '120' },
]

export const GRID_FINDINGS = [
  'O portal já carrega o grid responsivo do AEM, com 12 colunas, mas todos os blocos usam 12 de 12 (aem-GridColumn--default--12): o grid existe e não é usado para compor a tela.',
  'Não há margem lateral comum. No celular ela varia de 8 a 59 px entre telas; em 1024 px a Home e o DEF encostam na borda (0 px) e o DEF ainda transborda até 1200 px, gerando rolagem horizontal.',
  'A 1440 px quase tudo se alinha em 112 px (conteúdo de 1200 px), menos o Sign&Drive (96 px, conteúdo de 1232 px), o Mercado de troca (120 px) e Detalhes (153 px).',
  'O Dashboard de entrega tem 1250 px e passa 50 px da borda direita do conteúdo a 1440 px; a 1280 px começa em 72 px, desalinhado dos 32 px do resto da Home.',
  'Espaço entre cards: 0 px no celular (carrossel), 18 px no tablet e 11 px no desktop. Cards de veículo com 389 px (3 por linha) no desktop.',
  'No tablet (768 px) o DEF mostra o conteúdo numa coluna estreita de 345 px centralizada, com metade da tela vazia.',
]

export const FIXED_SIZES: (ScaleToken & { label: string })[] = [
  { token: '--vwp-size-content-max', label: 'Largura do conteúdo', value: 1200, origin: 'consolidado', note: 'Conteúdo centralizado. O dashboard usa 1250 px hoje e passa da borda.' },
  { token: '--vwp-size-header-height', label: 'Altura do header', value: 94, origin: 'medido', note: 'Sem borda, logo VW centralizado sobre uma linha horizontal.' },
  { token: '--vwp-size-search-height', label: 'Campo de busca', value: 56, origin: 'medido', note: 'Só a busca da Home.' },
  { token: '--vwp-size-control-height', label: 'Campo e select', value: 50, origin: 'medido', note: 'Todos os campos de formulário.' },
  { token: '--vwp-size-button-height', label: 'Botão', value: 44, origin: 'consolidado', note: 'O secundário varia entre 40 e 44 px hoje.' },
  { token: '--vwp-size-icon-button', label: 'Botão de ícone', value: 44, origin: 'medido', note: 'Quadrado, raio cheio. Alternância lista/grade.' },
]

/* ─── Raio, borda, sombra ────────────────────────────────────────────────── */

export const RADII: (ScaleToken & { found: string })[] = [
  { token: '--vwp-radius-xs', value: 2, origin: 'medido', found: '2 px', note: 'Chips de status e de código' },
  { token: '--vwp-radius-sm', value: 4, origin: 'medido', found: '4 px', note: 'Checkbox' },
  { token: '--vwp-radius-md', value: 8, origin: 'consolidado', found: '8 · 10 · 10,38 px', note: 'Campos, selects, cards da lista e de links, modal' },
  { token: '--vwp-radius-lg', value: 12, origin: 'consolidado', found: '11 · 12 · 18 px', note: 'Cards do dashboard e de oferta' },
  { token: '--vwp-radius-full', value: 9999, origin: 'consolidado', found: '25 · 100 · 999 · 9999 px · 50%', note: 'Botões, badges, rádios, indicadores' },
]

export const BORDERS = [
  { token: '--vwp-border-default', value: '1px solid #C2CACF', color: 'var(--vwp-color-border-default)', origin: 'medido' as Origin, note: 'Campos, selects, cards' },
  { token: '--vwp-border-subtle', value: '1px solid #DFE4E8', color: 'var(--vwp-color-border-subtle)', origin: 'medido' as Origin, note: 'Divisores, cards da Home, itens de lista' },
  { token: '--vwp-border-strong', value: '1px solid #001E50', color: 'var(--vwp-color-border-strong)', origin: 'medido' as Origin, note: 'Botão secundário, checkbox, "Carregar mais"' },
]

export const SHADOWS = [
  { token: '--vwp-shadow-sm', value: '0 1px 3px rgba(14, 3, 32, 0.08)', origin: 'medido' as Origin, note: 'Card de oferta (Sign&Drive). Elevação leve, para cards clicáveis.' },
  { token: '--vwp-shadow-lg', value: '0 8px 32px rgba(0, 0, 0, 0.10)', origin: 'medido' as Origin, note: 'Modal de calendário (Detalhes). Camadas sobre a página.' },
]
