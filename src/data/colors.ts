import type { Origin } from './origin'

export type PrimitiveColor = {
  token: string
  hex: string
  origin: Origin
  note: string
  /** Valores do portal que este token substitui. */
  replaces?: string[]
}

export type Ramp = { id: string; name: string; description: string; steps: PrimitiveColor[] }

export const PRIMITIVE_RAMPS: Ramp[] = [
  {
    id: 'blue',
    name: 'Azul VW',
    description: 'O azul-marinho da marca e seus vizinhos. O 900 é a cor de marca; o 950 é o quase-preto usado em títulos.',
    steps: [
      { token: '--vwp-blue-950', hex: '#000E26', origin: 'medido', note: 'Títulos de página e de card, números do dashboard', replaces: ['#212529'] },
      { token: '--vwp-blue-900', hex: '#001E50', origin: 'consolidado', note: 'Links, abas, botão primário, nome do modelo', replaces: ['#001C48'] },
      { token: '--vwp-blue-700', hex: '#00437A', origin: 'medido', note: 'Início do gradiente do menu lateral' },
      { token: '--vwp-blue-600', hex: '#0040C5', origin: 'consolidado', note: 'Botão de visualização ativo, rádio selecionado', replaces: ['#007BFF'] },
      { token: '--vwp-blue-100', hex: '#E8EEFB', origin: 'proposto', note: 'Fundo de mensagem informativa' },
    ],
  },
  {
    id: 'grey',
    name: 'Cinza azulado',
    description: 'Seis neutros com leve tom azul, de texto forte a fundo de card. Nenhum cinza quente entra no sistema.',
    steps: [
      { token: '--vwp-grey-700', hex: '#3C484D', origin: 'medido', note: 'Rótulos do dashboard, texto de botão desabilitado' },
      { token: '--vwp-grey-500', hex: '#6A767D', origin: 'medido', note: 'Texto secundário: cliente, chassi, data' },
      { token: '--vwp-grey-400', hex: '#96A3A8', origin: 'medido', note: 'Placeholder, código DN, desabilitado' },
      { token: '--vwp-grey-300', hex: '#C2CACF', origin: 'consolidado', note: 'Borda de campo e card, fundo desabilitado', replaces: ['#DDD6D6'] },
      { token: '--vwp-grey-200', hex: '#DFE4E8', origin: 'consolidado', note: 'Borda sutil, divisores, fundo de chip', replaces: ['#E3E5E4'] },
      { token: '--vwp-grey-100', hex: '#F3F4F5', origin: 'medido', note: 'Fundo de cards de links e itens do dashboard' },
      { token: '--vwp-white', hex: '#FFFFFF', origin: 'medido', note: 'Página, cards, campos, header' },
      { token: '--vwp-black', hex: '#000000', origin: 'medido', note: 'Hoje é o texto de corpo em várias telas; sai do uso (ver Auditoria)' },
    ],
  },
  {
    id: 'cyan',
    name: 'Ciano',
    description: 'Cor de apoio usada só em dados do dashboard e em um destaque do Sign&Drive.',
    steps: [
      { token: '--vwp-cyan-400', hex: '#56CCF2', origin: 'consolidado', note: 'Barra "Não iniciados" no dashboard', replaces: ['#4CC7F4'] },
    ],
  },
  {
    id: 'status',
    name: 'Status',
    description: 'Cores dos chips de status. Estão no CSS do portal (07/12/2026), mas não apareciam nas telas do primeiro inventário.',
    steps: [
      { token: '--vwp-yellow-400', hex: '#FFD100', origin: 'medido', note: 'Status de atenção ("preenchimento")' },
      { token: '--vwp-purple-700', hex: '#5B08A4', origin: 'medido', note: 'Status agendado' },
      { token: '--vwp-blue-500', hex: '#005CB9', origin: 'medido', note: 'Status em andamento (Mercado de troca)' },
      { token: '--vwp-red-600', hex: '#E3000F', origin: 'medido', note: 'Status cancelado; borda e ícone de erro' },
    ],
  },
  {
    id: 'feedback',
    name: 'Feedback',
    description: 'O portal não tem nenhuma cor de sucesso, alerta ou erro. Estas são propostas, todas com contraste AA (4,5:1) sobre branco e sobre o próprio fundo.',
    steps: [
      { token: '--vwp-green-700', hex: '#0B7A3B', origin: 'proposto', note: 'Texto e ícone de sucesso' },
      { token: '--vwp-green-100', hex: '#E7F4EC', origin: 'proposto', note: 'Fundo de sucesso' },
      { token: '--vwp-orange-700', hex: '#A14E00', origin: 'proposto', note: 'Texto e ícone de alerta' },
      { token: '--vwp-orange-100', hex: '#FFF4E5', origin: 'proposto', note: 'Fundo de alerta' },
      { token: '--vwp-red-700', hex: '#C8102E', origin: 'proposto', note: 'Texto e ícone de erro' },
      { token: '--vwp-red-100', hex: '#FCEBEE', origin: 'proposto', note: 'Fundo de erro' },
    ],
  },
]

export type SemanticToken = {
  token: string
  ref: string
  hex: string
  origin: Origin
  usage: string
}

export type SemanticGroup = { id: string; name: string; description: string; tokens: SemanticToken[] }

export const SEMANTIC_GROUPS: SemanticGroup[] = [
  {
    id: 'brand',
    name: 'Marca',
    description: 'A identidade VW: o azul-marinho e o gradiente do menu lateral.',
    tokens: [
      { token: '--vwp-color-brand-primary', ref: '--vwp-blue-900', hex: '#001E50', origin: 'medido', usage: 'Botão primário, ícones de marca, controles de filtro' },
    ],
  },
  {
    id: 'text',
    name: 'Texto',
    description: 'Do mais forte ao mais apagado. Corpo e títulos passam a usar a mesma cor (#000E26) no lugar do preto puro.',
    tokens: [
      { token: '--vwp-color-text-primary', ref: '--vwp-blue-950', hex: '#000E26', origin: 'medido', usage: 'Títulos de página e de card' },
      { token: '--vwp-color-text-body', ref: '--vwp-blue-950', hex: '#000E26', origin: 'consolidado', usage: 'Texto corrido, breadcrumb, dropdowns (hoje #000000)' },
      { token: '--vwp-color-text-strong-muted', ref: '--vwp-grey-700', hex: '#3C484D', origin: 'medido', usage: 'Rótulos do dashboard, texto de botão desabilitado' },
      { token: '--vwp-color-text-secondary', ref: '--vwp-grey-500', hex: '#6A767D', origin: 'medido', usage: 'Cliente, chassi, data, cabeçalho de tabela' },
      { token: '--vwp-color-text-disabled', ref: '--vwp-grey-400', hex: '#96A3A8', origin: 'medido', usage: 'Placeholder e texto desabilitado' },
      { token: '--vwp-color-text-link', ref: '--vwp-blue-900', hex: '#001E50', origin: 'medido', usage: 'Links "Ver detalhes", abas' },
      { token: '--vwp-color-text-inverse', ref: '--vwp-white', hex: '#FFFFFF', origin: 'medido', usage: 'Texto sobre azul (botão primário, menu)' },
    ],
  },
  {
    id: 'interactive',
    name: 'Interação',
    description: 'Estados de controles. Hover e pressionado ainda não foram medidos e entram na fase 2.',
    tokens: [
      { token: '--vwp-color-interactive-default', ref: '--vwp-blue-600', hex: '#0040C5', origin: 'consolidado', usage: 'Botão de ícone ativo, rádio selecionado, link do Mercado de troca' },
      { token: '--vwp-color-interactive-brand', ref: '--vwp-blue-900', hex: '#001E50', origin: 'medido', usage: 'Fundo do botão primário, borda do secundário' },
      { token: '--vwp-color-focus-ring', ref: '--vwp-blue-600', hex: '#0040C5', origin: 'proposto', usage: 'Anel de foco do teclado em todos os controles' },
    ],
  },
  {
    id: 'surface',
    name: 'Superfície',
    description: 'Fundos de página, card, chip e controles desabilitados.',
    tokens: [
      { token: '--vwp-color-surface-default', ref: '--vwp-white', hex: '#FFFFFF', origin: 'medido', usage: 'Página, cards, campos, header' },
      { token: '--vwp-color-surface-muted', ref: '--vwp-grey-100', hex: '#F3F4F5', origin: 'medido', usage: 'Cards de links úteis, itens do dashboard' },
      { token: '--vwp-color-surface-subtle', ref: '--vwp-grey-200', hex: '#DFE4E8', origin: 'consolidado', usage: 'Chip de status e de código' },
      { token: '--vwp-color-surface-disabled', ref: '--vwp-grey-300', hex: '#C2CACF', origin: 'medido', usage: 'Fundo de botão desabilitado' },
      { token: '--vwp-color-surface-brand', ref: '--vwp-blue-900', hex: '#001E50', origin: 'medido', usage: 'Fundo azul sólido' },
    ],
  },
  {
    id: 'border',
    name: 'Borda',
    description: 'Três cores de borda, sempre com 1 px.',
    tokens: [
      { token: '--vwp-color-border-default', ref: '--vwp-grey-300', hex: '#C2CACF', origin: 'consolidado', usage: 'Campos, selects, cards' },
      { token: '--vwp-color-border-subtle', ref: '--vwp-grey-200', hex: '#DFE4E8', origin: 'medido', usage: 'Divisores, itens de lista' },
      { token: '--vwp-color-border-strong', ref: '--vwp-blue-900', hex: '#001E50', origin: 'medido', usage: 'Botão secundário, checkbox, "Carregar mais"' },
    ],
  },
  {
    id: 'feedback',
    name: 'Feedback',
    description: 'Pares de texto e fundo para mensagens. Todos propostos: o portal não tem nenhum.',
    tokens: [
      { token: '--vwp-color-feedback-success-text', ref: '--vwp-green-700', hex: '#0B7A3B', origin: 'proposto', usage: 'Texto e ícone de sucesso' },
      { token: '--vwp-color-feedback-success-surface', ref: '--vwp-green-100', hex: '#E7F4EC', origin: 'proposto', usage: 'Fundo de sucesso' },
      { token: '--vwp-color-feedback-warning-text', ref: '--vwp-orange-700', hex: '#A14E00', origin: 'proposto', usage: 'Texto e ícone de alerta' },
      { token: '--vwp-color-feedback-warning-surface', ref: '--vwp-orange-100', hex: '#FFF4E5', origin: 'proposto', usage: 'Fundo de alerta' },
      { token: '--vwp-color-feedback-error-text', ref: '--vwp-red-700', hex: '#C8102E', origin: 'proposto', usage: 'Texto, ícone e borda de erro' },
      { token: '--vwp-color-feedback-error-surface', ref: '--vwp-red-100', hex: '#FCEBEE', origin: 'proposto', usage: 'Fundo de erro' },
      { token: '--vwp-color-feedback-info-text', ref: '--vwp-blue-600', hex: '#0040C5', origin: 'proposto', usage: 'Texto e ícone informativo' },
      { token: '--vwp-color-feedback-info-surface', ref: '--vwp-blue-100', hex: '#E8EEFB', origin: 'proposto', usage: 'Fundo informativo' },
    ],
  },
  {
    id: 'status',
    name: 'Status',
    description: 'Pares de fundo e texto do chip de status. Todos passam AA.',
    tokens: [
      { token: '--vwp-color-status-neutral-bg', ref: '--vwp-grey-200', hex: '#DFE4E8', origin: 'medido', usage: 'Aguardando (texto #001E50)' },
      { token: '--vwp-color-status-attention-bg', ref: '--vwp-yellow-400', hex: '#FFD100', origin: 'medido', usage: 'Atenção / preenchimento (texto #001E50)' },
      { token: '--vwp-color-status-scheduled-bg', ref: '--vwp-purple-700', hex: '#5B08A4', origin: 'medido', usage: 'Agendado (texto branco)' },
      { token: '--vwp-color-status-progress-bg', ref: '--vwp-blue-500', hex: '#005CB9', origin: 'medido', usage: 'Em andamento (texto branco)' },
      { token: '--vwp-color-status-done-bg', ref: '--vwp-green-700', hex: '#0B7A3B', origin: 'proposto', usage: 'Concluído / entregue (texto branco)' },
      { token: '--vwp-color-status-cancelled-bg', ref: '--vwp-red-600', hex: '#E3000F', origin: 'medido', usage: 'Cancelado (texto branco)' },
    ],
  },
  {
    id: 'data',
    name: 'Dados',
    description: 'Séries dos gráficos do dashboard, na ordem de uso.',
    tokens: [
      { token: '--vwp-color-data-1', ref: '--vwp-cyan-400', hex: '#56CCF2', origin: 'medido', usage: 'Série 1 (ex.: "Não iniciados")' },
      { token: '--vwp-color-data-2', ref: '--vwp-blue-600', hex: '#0040C5', origin: 'consolidado', usage: 'Série 2 (hoje #007BFF, azul do Bootstrap)' },
      { token: '--vwp-color-data-3', ref: '--vwp-blue-900', hex: '#001E50', origin: 'consolidado', usage: 'Série 3 (hoje #001C48)' },
    ],
  },
]

/** Pares de texto/fundo reais do portal, com contraste WCAG calculado. */
export type ContrastPair = { fg: string; bg: string; where: string; fgToken: string; bgToken: string }

export const CONTRAST_PAIRS: ContrastPair[] = [
  { fg: '#000E26', bg: '#FFFFFF', where: 'Títulos e corpo', fgToken: 'text-primary', bgToken: 'surface-default' },
  { fg: '#FFFFFF', bg: '#001E50', where: 'Botão primário, menu lateral', fgToken: 'text-inverse', bgToken: 'brand-primary' },
  { fg: '#3C484D', bg: '#FFFFFF', where: 'Rótulos do dashboard', fgToken: 'text-strong-muted', bgToken: 'surface-default' },
  { fg: '#3C484D', bg: '#C2CACF', where: 'Botão desabilitado', fgToken: 'text-strong-muted', bgToken: 'surface-disabled' },
  { fg: '#001E50', bg: '#DFE4E8', where: 'Chip de status', fgToken: 'text-link', bgToken: 'surface-subtle' },
  { fg: '#6A767D', bg: '#FFFFFF', where: 'Cliente, chassi, data', fgToken: 'text-secondary', bgToken: 'surface-default' },
  { fg: '#6A767D', bg: '#F3F4F5', where: 'Texto secundário em card de link útil', fgToken: 'text-secondary', bgToken: 'surface-muted' },
  { fg: '#96A3A8', bg: '#FFFFFF', where: 'Placeholder', fgToken: 'text-disabled', bgToken: 'surface-default' },
  { fg: '#96A3A8', bg: '#DFE4E8', where: 'Chip de código "DN 473"', fgToken: 'text-disabled', bgToken: 'surface-subtle' },
  { fg: '#C2CACF', bg: '#FFFFFF', where: 'Borda de campo (não-texto, mínimo 3:1)', fgToken: 'border-default', bgToken: 'surface-default' },
]
