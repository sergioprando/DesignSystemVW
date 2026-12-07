/**
 * Arquitetura de informação da documentação, em atomic design:
 * fundamentos → átomos → moléculas → organismos → templates.
 * `phase` diz em que fase do plano o item é produzido.
 */

export type NavStatus = 'ready' | 'partial' | 'soon'

export type NavItem = {
  id: string
  label: string
  status: NavStatus
  phase: number
}

export type NavGroup = { id: string; label: string; items: NavItem[] }

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'start',
    label: 'Começar',
    items: [
      { id: 'overview', label: 'Visão geral', status: 'ready', phase: 0 },
      { id: 'audit', label: 'Auditoria do portal', status: 'ready', phase: 1 },
    ],
  },
  {
    id: 'color',
    label: 'Cor',
    items: [
      { id: 'colors-primitives', label: 'Primitivas', status: 'ready', phase: 1 },
      { id: 'colors-semantic', label: 'Semânticas', status: 'ready', phase: 1 },
      { id: 'colors-contrast', label: 'Contraste', status: 'ready', phase: 1 },
    ],
  },
  {
    id: 'type',
    label: 'Tipografia',
    items: [{ id: 'typography', label: 'Famílias e escala', status: 'ready', phase: 1 }],
  },
  {
    id: 'layout',
    label: 'Layout',
    items: [
      { id: 'spacing', label: 'Espaçamento', status: 'ready', phase: 1 },
      { id: 'grid', label: 'Grid e breakpoints', status: 'ready', phase: 1 },
      { id: 'sizes', label: 'Medidas fixas', status: 'ready', phase: 1 },
    ],
  },
  {
    id: 'shape',
    label: 'Forma e efeito',
    items: [
      { id: 'radius', label: 'Raio', status: 'ready', phase: 1 },
      { id: 'borders', label: 'Borda', status: 'ready', phase: 1 },
      { id: 'shadows', label: 'Sombra', status: 'ready', phase: 1 },
    ],
  },
  {
    id: 'assets',
    label: 'Recursos',
    items: [
      { id: 'logo', label: 'Logo', status: 'ready', phase: 2 },
      { id: 'icons', label: 'Ícones', status: 'ready', phase: 2 },
    ],
  },
  {
    id: 'atoms',
    label: 'Átomos',
    items: [
      { id: 'atom-button', label: 'Botão', status: 'ready', phase: 3 },
      { id: 'atom-icon-button', label: 'Botão de ícone', status: 'ready', phase: 3 },
      { id: 'atom-link', label: 'Link', status: 'ready', phase: 3 },
      { id: 'atom-input', label: 'Campo de texto', status: 'ready', phase: 3 },
      { id: 'atom-select', label: 'Select', status: 'ready', phase: 3 },
      { id: 'atom-checkbox', label: 'Checkbox', status: 'ready', phase: 3 },
      { id: 'atom-radio', label: 'Rádio', status: 'ready', phase: 3 },
      { id: 'atom-chip-status', label: 'Chip de status', status: 'ready', phase: 3 },
      { id: 'atom-chip-code', label: 'Chip de código', status: 'ready', phase: 3 },
      { id: 'atom-badge', label: 'Badge', status: 'ready', phase: 3 },
      { id: 'atom-tab', label: 'Item de aba', status: 'ready', phase: 3 },
      { id: 'atom-divider', label: 'Divisor', status: 'ready', phase: 3 },
    ],
  },
  {
    id: 'molecules',
    label: 'Moléculas',
    items: [
      { id: 'mol-search', label: 'Campo de busca', status: 'ready', phase: 4 },
      { id: 'mol-floating-select', label: 'Select com rótulo flutuante', status: 'ready', phase: 4 },
      { id: 'mol-tabs', label: 'Grupo de abas', status: 'ready', phase: 4 },
      { id: 'mol-breadcrumb', label: 'Breadcrumb', status: 'ready', phase: 4 },
      { id: 'mol-view-toggle', label: 'Alternância lista/grade', status: 'ready', phase: 4 },
      { id: 'mol-dashboard-item', label: 'Item do dashboard', status: 'ready', phase: 4 },
      { id: 'mol-load-more', label: 'Carregar mais', status: 'ready', phase: 4 },
    ],
  },
  {
    id: 'organisms',
    label: 'Organismos',
    items: [
      { id: 'org-header', label: 'Header', status: 'ready', phase: 4 },
      { id: 'org-side-menu', label: 'Menu lateral', status: 'ready', phase: 4 },
      { id: 'org-global-menu', label: 'Menu global (proposta)', status: 'ready', phase: 4 },
      { id: 'org-vehicle-card', label: 'Card de veículo', status: 'ready', phase: 4 },
      { id: 'org-link-card', label: 'Card de link útil', status: 'ready', phase: 4 },
      { id: 'org-dashboard-card', label: 'Card do dashboard', status: 'ready', phase: 4 },
      { id: 'org-modal', label: 'Modal', status: 'ready', phase: 4 },
      { id: 'org-vehicle-list', label: 'Lista de veículos com filtros', status: 'ready', phase: 4 },
    ],
  },
  {
    id: 'guidelines',
    label: 'Diretrizes para construção de telas',
    items: [
      { id: 'guide-journeys', label: 'Definição de Jornadas', status: 'ready', phase: 5 },
      { id: 'guide-screens', label: 'Construção de telas', status: 'ready', phase: 5 },
    ],
  },
  {
    id: 'templates',
    label: 'Templates',
    items: [
      { id: 'tpl-home', label: 'Home', status: 'ready', phase: 5 },
      { id: 'tpl-list', label: 'Veículos para entrega', status: 'ready', phase: 5 },
      { id: 'tpl-details', label: 'Detalhes de entrega', status: 'ready', phase: 5 },
    ],
  },
  {
    id: 'delivery',
    label: 'Entrega',
    items: [
      { id: 'export', label: 'Exportar tokens', status: 'ready', phase: 5 },
      { id: 'migration', label: 'Guia de migração', status: 'ready', phase: 5 },
    ],
  },
]

export const ALL_ITEMS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items)

export const PHASES = [
  { n: 0, name: 'Estrutura', what: 'Projeto, shell e navegação' },
  { n: 1, name: 'Fundamentos', what: 'Tokens de cor, tipografia, espaçamento, grid, forma e auditoria' },
  { n: 2, name: 'Captura de lacunas', what: 'Grid, estados, ícones e logo medidos no portal' },
  { n: 3, name: 'Átomos', what: '12 componentes base com estados reais' },
  { n: 4, name: 'Moléculas e organismos', what: '7 moléculas e 7 organismos' },
  { n: 5, name: 'Templates e entrega', what: '3 telas, exportação de tokens e guia de migração' },
]

export const CURRENT_PHASE = 5
