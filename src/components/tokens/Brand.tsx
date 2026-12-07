import { useState } from 'react'
import { ICONS } from '../../data/icons'
import { Icon, VWLogo } from '../atoms/Atoms'
import { Callout, Code, CopyButton, Meta, OriginBadge, SectionTitle, SubTitle, Table } from '../ui/Doc'

export function Logo() {
  return (
    <div>
      <SectionTitle
        title="Logo"
        description="O logo Volkswagen aparece centralizado no header, sobre uma linha horizontal que atravessa a tela. É o único elemento de marca fixo em todas as páginas."
        meta={<Meta>1 versão · SVG</Meta>}
      />
      <Callout>
        SVG extraído do header do portal em 07/12/2026 (viewBox 24 × 24, desenhado em <Code>currentColor</Code>). O
        portal usa só a versão azul sobre branco; a versão branca sobre azul é a do menu lateral.
      </Callout>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex h-56 items-center justify-center" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-lg)', color: 'var(--vwp-color-brand-primary)' }}>
          <VWLogo size={120} />
        </div>
        <div className="flex h-56 items-center justify-center" style={{ background: 'var(--vwp-color-brand-gradient)', borderRadius: 'var(--vwp-radius-lg)', color: 'var(--vwp-white)' }}>
          <VWLogo size={120} />
        </div>
      </div>

      <SubTitle>No header</SubTitle>
      <div className="relative flex items-center justify-center overflow-hidden" style={{ height: 'var(--vwp-size-header-height)', border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)', color: 'var(--vwp-color-brand-primary)' }}>
        <div className="absolute inset-x-0 top-1/2 h-px" style={{ backgroundColor: 'var(--vwp-color-brand-primary)' }} />
        <span className="relative px-4" style={{ backgroundColor: 'var(--vwp-color-surface-default)' }}>
          <VWLogo size={48} />
        </span>
        <span className="absolute left-6 top-1/2 -translate-y-1/2">
          <Icon name="menu" size={24} />
        </span>
        <span className="absolute right-6 top-1/2 flex -translate-y-1/2 gap-4">
          <Icon name="calendar" size={22} />
          <Icon name="user" size={24} />
        </span>
      </div>

      <SubTitle>Regras</SubTitle>
      <Table
        head={['Regra', 'Valor', 'Origem']}
        rows={[
          ['Tamanho no header', '48 × 48px (desktop), 40px no celular', <OriginBadge key="o" origin="medido" />],
          ['Área de respiro', '16px de cada lado, interrompendo a linha', <OriginBadge key="o" origin="medido" />],
          ['Cores', 'brand-primary #001E50 sobre branco; branco sobre o gradiente', <OriginBadge key="o" origin="medido" />],
          ['Tamanho mínimo', '24px', <OriginBadge key="o" origin="proposto" />],
          ['Não fazer', 'distorcer, contornar, aplicar sombra ou usar sobre foto sem contraste', <OriginBadge key="o" origin="proposto" />],
        ]}
      />
    </div>
  )
}

export function Icons() {
  const [q, setQ] = useState('')
  const list = ICONS.filter((i) => (i.name + ' ' + i.label).toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <SectionTitle
        title="Ícones"
        description="Os ícones que o portal usa, extraídos das telas e normalizados: cada um herda a cor do texto e pode ser desenhado em qualquer tamanho. Traço fino, cantos arredondados, como o estilo da marca."
        meta={<Meta>{ICONS.length} ícones</Meta>}
      />
      <Callout>
        O portal tinha 61 SVGs diferentes em 7 telas, vários repetidos com desenhos diferentes (3 lupas, 3 calendários, 4
        setas para a direita) e 12 só do Sign&amp;Drive (biblioteca VWFS). Aqui fica um ícone por ideia. Tamanhos
        padrão: <strong>24 px</strong> em botões de ícone, <strong>20 px</strong> em botões e campos,{' '}
        <strong>12 px</strong> em chips.
      </Callout>

      <div className="mb-4 max-w-sm">
        <div className="vwp-field vwp-field--lead">
          <input id="icon-q" className="vwp-field__control" placeholder=" " value={q} onChange={(e) => setQ(e.target.value)} />
          <label htmlFor="icon-q" className="vwp-field__label">
            Buscar ícone
          </label>
          <span className="vwp-field__icon">
            <Icon name="search" size={20} />
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {list.map((i) => (
          <div key={i.name} className="flex flex-col items-center gap-2 px-2 py-4 text-center" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)', color: 'var(--vwp-color-brand-primary)' }}>
            <Icon name={i.name} size={28} />
            <span className="font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-primary)' }}>
              {i.name}
            </span>
            <span style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-secondary)' }}>{i.label}</span>
            <CopyButton text={`<Icon name="${i.name}" />`} label="copiar" />
          </div>
        ))}
        {list.length === 0 && <p style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>Nenhum ícone com esse nome.</p>}
      </div>

      <SubTitle>Tamanhos</SubTitle>
      <div className="flex flex-wrap items-end gap-8 px-6 py-6" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)', color: 'var(--vwp-color-brand-primary)' }}>
        {[12, 16, 20, 24, 32].map((s) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <Icon name="calendar" size={s} />
            <span className="font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
              {s}px
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
