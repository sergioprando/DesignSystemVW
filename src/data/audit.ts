/**
 * Inconsistências encontradas no inventário do portal e o token que resolve
 * cada uma. Base: "VW Pilot — Inventário de fundamentos visuais" (03/12/2026).
 */
export type Severity = 'alta' | 'média' | 'baixa'

export type AuditItem = {
  area: 'Fonte' | 'Cor' | 'Tipografia' | 'Forma' | 'Componente' | 'Acessibilidade'
  issue: string
  where: string
  today: string
  fix: string
  severity: Severity
}

export const AUDIT: AuditItem[] = [
  { area: 'Fonte', issue: 'Fonte da marca não aplicada', where: 'DEF: abas, breadcrumb, dropdowns', today: 'Arial', fix: '--vwp-font-family-text', severity: 'alta' },
  { area: 'Fonte', issue: 'Fonte do sistema no lugar da marca', where: 'Mercado de troca: "Histórico de negociações", botão "Selecionar"', today: '-apple-system 400/600', fix: '--vwp-font-family-text', severity: 'alta' },
  { area: 'Fonte', issue: 'Biblioteca separada com fontes e entrelinha próprias', where: 'Sign&Drive (tela inteira)', today: 'VWFS-vw-head / VWFS-vw-text, line-height 1,3', fix: 'Mapear componentes VWFS para os tokens comuns', severity: 'alta' },
  { area: 'Fonte', issue: 'Pesos sem arquivo (o navegador simula)', where: 'Nome do modelo na Home; Sign&Drive', today: 'VWHead 600; VWFS 500', fix: 'Usar só 300, 400 e 700', severity: 'média' },
  { area: 'Cor', issue: 'Nenhuma variável CSS', where: 'Todas as telas', today: 'Valores fixos no código', fix: 'Publicar src/styles/tokens.css como custom properties', severity: 'alta' },
  { area: 'Cor', issue: 'Preto puro no texto de corpo', where: 'Breadcrumb, dropdowns, corpo em várias telas', today: '#000000', fix: '--vwp-color-text-body (#000E26)', severity: 'baixa' },
  { area: 'Cor', issue: 'Cores do Bootstrap misturadas', where: 'Dashboard, Detalhes', today: '#007BFF, #212529', fix: '--vwp-color-data-2, --vwp-color-text-primary', severity: 'média' },
  { area: 'Cor', issue: 'Azul de marca quase igual', where: 'Carrossel, barra do dashboard', today: '#001C48', fix: '--vwp-color-brand-primary (#001E50)', severity: 'baixa' },
  { area: 'Cor', issue: 'Cinza quente fora da paleta', where: 'Borda da busca da Home', today: '#DDD6D6', fix: '--vwp-color-border-default (#C2CACF)', severity: 'baixa' },
  { area: 'Cor', issue: 'Cinza e ciano quase iguais', where: 'Banner e destaque do Sign&Drive', today: '#E3E5E4, #4CC7F4', fix: '--vwp-grey-200, --vwp-cyan-400', severity: 'baixa' },
  { area: 'Cor', issue: 'Nenhuma cor de sucesso, alerta ou erro', where: 'Todas as telas vistas', today: '—', fix: '--vwp-color-feedback-* (proposto)', severity: 'alta' },
  { area: 'Tipografia', issue: 'Título de página com 4 tamanhos', where: 'Lista, DEF, Home, Mercado de troca', today: '60, 48, 44 e 40 px', fix: 'Um estilo de título de página: display ou heading.xl', severity: 'média' },
  { area: 'Tipografia', issue: 'Entrelinha menor que a fonte', where: 'Dashboard; "Entrega de veículos"', today: '44/28,8 e 32/20', fix: 'heading.xl (48/56) e heading.md (32/40)', severity: 'média' },
  { area: 'Tipografia', issue: '13 entrelinhas diferentes', where: 'Todas as telas', today: '11 tamanhos × 13 line-heights', fix: '10 estilos --vwp-type-*', severity: 'média' },
  { area: 'Forma', issue: 'Raio de botão variando', where: 'Detalhes, Sign&Drive, Mercado de troca', today: '100, 999 e 25 px', fix: '--vwp-radius-full', severity: 'baixa' },
  { area: 'Forma', issue: '9 raios para 4 formas', where: 'Cards, campos, modal', today: '8, 10, 10,38, 11, 12, 18 px…', fix: '--vwp-radius-xs/sm/md/lg/full', severity: 'baixa' },
  { area: 'Componente', issue: 'Mesmo chip com fontes diferentes', where: 'Home (VWText) e lista (VWHead)', today: '2 implementações', fix: 'Um átomo Chip de status (fase 3)', severity: 'média' },
  { area: 'Componente', issue: 'Botão em 4 implementações', where: 'Detalhes, Sign&Drive, DEF, Mercado de troca', today: 'Padding, raio e altura diferentes', fix: 'Um átomo Botão (fase 3)', severity: 'média' },
  { area: 'Acessibilidade', issue: 'Chip de código com contraste insuficiente', where: '"DN 473" na Home', today: '#96A3A8 sobre #DFE4E8 = 2,0:1', fix: 'Texto --vwp-color-text-secondary ou strong-muted', severity: 'alta' },
  { area: 'Acessibilidade', issue: 'Texto secundário abaixo de 4,5:1 sobre cinza', where: 'Cards de links úteis', today: '#6A767D sobre #F3F4F5 = 4,2:1', fix: 'Usar --vwp-color-text-strong-muted em fundo muted', severity: 'média' },
  { area: 'Acessibilidade', issue: 'Borda de campo abaixo de 3:1', where: 'Campos e selects', today: '#C2CACF sobre branco = 1,7:1', fix: 'Avaliar borda grey-400 ou grey-500 nos campos (fase 3)', severity: 'média' },
  { area: 'Acessibilidade', issue: 'Foco do teclado removido', where: 'Carrossel e busca de DN do dashboard', today: 'outline: 0 sem substituto', fix: '--vwp-color-focus-ring em :focus-visible', severity: 'alta' },
  { area: 'Componente', issue: 'Quase nenhum estado de hover', where: 'Home: só 7 regras (menu, autocomplete, links úteis, dropdown)', today: 'Botões e links sem hover', fix: 'Estados hover/pressionado nos átomos (fase 3)', severity: 'média' },
  { area: 'Componente', issue: 'Estado de erro só no formulário padrão do AEM', where: 'Home: 1 regra (:invalid)', today: 'Sem cor nem borda de erro', fix: '--vwp-color-feedback-error-*', severity: 'média' },
  { area: 'Forma', issue: 'Sem margem lateral comum entre telas', where: 'Todas; 0 px na Home e no DEF a 1024 px', today: '8 a 59 px no celular', fix: '--vwp-grid-margin (16 / 24 / 32)', severity: 'alta' },
  { area: 'Forma', issue: 'Rolagem horizontal a 1024 px', where: 'DEF', today: 'Conteúdo de 1200 px em tela de 1009', fix: '.vwp-container', severity: 'alta' },
  { area: 'Forma', issue: 'Dashboard mais largo que o conteúdo', where: 'Home, a 1280 e 1440 px', today: '1250 px, desalinhado', fix: '--vwp-size-content-max (1200)', severity: 'média' },
]
