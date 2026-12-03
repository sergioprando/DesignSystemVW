import { NAV_GROUPS, type NavStatus } from '../../data/navigation'

function StatusDot({ status }: { status: NavStatus }) {
  if (status === 'ready') return null
  return (
    <span
      className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full"
      style={{
        backgroundColor: status === 'partial' ? 'var(--vwp-cyan-400)' : 'rgba(255,255,255,0.3)',
      }}
      title={status === 'partial' ? 'Parcial: faltam valores a medir' : 'Próximas fases'}
    />
  )
}

/**
 * Menu lateral da documentação. Reaproveita a linguagem do menu ☰ do portal:
 * gradiente radial da marca com texto branco.
 */
export function Sidebar({
  active,
  onSelect,
  open,
  onClose,
}: {
  active: string
  onSelect: (id: string) => void
  open: boolean
  onClose: () => void
}) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`vwp-scrollbar fixed inset-y-0 left-0 z-40 w-[272px] shrink-0 overflow-y-auto transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: 'var(--vwp-color-brand-gradient)', color: 'var(--vwp-color-text-inverse)' }}
      >
        <div className="px-6 pt-7 pb-6">
          <p className="font-head m-0" style={{ font: 'var(--vwp-type-heading-sm)', fontWeight: 300 }}>
            VW Pilot
          </p>
          <p className="m-0 mt-0.5 text-[12px] opacity-70">Design System · v0.1</p>
        </div>

        <nav className="px-3 pb-10" aria-label="Seções">
          {NAV_GROUPS.map((group) => (
            <div key={group.id} className="mb-5">
              <p className="mb-1 px-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-60">
                {group.label}
              </p>
              <ul className="m-0 list-none p-0">
                {group.items.map((item) => {
                  const isActive = item.id === active
                  const isSoon = item.status === 'soon'
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelect(item.id)
                          onClose()
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className="flex w-full items-center gap-2 border-0 px-3 py-1.5 text-left text-[14px] transition hover:bg-white/10"
                        style={{
                          fontFamily: 'inherit',
                          borderRadius: 'var(--vwp-radius-sm)',
                          backgroundColor: isActive ? 'rgba(255,255,255,0.14)' : 'transparent',
                          color: 'var(--vwp-color-text-inverse)',
                          opacity: isSoon && !isActive ? 0.55 : 1,
                          fontWeight: isActive ? 700 : 400,
                        }}
                      >
                        <span className="truncate">{item.label}</span>
                        <StatusDot status={item.status} />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}

          <div className="mx-3 mt-6 space-y-1.5 text-[11px] opacity-75">
            <p className="m-0 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--vwp-cyan-400)' }} />
              parcial: faltam valores a medir
            </p>
            <p className="m-0 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.3)' }} />
              próximas fases
            </p>
          </div>
        </nav>
      </aside>
    </>
  )
}
