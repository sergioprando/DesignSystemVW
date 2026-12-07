import { BREAKPOINTS, FIXED_SIZES, GRID_FINDINGS, GRID_SPEC, MEASURED_MARGINS, OFF_SCALE_SPACING, SPACING } from '../../data/foundations'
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

function GridPreview({ cols, gutter, margin, label }: { cols: number; gutter: number; margin: number; label: string }) {
  return (
    <div>
      <p className="m-0 mb-2" style={{ font: 'var(--vwp-type-body-sm)', fontWeight: 700 }}>
        {label}
      </p>
      <div
        className="flex h-28"
        style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-sm)', paddingInline: margin / 2, gap: gutter / 2 }}
      >
        {Array.from({ length: cols }, (_, i) => (
          <div key={i} className="flex-1" style={{ backgroundColor: 'color-mix(in srgb, var(--vwp-color-interactive-default) 18%, transparent)' }} />
        ))}
      </div>
      <p className="m-0 mt-1.5 font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
        {cols} col · gutter {gutter} · margem {margin}
      </p>
    </div>
  )
}

export function Grid() {
  return (
    <div>
      <SectionTitle
        title="Grid e breakpoints"
        description="Grid de 4, 8 e 12 colunas, mobile first. O conteúdo vai até 1200 px e fica centralizado; abaixo disso, a margem lateral fixa do breakpoint garante que nada encoste na borda."
        meta={<Meta>5 breakpoints · 4 / 8 / 12 colunas</Meta>}
      />

      <Callout>
        Medido no portal em 07/12/2026, nas 6 telas, a 375, 768, 1024, 1280, 1440 e 1920 px. A VW não tem um grid
        documentado, então as colunas, gutters e margens abaixo são <strong>propostos</strong> a partir do que as
        telas mais consistentes já fazem, e passam a ser a referência para o Figma.
      </Callout>

      <div className="grid gap-6 md:grid-cols-3">
        <GridPreview cols={4} gutter={16} margin={16} label="Celular · xs" />
        <GridPreview cols={8} gutter={24} margin={24} label="Tablet · sm" />
        <GridPreview cols={12} gutter={24} margin={32} label="Desktop · md e acima" />
      </div>

      <SubTitle>Especificação</SubTitle>
      <Table
        head={['Faixa', 'Colunas', 'Gutter', 'Margem lateral', 'Largura máx.', 'Exemplo']}
        rows={GRID_SPEC.map((g) => [
          <span key="r" className="font-mono text-[12px] whitespace-nowrap">{g.range}</span>,
          <span key="c" className="font-mono">{g.columns}</span>,
          <span key="g" className="font-mono whitespace-nowrap">{g.gutter} px</span>,
          <span key="m" className="font-mono whitespace-nowrap">{typeof g.margin === 'number' ? `${g.margin} px` : g.margin}</span>,
          <span key="x" className="font-mono whitespace-nowrap">{g.max}</span>,
          <span key="e" style={{ color: 'var(--vwp-color-text-strong-muted)' }}>{g.example}</span>,
        ])}
      />

      <SubTitle>Como usar</SubTitle>
      <p className="-mt-2 mb-3 max-w-3xl" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
        Os tokens <Code>--vwp-grid-columns</Code>, <Code>--vwp-grid-gutter</Code> e <Code>--vwp-grid-margin</Code> mudam
        sozinhos em cada breakpoint. Duas classes prontas fazem o resto:
      </p>
      <pre className="m-0 overflow-x-auto p-4 font-mono text-[12px]" style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-md)' }}>{`<div class="vwp-container">        <!-- até 1200 px, centralizado, margem do breakpoint -->
  <div class="vwp-grid">           <!-- 4 / 8 / 12 colunas -->
    <article style="grid-column: span 4">Card de veículo</article>
  </div>
</div>`}</pre>
      <p style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
        Card de veículo: 4 de 4 colunas no celular, 4 de 8 no tablet (2 por linha) e 4 de 12 no desktop (3 por linha),
        o que dá 384 px, perto dos 389 px de hoje, com espaçamento regular.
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

      <SubTitle>Como o portal está hoje</SubTitle>
      <p className="-mt-2 mb-4 max-w-3xl" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
        Margem lateral do título de cada tela, em px. ⚠ marca conteúdo encostado na borda ou fora de lugar.
      </p>
      <Table
        head={['Tela', '375 px', '768 px', '1024 px', '1440 px']}
        rows={MEASURED_MARGINS.map((m) => [
          <strong key="p">{m.page}</strong>,
          <span key="a" className="font-mono">{m.m375}</span>,
          <span key="b" className="font-mono">{m.m768}</span>,
          <span key="c" className="font-mono">{m.m1024}</span>,
          <span key="d" className="font-mono">{m.m1440}</span>,
        ])}
      />
      <ul className="m-0 mt-6 max-w-3xl list-disc space-y-2 pl-5" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-strong-muted)' }}>
        {GRID_FINDINGS.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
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
