import { PRIMITIVE_RAMPS, SEMANTIC_GROUPS } from '../../data/colors'
import { RADII, SPACING, TEXT_STYLES } from '../../data/foundations'
import { AUDIT } from '../../data/audit'
import { ORIGIN_INFO, type Origin } from '../../data/origin'
import { CURRENT_PHASE, PHASES } from '../../data/navigation'
import { OriginBadge, SectionTitle, SubTitle } from '../ui/Doc'

function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="px-4 py-4" style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-lg)' }}>
      <p className="font-head m-0" style={{ font: 'var(--vwp-type-heading-lg)', color: 'var(--vwp-color-text-primary)' }}>
        {value}
      </p>
      <p className="m-0 mt-1" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>
        {label}
      </p>
    </div>
  )
}

const LAYERS = [
  { name: 'Fundamentos', example: 'cor, tipografia, espaço, raio, sombra', phase: 1 },
  { name: 'Átomos', example: 'botão, campo, chip, aba', phase: 3 },
  { name: 'Moléculas', example: 'busca, select com rótulo, breadcrumb', phase: 4 },
  { name: 'Organismos', example: 'header, card de veículo, modal', phase: 4 },
  { name: 'Templates', example: 'Home, lista, detalhes', phase: 5 },
]

export function Overview({ onNavigate }: { onNavigate: (id: string) => void }) {
  const primitives = PRIMITIVE_RAMPS.reduce((n, r) => n + r.steps.length, 0)
  const semantic = SEMANTIC_GROUPS.reduce((n, g) => n + g.tokens.length, 0)

  return (
    <div>
      <SectionTitle
        title="VW Pilot Design System"
        description="Documentação viva dos fundamentos e componentes do portal VW Pilot. Os valores foram lidos dos estilos computados do portal e consolidados em tokens; o que não existia no portal aparece marcado como proposto."
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat value={primitives} label="cores primitivas" />
        <Stat value={semantic} label="tokens semânticos de cor" />
        <Stat value={TEXT_STYLES.length} label="estilos de texto" />
        <Stat value={SPACING.length + RADII.length} label="tokens de espaço e raio" />
      </div>

      <SubTitle>Como o sistema está organizado</SubTitle>
      <p className="-mt-2 mb-5 max-w-3xl" style={{ font: 'var(--vwp-type-body)', color: 'var(--vwp-color-text-strong-muted)' }}>
        Atomic design: cada camada só é montada com peças da camada anterior. Os tokens têm duas camadas: os{' '}
        <strong>primitivos</strong> guardam os valores crus e os <strong>semânticos</strong> dão um papel a eles.
        Componentes só usam semânticos.
      </p>
      <ol className="m-0 grid list-none gap-2 p-0 md:grid-cols-5">
        {LAYERS.map((l, i) => {
          const done = l.phase <= CURRENT_PHASE
          return (
            <li
              key={l.name}
              className="px-4 py-4"
              style={{
                borderRadius: 'var(--vwp-radius-md)',
                backgroundColor: done ? 'var(--vwp-color-surface-brand)' : 'var(--vwp-color-surface-default)',
                color: done ? 'var(--vwp-color-text-inverse)' : 'var(--vwp-color-text-primary)',
                border: done ? 'var(--vwp-border-strong)' : 'var(--vwp-border-subtle)',
              }}
            >
              <p className="m-0 font-mono text-[11px] opacity-70">0{i + 1}</p>
              <p className="m-0 mt-1" style={{ font: 'var(--vwp-type-title)', fontSize: 18 }}>
                {l.name}
              </p>
              <p className="m-0 mt-1" style={{ font: 'var(--vwp-type-caption)', opacity: 0.8 }}>
                {l.example}
              </p>
            </li>
          )
        })}
      </ol>

      <SubTitle>Como ler a origem de cada valor</SubTitle>
      <div className="grid gap-3 md:grid-cols-3">
        {(Object.keys(ORIGIN_INFO) as Origin[]).map((o) => (
          <div key={o} className="px-4 py-4" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}>
            <OriginBadge origin={o} />
            <p className="m-0 mt-2" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-strong-muted)' }}>
              {ORIGIN_INFO[o].description}
            </p>
          </div>
        ))}
      </div>

      <SubTitle>Andamento</SubTitle>
      <div style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}>
        {PHASES.map((p, i) => {
          const state = p.n < CURRENT_PHASE ? 'concluída' : p.n === CURRENT_PHASE ? 'em revisão' : 'a fazer'
          return (
            <div key={p.n} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3" style={{ borderTop: i ? 'var(--vwp-border-subtle)' : undefined }}>
              <span className="font-mono text-[12px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
                Fase {p.n}
              </span>
              <span style={{ font: 'var(--vwp-type-body)', fontWeight: 700 }}>{p.name}</span>
              <span className="flex-1" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
                {p.what}
              </span>
              <span
                className="px-2 py-0.5 text-[12px]"
                style={{
                  borderRadius: 'var(--vwp-radius-xs)',
                  backgroundColor:
                    state === 'a fazer' ? 'var(--vwp-color-surface-muted)' : state === 'em revisão' ? 'var(--vwp-color-feedback-info-surface)' : 'var(--vwp-color-feedback-success-surface)',
                  color:
                    state === 'a fazer' ? 'var(--vwp-color-text-strong-muted)' : state === 'em revisão' ? 'var(--vwp-color-feedback-info-text)' : 'var(--vwp-color-feedback-success-text)',
                }}
              >
                {state}
              </span>
            </div>
          )
        })}
      </div>

      <SubTitle>Comece por aqui</SubTitle>
      <div className="grid gap-3 md:grid-cols-3">
        {[
          { id: 'audit', title: 'Auditoria do portal', text: `${AUDIT.length} inconsistências e o token que resolve cada uma.` },
          { id: 'colors-semantic', title: 'Cores semânticas', text: 'Os tokens que os componentes vão usar.' },
          { id: 'typography', title: 'Tipografia', text: '10 estilos no lugar de 11 tamanhos e 13 entrelinhas.' },
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onNavigate(c.id)}
            className="px-4 py-4 text-left transition hover:shadow-md"
            style={{
              fontFamily: 'inherit',
              border: 'var(--vwp-border-subtle)',
              borderRadius: 'var(--vwp-radius-md)',
              backgroundColor: 'var(--vwp-color-surface-default)',
              boxShadow: 'var(--vwp-shadow-sm)',
              color: 'var(--vwp-color-text-primary)',
            }}
          >
            <span className="block" style={{ font: 'var(--vwp-type-title)', fontSize: 18, color: 'var(--vwp-color-text-link)' }}>
              {c.title} →
            </span>
            <span className="mt-1 block" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
              {c.text}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
