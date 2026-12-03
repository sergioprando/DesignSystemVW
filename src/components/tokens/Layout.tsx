import { BREAKPOINTS, FIXED_SIZES, OFF_SCALE_SPACING, SPACING } from '../../data/foundations'
import { Callout, Code, CopyButton, Meta, OriginBadge, SectionTitle, SubTitle, Table } from '../ui/Doc'

export function Spacing() {
  const max = Math.max(...SPACING.map((s) => s.value))
  return (
    <div>
      <SectionTitle
        title="Espaçamento"
        description="Base de 4 px. Os tokens são nomeados pelo múltiplo: space-4 = 4 × 4 = 16 px. 16, 4 e 8 px respondem por cerca de dois terços dos paddings e margens da Home."
        meta={<Meta>{SPACING.length} tokens · base 4 px</Meta>}
      />

      <div style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}>
        {SPACING.map((s, i) => (
          <div key={s.token} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3" style={{ borderTop: i ? 'var(--vwp-border-subtle)' : undefined }}>
            <p className="m-0 w-32 font-mono text-[12px]">{s.token.replace('--vwp-', '')}</p>
            <p className="m-0 w-14 text-right font-mono text-[12px]">{s.value}px</p>
            <div className="hidden min-w-0 flex-1 sm:block">
              <div style={{ width: `${(s.value / max) * 100}%`, minWidth: 4, height: 16, backgroundColor: 'var(--vwp-color-brand-primary)', borderRadius: 2 }} />
            </div>
            <p className="m-0 w-full sm:w-64" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>
              {s.note}
              <span style={{ color: 'var(--vwp-color-text-secondary)' }}> · {s.count} ocorrências na Home</span>
            </p>
            <CopyButton text={`var(${s.token})`} label="var" />
          </div>
        ))}
      </div>

      <SubTitle>Valores fora da escala</SubTitle>
      <p className="-mt-2 mb-4 max-w-3xl" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
        Ajustes pontuais que existem hoje no portal e que a escala absorve.
      </p>
      <Table head={['Hoje no portal', 'Passa a ser']} rows={OFF_SCALE_SPACING.map((o) => [<span key="f" className="font-mono">{o.found}</span>, o.becomes])} />
    </div>
  )
}

export function Grid() {
  return (
    <div>
      <SectionTitle
        title="Grid e breakpoints"
        description="Conteúdo centralizado com largura útil de 1200 px. Em uma tela de 1536 px sobra uma margem de cerca de 160 px de cada lado."
        meta={<Meta>4 breakpoints · conteúdo 1200 px</Meta>}
      />

      <Callout tone="warning">
        <strong>Parcial.</strong> O inventário mediu só a 1536 px. Colunas, gutters e o layout abaixo de 768 px
        (celular) entram na fase 2, na captura de lacunas.
      </Callout>

      <SubTitle>Largura do conteúdo</SubTitle>
      <div className="px-3 py-4" style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-md)' }}>
        <div className="flex items-stretch gap-2">
          <div className="flex w-[12%] items-center justify-center font-mono text-[10px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
            ~160
          </div>
          <div className="flex h-24 flex-1 items-center justify-center font-mono text-[12px]" style={{ backgroundColor: 'var(--vwp-color-surface-default)', border: '1px dashed var(--vwp-color-border-strong)', borderRadius: 'var(--vwp-radius-sm)' }}>
            --vwp-size-content-max · 1200 px
          </div>
          <div className="flex w-[12%] items-center justify-center font-mono text-[10px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
            ~160
          </div>
        </div>
        <p className="m-0 mt-2 text-center font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
          viewport de 1536 px
        </p>
      </div>
      <p style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
        O Dashboard de entrega usa 1250 px hoje; passa a usar 1200 px como as demais telas.
      </p>

      <SubTitle>Breakpoints</SubTitle>
      <Table
        head={['Nome', 'A partir de', 'Origem', 'Observação']}
        rows={BREAKPOINTS.map((b) => [
          <span key="n" className="font-mono font-bold">{b.name}</span>,
          <span key="v" className="font-mono whitespace-nowrap">{b.value} px</span>,
          <OriginBadge key="o" origin={b.origin} />,
          b.note,
        ])}
      />
      <p style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
        CSS não aceita variáveis em media queries, então os valores vão escritos: <Code>@media (min-width: 1024px)</Code>.
        O breakpoint de 960 px aparece uma única vez nas folhas de estilo e não entrou.
      </p>
    </div>
  )
}

export function Sizes() {
  return (
    <div>
      <SectionTitle
        title="Medidas fixas"
        description="Alturas e larguras que se repetem em todas as telas. Fixá-las em tokens garante que campo, select e botão fiquem alinhados quando aparecem lado a lado."
        meta={<Meta>{FIXED_SIZES.length} tokens</Meta>}
      />

      <div className="mb-8 flex flex-wrap items-end gap-3 px-5 py-6" style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-md)' }}>
        <div className="flex items-center px-4" style={{ height: 'var(--vwp-size-search-height)', width: 260, border: 'var(--vwp-border-default)', borderRadius: 'var(--vwp-radius-md)', backgroundColor: 'var(--vwp-color-surface-default)', color: 'var(--vwp-color-text-disabled)', font: 'var(--vwp-type-body)' }}>
          Busca · 56
        </div>
        <div className="flex items-center px-4" style={{ height: 'var(--vwp-size-control-height)', width: 200, border: 'var(--vwp-border-default)', borderRadius: 'var(--vwp-radius-md)', backgroundColor: 'var(--vwp-color-surface-default)', color: 'var(--vwp-color-text-disabled)', font: 'var(--vwp-type-body)' }}>
          Select · 50
        </div>
        <div className="flex items-center px-8" style={{ height: 'var(--vwp-size-button-height)', backgroundColor: 'var(--vwp-color-brand-primary)', color: 'var(--vwp-color-text-inverse)', borderRadius: 'var(--vwp-radius-full)', font: 'var(--vwp-type-body)' }}>
          Botão · 44
        </div>
        <div className="flex items-center justify-center" style={{ height: 'var(--vwp-size-icon-button)', width: 'var(--vwp-size-icon-button)', backgroundColor: 'var(--vwp-color-interactive-default)', color: 'var(--vwp-color-text-inverse)', borderRadius: 'var(--vwp-radius-full)', font: 'var(--vwp-type-caption)' }}>
          44
        </div>
      </div>

      <Table
        head={['Token', 'Medida', 'Valor', 'Origem', 'Observação', '']}
        rows={FIXED_SIZES.map((s) => [
          <span key="t" className="font-mono text-[12px]">{s.token}</span>,
          s.label,
          <span key="v" className="font-mono whitespace-nowrap">{s.value} px</span>,
          <OriginBadge key="o" origin={s.origin} />,
          <span key="n" style={{ color: 'var(--vwp-color-text-strong-muted)' }}>{s.note}</span>,
          <CopyButton key="c" text={`var(${s.token})`} label="var" />,
        ])}
      />
    </div>
  )
}
