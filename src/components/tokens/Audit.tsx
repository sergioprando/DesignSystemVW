import { useState } from 'react'
import { AUDIT, type AuditItem, type Severity } from '../../data/audit'
import { Callout, Meta, SectionTitle, Table } from '../ui/Doc'

const SEVERITY_STYLE: Record<Severity, { bg: string; fg: string }> = {
  alta: { bg: 'var(--vwp-color-feedback-error-surface)', fg: 'var(--vwp-color-feedback-error-text)' },
  média: { bg: 'var(--vwp-color-feedback-warning-surface)', fg: 'var(--vwp-color-feedback-warning-text)' },
  baixa: { bg: 'var(--vwp-color-surface-subtle)', fg: 'var(--vwp-color-text-strong-muted)' },
}

const AREAS = ['Todas', 'Fonte', 'Cor', 'Tipografia', 'Forma', 'Componente', 'Acessibilidade'] as const

export function Audit() {
  const [area, setArea] = useState<(typeof AREAS)[number]>('Todas')
  const items = AUDIT.filter((a) => area === 'Todas' || a.area === area)
  const count = (s: Severity) => AUDIT.filter((a) => a.severity === s).length

  return (
    <div>
      <SectionTitle
        title="Auditoria do portal"
        description="As inconsistências encontradas no inventário de fundamentos visuais e o token ou decisão do sistema que resolve cada uma. A maioria vem de cada módulo ter seu próprio CSS, sem tokens compartilhados."
        meta={
          <Meta>
            {AUDIT.length} itens · {count('alta')} alta · {count('média')} média · {count('baixa')} baixa
          </Meta>
        }
      />

      <Callout>
        Fonte: leitura dos estilos computados de 6 telas a 1536 px (Home, Veículos para entrega, Detalhes, Sign&amp;Drive,
        DEF e Mercado de troca). Os itens de acessibilidade foram calculados aqui, com a fórmula de contraste da WCAG
        2.1.
      </Callout>

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
        {AREAS.map((a) => {
          const on = a === area
          const n = a === 'Todas' ? AUDIT.length : AUDIT.filter((x) => x.area === a).length
          return (
            <button
              key={a}
              type="button"
              onClick={() => setArea(a)}
              aria-pressed={on}
              className="px-3 py-1.5 transition"
              style={{
                fontFamily: 'inherit',
                font: 'var(--vwp-type-body-sm)',
                borderRadius: 'var(--vwp-radius-full)',
                border: on ? 'var(--vwp-border-strong)' : 'var(--vwp-border-default)',
                backgroundColor: on ? 'var(--vwp-color-surface-brand)' : 'var(--vwp-color-surface-default)',
                color: on ? 'var(--vwp-color-text-inverse)' : 'var(--vwp-color-text-link)',
              }}
            >
              {a} ({n})
            </button>
          )
        })}
      </div>

      <Table
        head={['Área', 'Problema', 'Onde', 'Hoje', 'No sistema', 'Prioridade']}
        rows={items.map((a: AuditItem) => [
          <span key="a" style={{ color: 'var(--vwp-color-text-secondary)' }}>{a.area}</span>,
          <strong key="i">{a.issue}</strong>,
          <span key="w" style={{ color: 'var(--vwp-color-text-strong-muted)' }}>{a.where}</span>,
          <span key="t" className="font-mono text-[12px]">{a.today}</span>,
          <span key="f" className="font-mono text-[12px]" style={{ color: 'var(--vwp-color-text-link)' }}>{a.fix}</span>,
          <span
            key="s"
            className="inline-flex px-2 py-0.5 text-[12px] whitespace-nowrap"
            style={{ borderRadius: 'var(--vwp-radius-xs)', backgroundColor: SEVERITY_STYLE[a.severity].bg, color: SEVERITY_STYLE[a.severity].fg }}
          >
            {a.severity}
          </span>,
        ])}
      />
    </div>
  )
}
