import { BORDERS, RADII, SHADOWS } from '../../data/foundations'
import { Callout, CopyButton, Meta, OriginBadge, SectionTitle } from '../ui/Doc'

function TokenRow({ token, origin, children }: { token: string; origin: Parameters<typeof OriginBadge>[0]['origin']; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[12px]">{token}</span>
      <OriginBadge origin={origin} />
      <span className="ml-auto">
        <CopyButton text={`var(${token})`} label="var" />
      </span>
      <div className="w-full" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>
        {children}
      </div>
    </div>
  )
}

export function Radius() {
  return (
    <div>
      <SectionTitle
        title="Raio"
        description="Cinco raios para quatro tipos de forma, mais o cheio. Hoje o portal tem nove valores diferentes para as mesmas formas."
        meta={<Meta>{RADII.length} tokens</Meta>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {RADII.map((r) => (
          <div key={r.token} className="p-4" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}>
            <div className="mb-4 flex h-28 items-center justify-center" style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-sm)' }}>
              <div
                className="flex h-20 w-32 items-center justify-center font-mono text-[12px]"
                style={{ backgroundColor: 'var(--vwp-color-surface-default)', border: 'var(--vwp-border-strong)', borderRadius: `var(${r.token})` }}
              >
                {r.value === 9999 ? 'full' : `${r.value}px`}
              </div>
            </div>
            <TokenRow token={r.token} origin={r.origin}>
              {r.note}
              <br />
              <span className="font-mono" style={{ color: 'var(--vwp-color-text-secondary)' }}>
                Hoje: {r.found}
              </span>
            </TokenRow>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Borders() {
  return (
    <div>
      <SectionTitle
        title="Borda"
        description="Sempre 1 px, em três cores. Nos estilos computados aparecem como 0,8 px porque a tela de medição estava com zoom de 125%."
        meta={<Meta>{BORDERS.length} tokens</Meta>}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {BORDERS.map((b) => (
          <div key={b.token} className="p-4" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}>
            <div className="mb-4 flex h-24 items-center justify-center" style={{ border: `var(${b.token})`, borderRadius: 'var(--vwp-radius-md)' }}>
              <span className="font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
                {b.value}
              </span>
            </div>
            <TokenRow token={b.token} origin={b.origin}>
              {b.note}
            </TokenRow>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}>
        <div className="mb-4 flex gap-6" style={{ font: 'var(--vwp-type-body)', borderBottom: 'var(--vwp-border-subtle)' }}>
          <span className="pb-2" style={{ fontWeight: 700, color: 'var(--vwp-color-text-link)', borderBottom: 'var(--vwp-border-width-indicator) solid var(--vwp-color-border-strong)', marginBottom: -1 }}>
            Em andamento
          </span>
          <span className="pb-2" style={{ color: 'var(--vwp-color-text-link)' }}>
            Entregues
          </span>
        </div>
        <TokenRow token="--vwp-border-width-indicator" origin="consolidado">
          Sublinhado da aba ativa: 2 px em brand-primary, com texto em negrito. Medido como 1,6 px (2 px a 125% de zoom).
        </TokenRow>
      </div>
    </div>
  )
}

export function Shadows() {
  return (
    <div>
      <SectionTitle
        title="Sombra"
        description="O portal usa só duas sombras: uma leve para cards e uma forte para o que flutua sobre a página."
        meta={<Meta>{SHADOWS.length} tokens</Meta>}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {SHADOWS.map((s) => (
          <div key={s.token}>
            <div className="mb-4 flex h-44 items-center justify-center" style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-md)' }}>
              <div className="h-24 w-48" style={{ backgroundColor: 'var(--vwp-color-surface-default)', boxShadow: `var(${s.token})`, borderRadius: 'var(--vwp-radius-lg)' }} />
            </div>
            <TokenRow token={s.token} origin={s.origin}>
              {s.note}
              <br />
              <span className="font-mono" style={{ color: 'var(--vwp-color-text-secondary)' }}>
                {s.value}
              </span>
            </TokenRow>
          </div>
        ))}
      </div>
      <Callout>
        A sombra do card de oferta usa um tom arroxeado (rgba 14, 3, 32) e a do modal, preto. Ficaram como estão por
        serem quase imperceptíveis; se a marca pedir, as duas passam a usar o azul 950.
      </Callout>
    </div>
  )
}
