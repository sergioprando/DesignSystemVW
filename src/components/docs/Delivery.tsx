import { useState } from 'react'
import { Button } from '../atoms/Atoms'
import { Tabs } from '../patterns/Patterns'
import { TOKENS, TOKENS_CSS, download, toDTCG, toFlatJSON, toTailwind } from '../../lib/tokens'
import { Callout, Code, CopyButton, Meta, SectionTitle, SubTitle, Table } from '../ui/Doc'

/* ─── Exportar tokens ────────────────────────────────────── */

const FORMATS = [
  { id: 'css', label: 'CSS', file: 'vwp-tokens.css', type: 'text/css', get: () => TOKENS_CSS, use: 'Portal (AEM) e qualquer site. Importar no clientlib antes do CSS das páginas.' },
  { id: 'dtcg', label: 'Figma (Tokens Studio)', file: 'vwp-tokens.tokens.json', type: 'application/json', get: toDTCG, use: 'Formato W3C Design Tokens. No Figma: plugin Tokens Studio, Load from file. As referências entre tokens são mantidas.' },
  { id: 'flat', label: 'JSON simples', file: 'vwp-tokens.json', type: 'application/json', get: toFlatJSON, use: 'Valores finais, sem referências. Para apps nativos, e-mail marketing ou planilhas.' },
  { id: 'tw', label: 'Tailwind 4', file: 'vwp-tailwind-theme.css', type: 'text/css', get: toTailwind, use: 'Tema do Tailwind 4 apontando para as variáveis: bg-brand-primary, p-4, rounded-md…' },
]

export function ExportTokens() {
  const [tab, setTab] = useState('css')
  const f = FORMATS.find((x) => x.id === tab)!
  const text = f.get()
  const counts = TOKENS.reduce<Record<string, number>>((acc, t) => ((acc[t.type] = (acc[t.type] ?? 0) + 1), acc), {})
  return (
    <div>
      <SectionTitle
        title="Exportar tokens"
        description="Os tokens do sistema em quatro formatos, gerados direto do tokens.css. Mudou o CSS, mudam todos os arquivos: não existe cópia para manter em dia."
        meta={<Meta>{TOKENS.length} tokens</Meta>}
      />
      <Callout>
        {Object.entries(counts)
          .sort((a, b) => b[1] - a[1])
          .map(([k, n]) => `${n} ${k}`)
          .join(' · ')}
        . Os valores de grid que mudam por breakpoint saem no CSS com as media queries; nos JSON sai o valor do celular.
      </Callout>

      <Tabs label="Formato" items={FORMATS.map((x) => ({ id: x.id, label: x.label }))} value={tab} onChange={setTab} />
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button icon="arrow-right" onClick={() => download(f.file, text, f.type)}>
          Baixar {f.file}
        </Button>
        <CopyButton text={text} label="Copiar tudo" />
        <span style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-strong-muted)' }}>{f.use}</span>
      </div>
      <pre
        className="mt-4 max-h-[480px] overflow-auto p-4 font-mono text-[12px]"
        style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-md)' }}
      >
        {text}
      </pre>

      <SubTitle>Como usar no portal</SubTitle>
      <ol className="m-0 max-w-3xl list-decimal space-y-2 pl-5" style={{ font: 'var(--vwp-type-body)' }}>
        <li>
          Copie <Code>vwp-tokens.css</Code> e as fontes (<Code>public/fonts</Code>) para um clientlib do AEM, carregado em todas as
          páginas antes do CSS dos componentes.
        </li>
        <li>
          Troque valores fixos por variáveis, começando pelas cores fora da paleta (veja o <a href="#migration">guia de migração</a>
          ).
        </li>
        <li>
          Para os componentes, copie as classes de <Code>atoms.css</Code> e <Code>patterns.css</Code>: elas só dependem dos tokens.
        </li>
      </ol>
    </div>
  )
}

/* ─── Guia de migração ───────────────────────────────────── */

const COLOR_SWAPS: [string, string, string][] = [
  ['#000000 (texto)', '--vwp-color-text-body · #001E50', 'Todas'],
  ['#000E26 (títulos e números)', '--vwp-color-text-primary · #001E50', 'Home, Detalhes'],
  ['#F5F5F5 (hover de opção)', '--vwp-color-surface-hover · #F3F4F5', 'Home'],
  ['#C2CACF (borda de campo, 1,7:1)', '--vwp-color-border-input · #6A767D (4,7:1)', 'Todas'],
  ['#96A3A8 (texto do chip de DN, 2,0:1)', '--vwp-color-text-strong-muted · #3C484D (7,4:1)', 'Home, Lista'],
  ['#6A767D (cabeçalho da lista)', '--vwp-color-text-strong-muted · #3C484D', 'Lista'],
  ['#AAAAAA (placeholder da busca de DN)', '--vwp-color-text-secondary · #6A767D', 'Home, Lista'],
  ['#000000 (borda de foco removida)', '--vwp-focus-ring', 'Todas'],
]

const OTHER_SWAPS: [string, string][] = [
  ['Raio 10,38px (card de link)', '--vwp-radius-lg · 12px'],
  ['Raio 25px (botão do modal)', '--vwp-radius-full'],
  ['Arial (abas e textos do DEF)', '--vwp-font-family-text · VWText'],
  ['VWHead 14px (status na lista)', 'body.sm · VWText 14px'],
  ['Margens negativas no dashboard (-10px, -45px)', 'Grid de 12 colunas (.vwp-grid)'],
  ['Margem lateral própria de 35px (breadcrumb)', '.vwp-container'],
  ['outline: 0 em :focus', ':focus-visible com --vwp-focus-ring'],
]

const COMPONENTS: [string, string, string][] = [
  ['.button, .button.--secondary, .--tertiary', 'Botão', '1'],
  ['.input-group, .vwone-delivery-list__search-input', 'Campo de texto, Campo de busca', '1'],
  ['.vwone-dropdown, .dashboard-entrega__select-button, .vwone-delivery-list__filter__select-button', 'Select', '1'],
  ['.vehicle-delivery__status, .status-badge--*, …__item-group__status', 'Chip de status', '1'],
  ['.vwone-header, .vwone-header-upper-menu', 'Header, Menu lateral', '2'],
  ['.vwone-breadcrumb, .vwone-delivery-list__breadcrumb, .vwone-delivery-details__breadcrumb', 'Breadcrumb', '2'],
  ['.vwone-delivery-list-status-conteiner, .cmp-tabs', 'Grupo de abas', '2'],
  ['.dashboard-entrega__select-button-dn, …__select-box-dn', 'Select com rótulo flutuante', '2'],
  ['.vwone-delivery-list__view-button', 'Alternância lista/grade', '2'],
  ['.vehicle-delivery__card', 'Card de veículo', '2'],
  ['.vwone-links-list-cards', 'Card de link útil', '3'],
  ['.dashboard-entrega__card, __status-item, __barra-status', 'Card do dashboard, Item do dashboard', '3'],
  ['.modal, .vwone-negotiation__modal-alert', 'Modal', '3'],
  ['.vwone-delivery-list__list, __load-more-vehicles', 'Lista de veículos com filtros, Carregar mais', '3'],
]

const CHECKS = [
  'Nenhuma cor em hexadecimal no CSS das páginas, só var(--vwp-…).',
  'Todo elemento clicável mostra o anel de foco ao navegar com Tab.',
  'Botões de ícone têm aria-label (menu, agenda, perfil, copiar chassi, lista/grade).',
  'Campos com erro mostram a mensagem em texto e aria-invalid.',
  'A lista diz quantos filtros estão aplicados e quantos veículos faltam carregar.',
  'Telas conferidas em 375, 768, 1024 e 1440 px sem rolagem horizontal.',
  'Textos de menu com o nome certo (sem "Sinalize e dirija" ou "Cruz em T" da tradução automática).',
]

export function MigrationGuide() {
  return (
    <div>
      <SectionTitle
        title="Guia de migração"
        description="Como levar o portal de hoje para o design system sem reescrever tudo de uma vez: primeiro os tokens, depois os componentes, tela por tela."
        meta={<Meta>3 ondas</Meta>}
      />
      <Callout>
        Cada onda pode ir para produção sozinha. A ordem segue o impacto: tokens mudam o portal inteiro com pouco código; os componentes
        de prioridade 1 aparecem em todas as telas.
      </Callout>

      <SubTitle>Onda 1 · Tokens (1 a 2 sprints)</SubTitle>
      <p className="max-w-3xl" style={{ font: 'var(--vwp-type-body)' }}>
        Carregar <a href="#export">vwp-tokens.css</a> e as fontes num clientlib global e trocar os valores soltos. Cores fora da paleta:
      </p>
      <Table head={['Hoje no portal', 'Troca por', 'Telas']} rows={COLOR_SWAPS.map(([a, b, c]) => [<span key="a" className="font-mono text-[12px]">{a}</span>, <span key="b" className="font-mono text-[12px]">{b}</span>, c])} />
      <div className="mt-4">
        <Table head={['Outros valores', 'Troca por']} rows={OTHER_SWAPS.map(([a, b]) => [a, <span key="b" className="font-mono text-[12px]">{b}</span>])} />
      </div>

      <SubTitle>Ondas 2 e 3 · Componentes</SubTitle>
      <p className="max-w-3xl" style={{ font: 'var(--vwp-type-body)' }}>
        Hoje o portal tem várias classes para a mesma coisa. Cada linha abaixo vira um componente só. Prioridade 1 entra na onda 2; 2 e
        3 entram na onda 3.
      </p>
      <Table
        head={['Classes de hoje', 'Componente do sistema', 'Prioridade']}
        rows={COMPONENTS.map(([a, b, c]) => [<span key="a" className="font-mono text-[12px]">{a}</span>, <strong key="b">{b}</strong>, c])}
      />

      <SubTitle>Checklist de cada tela migrada</SubTitle>
      <ul className="m-0 max-w-3xl list-none space-y-2 p-0" style={{ font: 'var(--vwp-type-body)' }}>
        {CHECKS.map((c) => (
          <li key={c} className="flex gap-2">
            <span aria-hidden style={{ color: 'var(--vwp-color-status-done-bg)' }}>
              ☐
            </span>
            {c}
          </li>
        ))}
      </ul>

      <SubTitle>Onde ver cada tela pronta</SubTitle>
      <ul className="m-0 max-w-3xl list-disc space-y-1.5 pl-5" style={{ font: 'var(--vwp-type-body)' }}>
        <li>
          <a href="#tpl-home">Home</a>
        </li>
        <li>
          <a href="#tpl-list">Veículos para entrega</a>
        </li>
        <li>
          <a href="#tpl-details">Detalhes de entrega</a>
        </li>
      </ul>
    </div>
  )
}
