import { useState, type ReactNode } from 'react'
import { ORIGIN_INFO, type Origin } from '../../data/origin'

export function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  function copy() {
    navigator.clipboard?.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }
  return (
    <button
      type="button"
      onClick={copy}
      title={`Copiar ${text}`}
      aria-label={`Copiar ${text}`}
      className="shrink-0 border px-2 py-1 font-mono text-[11px] transition"
      style={{
        borderColor: 'var(--vwp-color-border-default)',
        borderRadius: 'var(--vwp-radius-xs)',
        color: copied ? 'var(--vwp-color-interactive-default)' : 'var(--vwp-color-text-secondary)',
        backgroundColor: 'var(--vwp-color-surface-default)',
      }}
    >
      {copied ? '✓ copiado' : (label ?? 'Copiar')}
    </button>
  )
}

export function SectionTitle({
  title,
  description,
  meta,
}: {
  title: string
  description?: ReactNode
  meta?: ReactNode
}) {
  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h1 className="font-head m-0" style={{ font: 'var(--vwp-type-heading-lg)' }}>
          {title}
        </h1>
        {meta}
      </div>
      {description && (
        <p
          className="mt-3 mb-0 max-w-3xl"
          style={{ font: 'var(--vwp-type-body)', color: 'var(--vwp-color-text-secondary)' }}
        >
          {description}
        </p>
      )}
      <div className="mt-6 h-px" style={{ backgroundColor: 'var(--vwp-color-border-subtle)' }} />
    </div>
  )
}

export function Meta({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[12px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
      {children}
    </span>
  )
}

export function SubTitle({ children }: { children: ReactNode }) {
  return (
    <h2
      className="mt-12 mb-4"
      style={{ font: 'var(--vwp-type-title)', color: 'var(--vwp-color-text-primary)' }}
    >
      {children}
    </h2>
  )
}

export function Callout({ children, tone = 'info' }: { children: ReactNode; tone?: 'info' | 'warning' }) {
  const color =
    tone === 'warning' ? 'var(--vwp-color-feedback-warning-text)' : 'var(--vwp-color-interactive-brand)'
  const bg =
    tone === 'warning' ? 'var(--vwp-color-feedback-warning-surface)' : 'var(--vwp-color-surface-muted)'
  return (
    <div
      className="mb-8 border-l-2 px-4 py-3"
      style={{
        borderLeftColor: color,
        backgroundColor: bg,
        borderRadius: 'var(--vwp-radius-xs)',
        font: 'var(--vwp-type-body-sm)',
        color: 'var(--vwp-color-text-strong-muted)',
      }}
    >
      {children}
    </div>
  )
}

const ORIGIN_STYLE: Record<Origin, { bg: string; fg: string }> = {
  medido: { bg: 'var(--vwp-color-surface-subtle)', fg: 'var(--vwp-color-text-primary)' },
  consolidado: { bg: 'var(--vwp-color-feedback-info-surface)', fg: 'var(--vwp-color-feedback-info-text)' },
  proposto: { bg: 'var(--vwp-color-feedback-warning-surface)', fg: 'var(--vwp-color-feedback-warning-text)' },
}

/** Selo de origem do valor: medido no portal, consolidado ou proposto. */
export function OriginBadge({ origin }: { origin: Origin }) {
  const s = ORIGIN_STYLE[origin]
  return (
    <span
      title={ORIGIN_INFO[origin].description}
      className="inline-flex shrink-0 items-center px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider"
      style={{ backgroundColor: s.bg, color: s.fg, borderRadius: 'var(--vwp-radius-xs)' }}
    >
      {ORIGIN_INFO[origin].label}
    </span>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={className}
      style={{
        border: 'var(--vwp-border-subtle)',
        borderRadius: 'var(--vwp-radius-md)',
        backgroundColor: 'var(--vwp-color-surface-default)',
      }}
    >
      {children}
    </div>
  )
}

/** Tabela simples no padrão da documentação. */
export function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div
      className="overflow-x-auto"
      style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}
    >
      <table className="w-full border-collapse text-left" style={{ font: 'var(--vwp-type-body-sm)' }}>
        <thead>
          <tr style={{ backgroundColor: 'var(--vwp-color-surface-muted)' }}>
            {head.map((h, i) => (
              <th
                key={i}
                className="px-4 py-2.5 whitespace-nowrap"
                style={{ font: 'var(--vwp-type-caption)', fontWeight: 700, color: 'var(--vwp-color-text-strong-muted)' }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ borderTop: 'var(--vwp-border-subtle)' }}>
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3 align-top">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code
      className="font-mono text-[12px] px-1 py-0.5"
      style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-xs)' }}
    >
      {children}
    </code>
  )
}
