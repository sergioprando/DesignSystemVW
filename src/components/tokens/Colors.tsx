import { CONTRAST_PAIRS, PRIMITIVE_RAMPS, SEMANTIC_GROUPS } from '../../data/colors'
import { contrastRatio, formatRatio, needsBorder, readableTextOn } from '../../lib/color'
import { Callout, Code, CopyButton, Meta, OriginBadge, SectionTitle, SubTitle, Table } from '../ui/Doc'

function Swatch({ hex, size = 36 }: { hex: string; size?: number }) {
  return (
    <div
      className="shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: hex,
        borderRadius: 'var(--vwp-radius-sm)',
        boxShadow: needsBorder(hex) ? 'inset 0 0 0 1px var(--vwp-color-border-default)' : undefined,
      }}
    />
  )
}

export function PrimitiveColors() {
  const total = PRIMITIVE_RAMPS.reduce((n, r) => n + r.steps.length, 0)
  return (
    <div>
      <SectionTitle
        title="Cores primitivas"
        description="Os valores crus da paleta, com nome neutro. Nenhum componente usa um primitivo diretamente: tudo passa por um token semântico."
        meta={<Meta>{PRIMITIVE_RAMPS.length} famílias · {total} cores</Meta>}
      />

      <Callout>
        O portal usa 19 cores distintas fora das fotos. Seis delas eram quase idênticas a outra e foram{' '}
        <strong>consolidadas</strong>: a coluna "substitui" mostra o valor antigo que deixa de existir. As cores de
        feedback são <strong>propostas</strong>, porque o portal não tem nenhuma.
      </Callout>

      <div className="space-y-12">
        {PRIMITIVE_RAMPS.map((ramp) => (
          <section key={ramp.id}>
            <h2 className="m-0" style={{ font: 'var(--vwp-type-title)' }}>
              {ramp.name}
            </h2>
            <p className="mt-1 mb-4 max-w-2xl" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
              {ramp.description}
            </p>

            <div className="mb-4 flex overflow-hidden" style={{ borderRadius: 'var(--vwp-radius-md)' }}>
              {ramp.steps.map((s) => (
                <div
                  key={s.token}
                  className="flex h-20 flex-1 items-end justify-center pb-2"
                  style={{
                    backgroundColor: s.hex,
                    boxShadow: needsBorder(s.hex) ? 'inset 0 0 0 1px var(--vwp-color-border-subtle)' : undefined,
                  }}
                  title={`${s.token} · ${s.hex}`}
                >
                  <span className="font-mono text-[10px]" style={{ color: readableTextOn(s.hex) }}>
                    {s.token.replace('--vwp-', '')}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid gap-2 md:grid-cols-2">
              {ramp.steps.map((s) => (
                <div
                  key={s.token}
                  className="flex items-start gap-3 px-3 py-3"
                  style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}
                >
                  <Swatch hex={s.hex} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="m-0 font-mono text-[12px]">{s.token}</p>
                      <OriginBadge origin={s.origin} />
                    </div>
                    <p className="m-0 mt-0.5 font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
                      {s.hex}
                      {s.replaces && <> · substitui {s.replaces.join(', ')}</>}
                    </p>
                    <p className="m-0 mt-1" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>
                      {s.note}
                    </p>
                  </div>
                  <CopyButton text={`var(${s.token})`} label="var" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export function SemanticColors() {
  const total = SEMANTIC_GROUPS.reduce((n, g) => n + g.tokens.length, 0)
  return (
    <div>
      <SectionTitle
        title="Cores semânticas"
        description="Tokens com papel de uso. É a única camada que os componentes consomem: para mudar a cor de todos os textos secundários, muda-se um token."
        meta={<Meta>{SEMANTIC_GROUPS.length} grupos · {total} tokens</Meta>}
      />

      <SubTitle>Gradiente da marca</SubTitle>
      <div
        className="mb-2 flex h-32 items-end p-5"
        style={{ background: 'var(--vwp-color-brand-gradient)', borderRadius: 'var(--vwp-radius-lg)', color: 'var(--vwp-color-text-inverse)' }}
      >
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <span className="font-head" style={{ font: 'var(--vwp-type-heading-md)' }}>
            Veículos para entrega
          </span>
          <span className="ml-auto font-mono text-[11px] opacity-80">#00437A → #001E50</span>
        </div>
      </div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Code>--vwp-color-brand-gradient</Code>
        <OriginBadge origin="medido" />
        <CopyButton text="var(--vwp-color-brand-gradient)" label="var" />
      </div>
      <p className="mt-0" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
        Fundo do menu lateral ☰. Gradiente radial a partir do canto superior esquerdo.
      </p>

      {SEMANTIC_GROUPS.map((g) => (
        <section key={g.id}>
          <SubTitle>{g.name}</SubTitle>
          <p className="-mt-2 mb-4 max-w-2xl" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
            {g.description}
          </p>
          <Table
            head={['', 'Token', 'Aponta para', 'Uso', 'Origem', '']}
            rows={g.tokens.map((t) => [
              <Swatch key="s" hex={t.hex} size={28} />,
              <span key="t" className="font-mono text-[12px]">
                {t.token}
              </span>,
              <span key="r" className="font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
                {t.ref}
                <br />
                {t.hex}
              </span>,
              <span key="u" style={{ color: 'var(--vwp-color-text-strong-muted)' }}>
                {t.usage}
              </span>,
              <OriginBadge key="o" origin={t.origin} />,
              <CopyButton key="c" text={`var(${t.token})`} label="var" />,
            ])}
          />
        </section>
      ))}
    </div>
  )
}

function Verdict({ ratio, nonText }: { ratio: number; nonText?: boolean }) {
  const min = nonText ? 3 : 4.5
  const ok = ratio >= min
  return (
    <span
      className="inline-flex px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase"
      style={{
        borderRadius: 'var(--vwp-radius-xs)',
        backgroundColor: ok ? 'var(--vwp-color-feedback-success-surface)' : 'var(--vwp-color-feedback-error-surface)',
        color: ok ? 'var(--vwp-color-feedback-success-text)' : 'var(--vwp-color-feedback-error-text)',
      }}
    >
      {ok ? 'passa AA' : 'falha AA'}
    </span>
  )
}

export function ContrastColors() {
  const fails = CONTRAST_PAIRS.filter((p) => contrastRatio(p.fg, p.bg) < (p.where.includes('não-texto') ? 3 : 4.5))
  return (
    <div>
      <SectionTitle
        title="Contraste"
        description="Os pares de cor de texto e fundo que o portal usa hoje, com a razão de contraste calculada pela fórmula da WCAG 2.1. Texto comum precisa de 4,5:1; bordas de campos e ícones, de 3:1."
        meta={
          <Meta>
            {CONTRAST_PAIRS.length} pares · {fails.length} falham
          </Meta>
        }
      />

      <Callout tone="warning">
        {fails.length} combinações usadas no portal não atingem o mínimo AA. A correção de cada uma está na{' '}
        <strong>Auditoria do portal</strong> e será aplicada nos átomos (fase 3).
      </Callout>

      <div className="grid gap-3 md:grid-cols-2">
        {CONTRAST_PAIRS.map((p) => {
          const ratio = contrastRatio(p.fg, p.bg)
          const nonText = p.where.includes('não-texto')
          return (
            <div key={p.where} style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }} className="overflow-hidden">
              <div className="flex h-20 items-center justify-between px-5" style={{ backgroundColor: p.bg }}>
                {nonText ? (
                  <div
                    className="flex h-[50px] w-48 items-center px-4"
                    style={{ border: `1px solid ${p.fg}`, borderRadius: 'var(--vwp-radius-md)', color: 'var(--vwp-color-text-disabled)', font: 'var(--vwp-type-body-sm)' }}
                  >
                    Buscar chassi
                  </div>
                ) : (
                  <span style={{ color: p.fg, font: 'var(--vwp-type-body-lg)' }}>Aguardando preenchimento</span>
                )}
                <span className="font-head" style={{ color: p.fg, font: 'var(--vwp-type-heading-sm)' }}>
                  {formatRatio(ratio)}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 px-4 py-3" style={{ borderTop: 'var(--vwp-border-subtle)' }}>
                <span style={{ font: 'var(--vwp-type-body-sm)' }}>{p.where}</span>
                <span className="ml-auto">
                  <Verdict ratio={ratio} nonText={nonText} />
                </span>
                <p className="m-0 w-full font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
                  {p.fgToken} {p.fg} sobre {p.bgToken} {p.bg}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
