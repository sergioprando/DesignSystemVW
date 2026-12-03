import { useState, type ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { ALL_ITEMS, NAV_GROUPS } from '../../data/navigation'

export function AppShell({
  active,
  onSelect,
  children,
}: {
  active: string
  onSelect: (id: string) => void
  children: ReactNode
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const current = ALL_ITEMS.find((i) => i.id === active)
  const group = NAV_GROUPS.find((g) => g.items.some((i) => i.id === active))

  return (
    <div className="flex min-h-screen">
      <Sidebar active={active} onSelect={onSelect} open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className="sticky top-0 z-20 flex items-center gap-3 px-5 py-3 sm:px-10"
          style={{
            borderBottom: 'var(--vwp-border-subtle)',
            backgroundColor: 'var(--vwp-color-surface-default)',
          }}
        >
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            className="px-2 py-1 text-[14px] lg:hidden"
            style={{
              border: 'var(--vwp-border-default)',
              borderRadius: 'var(--vwp-radius-sm)',
              background: 'none',
              color: 'var(--vwp-color-text-primary)',
            }}
          >
            ☰
          </button>
          <p className="m-0 truncate" style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>
            {group?.label} <span aria-hidden>•</span>{' '}
            <span style={{ color: 'var(--vwp-color-text-primary)' }}>{current?.label}</span>
          </p>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-10">{children}</main>

        <footer
          className="px-5 py-6 sm:px-10"
          style={{
            borderTop: 'var(--vwp-border-subtle)',
            font: 'var(--vwp-type-caption)',
            color: 'var(--vwp-color-text-secondary)',
          }}
        >
          Valores lidos do portal VW Pilot (pilot.vw.com.br) em 03/12/2026, a 1536 px, nas telas Home, Veículos para
          entrega, Detalhes, Sign&amp;Drive, DEF e Mercado de troca. Projeto de estudo de UX, sem vínculo oficial com a
          Volkswagen.
        </footer>
      </div>
    </div>
  )
}
