import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Button, Choice, CodeChip, Icon, IconButton, Link, Select, StatusChip, Tab, VWLogo } from '../atoms/Atoms'
import { DASH_COLORS, GLOBAL_CATEGORIES, MENU_LINKS, SAMPLE_VEHICLES, type Vehicle } from '../../data/patterns'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/* ═══ MOLÉCULAS ═══════════════════════════════════════════ */

/** Campo de busca: campo de texto + lupa à esquerda + botão de limpar quando há texto. */
export function SearchField({
  label = 'Pesquise por nome, CPF, modelo ou chassi',
  value,
  onChange,
  state,
}: {
  label?: string
  value?: string
  onChange?: (v: string) => void
  state?: string
}) {
  const id = useId()
  const [inner, setInner] = useState('')
  const v = value ?? inner
  const set = (s: string) => {
    setInner(s)
    onChange?.(s)
  }
  const ref = useRef<HTMLInputElement>(null)
  return (
    <div className={cx('vwp-search vwp-field vwp-field--lead', state)} role="search">
      <input ref={ref} id={id} type="search" className="vwp-field__control" placeholder=" " value={v} onChange={(e) => set(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && set('')} />
      <label htmlFor={id} className="vwp-field__label">
        {label}
      </label>
      <span className="vwp-field__icon">
        <Icon name="search" size={20} />
      </span>
      {v && (
        <button
          type="button"
          className="vwp-search__clear"
          aria-label="Limpar busca"
          onClick={() => {
            set('')
            ref.current?.focus()
          }}
        >
          <Icon name="clear" size={20} />
        </button>
      )}
    </div>
  )
}

/** Select múltiplo com rótulo flutuante, busca interna e contador "+N" (filtro de DN). */
export function MultiSelect({
  label,
  options,
  value,
  onChange,
  searchable = true,
  openByDefault,
  allLabel = 'Todos',
}: {
  label: string
  options: string[]
  value?: string[]
  onChange?: (v: string[]) => void
  searchable?: boolean
  openByDefault?: boolean
  allLabel?: string
}) {
  const [open, setOpen] = useState(!!openByDefault)
  const [inner, setInner] = useState<string[]>([])
  const [q, setQ] = useState('')
  const sel = value ?? inner
  const id = useId()
  const toggle = (o: string) => {
    const next = sel.includes(o) ? sel.filter((x) => x !== o) : [...sel, o]
    setInner(next)
    onChange?.(next)
  }
  const shown = options.filter((o) => o.toLowerCase().includes(q.toLowerCase()))
  return (
    <div
      className="vwp-field vwp-select vwp-field--icon is-filled"
      onBlur={(e) => !openByDefault && !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button type="button" id={id} className="vwp-field__control" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="vwp-multi__value">
          <span>{sel.length === 0 ? allLabel : sel[0]}</span>
          {sel.length > 1 && (
            <span className="vwp-multi__more" aria-label={`e mais ${sel.length - 1}`}>
              +{sel.length - 1}
            </span>
          )}
        </span>
      </button>
      <label htmlFor={id} className="vwp-field__label">
        {label}
      </label>
      <span className="vwp-field__icon" style={{ transform: `translateY(-50%) rotate(${open ? 180 : 0}deg)`, transition: 'transform .15s' }}>
        <Icon name="chevron-down" size={20} />
      </span>
      {open && (
        <div className={cx('vwp-select__menu vwp-multi__menu', openByDefault && 'is-static')} role="listbox" aria-multiselectable aria-labelledby={id}>
          {searchable && (
            <div className="vwp-multi__filter">
              <Icon name="search" size={16} />
              <input aria-label={`Buscar ${label}`} placeholder={`Buscar ${label}`} value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
          )}
          {shown.map((o) => (
            <Choice key={o} label={o} checked={sel.includes(o)} onChange={() => toggle(o)} />
          ))}
          {shown.length === 0 && <p className="vwp-multi__filter" style={{ border: 0, margin: 0 }}>Nada encontrado.</p>}
        </div>
      )}
    </div>
  )
}

/** Grupo de abas com contador e navegação por setas. */
export function Tabs({ items, value, onChange, label }: { items: { id: string; label: string; count?: number }[]; value: string; onChange: (id: string) => void; label: string }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  function onKey(e: KeyboardEvent, i: number) {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    const n = (i + d + items.length) % items.length
    refs.current[n]?.focus()
    onChange(items[n].id)
  }
  return (
    <div className="vwp-tablist" role="tablist" aria-label={label}>
      {items.map((t, i) => (
        <Tab
          key={t.id}
          ref={(el) => {
            refs.current[i] = el
          }}
          selected={t.id === value}
          tabIndex={t.id === value ? 0 : -1}
          onClick={() => onChange(t.id)}
          onKeyDown={(e) => onKey(e, i)}
        >
          {t.label}
          {t.count !== undefined && <span className="vwp-tabs__count"> ({t.count})</span>}
        </Tab>
      ))}
    </div>
  )
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Você está em">
      <ol className="vwp-breadcrumb">
        {items.map((it, i) => {
          const last = i === items.length - 1
          return (
            <li key={it.label}>
              {last ? (
                <span aria-current="page">{it.label}</span>
              ) : (
                <a href={it.href ?? '#'} onClick={(e) => e.preventDefault()}>
                  {it.label}
                </a>
              )}
              {!last && <Icon name="breadcrumb-separator" size={12} />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export type ViewMode = 'list' | 'grid'

export function ViewToggle({ value, onChange }: { value: ViewMode; onChange: (v: ViewMode) => void }) {
  return (
    <div className="vwp-view-toggle" role="group" aria-label="Modo de exibição">
      <IconButton icon="view-list" label="Ver em lista" selected={value === 'list'} onClick={() => onChange('list')} />
      <IconButton icon="view-grid" label="Ver em grade" selected={value === 'grid'} onClick={() => onChange('grid')} />
    </div>
  )
}

export function DashboardItem({ label, value, pct, color }: { label: string; value: number; pct?: number; color?: string }) {
  return (
    <div className="vwp-dash-item">
      <span className="vwp-dash-item__label">
        {color && <span className="vwp-dash-item__dot" style={{ background: color }} aria-hidden />}
        {label}
      </span>
      <span className="vwp-dash-item__value">{value}</span>
      {pct !== undefined && <span className="vwp-dash-item__pct">{pct}%</span>}
    </div>
  )
}

export function LoadMore({ shown, total, loading, onClick }: { shown: number; total: number; loading?: boolean; onClick?: () => void }) {
  const done = shown >= total
  return (
    <div className="vwp-load-more">
      <p className="vwp-load-more__count" aria-live="polite">
        Mostrando {Math.min(shown, total)} de {total} veículos
      </p>
      <div className="vwp-load-more__bar" aria-hidden>
        <span style={{ width: `${Math.min(100, (shown / Math.max(total, 1)) * 100)}%` }} />
      </div>
      {!done && (
        <Button variant="secondary" loading={loading} onClick={onClick}>
          Carregar mais veículos
        </Button>
      )}
    </div>
  )
}

/* ═══ ORGANISMOS ══════════════════════════════════════════ */

export function Header({ onMenu }: { onMenu?: () => void }) {
  return (
    <header className="vwp-header">
      <div className="vwp-header__bar">
        <IconButton icon="menu" label="Abrir menu" ghost onClick={onMenu} />
        <div className="vwp-header__actions">
          <IconButton icon="calendar" label="Agenda" ghost />
          <IconButton icon="user" label="Perfil" ghost />
        </div>
      </div>
      <div className="vwp-header__divider">
        <a className="vwp-header__logo" href="#" onClick={(e) => e.preventDefault()} aria-label="VW Pilot, página inicial">
          <VWLogo size={48} />
        </a>
      </div>
    </header>
  )
}


export function SideMenu({ current, onClose, overlay }: { current?: string; onClose?: () => void; overlay?: boolean }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!overlay) return
    closeRef.current?.focus()
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [overlay, onClose])
  return (
    <div className={cx('vwp-side-menu', overlay && 'vwp-side-menu--overlay')} role={overlay ? 'dialog' : undefined} aria-modal={overlay || undefined} aria-label="Menu principal">
      <button ref={closeRef} type="button" className="vwp-side-menu__close" onClick={onClose}>
        <Icon name="close" size={16} />
        Fechar
      </button>
      <nav aria-label="Seções do portal">
        <ul className="vwp-side-menu__nav">
          {MENU_LINKS.map((l) => (
            <li key={l}>
              <a className="vwp-side-menu__link" href="#" onClick={(e) => e.preventDefault()} aria-current={l === current ? 'page' : undefined}>
                {l}
                <Icon name="arrow-right" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="vwp-side-menu__aux">
        <li>
          <a href="#" onClick={(e) => e.preventDefault()}>
            <Icon name="home" size={20} /> Início
          </a>
        </li>
        <li>
          <a href="#" onClick={(e) => e.preventDefault()}>
            <Icon name="mail" size={20} /> Fale conosco
          </a>
        </li>
        <li>
          <a href="#" onClick={(e) => e.preventDefault()}>
            <Icon name="logout" size={20} /> Sair
          </a>
        </li>
      </ul>
    </div>
  )
}


export function Chassis({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <span className="vwp-chassis">
      <span className="font-mono">{value}</span>
      <button
        type="button"
        aria-label={copied ? 'Chassi copiado' : `Copiar chassi ${value}`}
        title={copied ? 'Copiado' : 'Copiar chassi'}
        onClick={() => {
          navigator.clipboard?.writeText(value).catch(() => {})
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        }}
      >
        <Icon name={copied ? 'check-circle' : 'copy'} size={16} />
      </button>
    </span>
  )
}

export function VehicleCard({ v, state }: { v: Vehicle; state?: string }) {
  return (
    <article className={cx('vwp-vehicle-card', state)} aria-label={`${v.model}, ${v.owner}`}>
      <div className="vwp-vehicle-card__tags">
        <StatusChip tone={v.tone}>{v.status}</StatusChip>
        <CodeChip>DN {v.dn}</CodeChip>
      </div>
      <h3 className="vwp-vehicle-card__model">{v.model}</h3>
      <p className="vwp-vehicle-card__owner">{v.owner}</p>
      <div className="mt-2">
        <Chassis value={v.chassis} />
      </div>
      <p className="vwp-vehicle-card__meta mt-2">Faturado em {v.invoiced}</p>
      <div className="vwp-vehicle-card__footer">
        <Link>Ver detalhes</Link>
      </div>
    </article>
  )
}

export function LinkCard({ title, description, state, href = '#' }: { title: string; description?: string; state?: string; href?: string }) {
  return (
    <a className={cx('vwp-link-card', state)} href={href} target="_blank" rel="noreferrer" onClick={(e) => href === '#' && e.preventDefault()}>
      <span className="vwp-link-card__icon" aria-hidden>
        <Icon name="arrow-right" size={24} />
      </span>
      <p className="vwp-link-card__title">{title}</p>
      {description && <p className="vwp-link-card__desc">{description}</p>}
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  )
}

export function KpiCard({ value, label }: { value: number; label: string }) {
  return (
    <div className="vwp-kpi">
      <span className="vwp-kpi__value">{value}</span>
      <span className="vwp-kpi__label">{label}</span>
    </div>
  )
}


export function DashboardCard({ title, items, link }: { title: string; items: { label: string; value: number }[]; link: string }) {
  const total = items.reduce((s, i) => s + i.value, 0)
  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0)
  return (
    <section className="vwp-dash-card" aria-label={title}>
      <h3 className="vwp-dash-card__title">{title}</h3>
      <div className="vwp-dash-card__bar" role="img" aria-label={items.map((i) => `${i.label}: ${i.value}`).join(', ')}>
        {items.map((i, n) => (i.value ? <span key={i.label} style={{ width: `${pct(i.value)}%`, background: DASH_COLORS[n] }} /> : null))}
      </div>
      {items.map((i, n) => (
        <DashboardItem key={i.label} label={i.label} value={i.value} pct={i.value ? pct(i.value) : undefined} color={DASH_COLORS[n]} />
      ))}
      <div className="vwp-dash-card__link">
        <Link>{link}</Link>
      </div>
    </section>
  )
}

/** Modal com título, corpo e até três ações. `inline` desenha sem fundo, para a documentação. */
export function Modal({
  title,
  children,
  onClose,
  primary,
  secondary,
  tertiary,
  inline,
  size,
}: {
  title: string
  children: ReactNode
  onClose?: () => void
  primary?: string
  secondary?: string
  tertiary?: string
  inline?: boolean
  size?: 'sm'
}) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (inline) return
    const prev = document.activeElement as HTMLElement | null
    ref.current?.querySelector<HTMLElement>('button')?.focus()
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button, a, input, [tabindex="0"]')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [inline, onClose])
  const box = (
    <div ref={ref} className={cx('vwp-modal', size === 'sm' && 'vwp-modal--sm')} role="dialog" aria-modal={!inline || undefined} aria-labelledby={id}>
      <div className="vwp-modal__header">
        <h2 id={id} className="vwp-modal__title">
          {title}
        </h2>
        <IconButton icon="close" label="Fechar" ghost onClick={onClose} />
      </div>
      <div className="vwp-modal__body">{children}</div>
      {(primary || secondary || tertiary) && (
        <div className="vwp-modal__footer">
          {tertiary && (
            <Button variant="tertiary" onClick={onClose}>
              {tertiary}
            </Button>
          )}
          {secondary && (
            <Button variant="secondary" onClick={onClose}>
              {secondary}
            </Button>
          )}
          {primary && <Button onClick={onClose}>{primary}</Button>}
        </div>
      )}
    </div>
  )
  if (inline) return box
  return (
    <div className="vwp-modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      {box}
    </div>
  )
}

/* ─── Lista de veículos com filtros ──────────────────────── */


const STEPS = [
  { id: 'agendamento', label: 'Liberar agendamento' },
  { id: 'entrega', label: 'Liberar entrega' },
  { id: 'finalizar', label: 'Finalizar entrega' },
] as const

const SORTS = ['Data de faturamento, mais recente', 'Data de faturamento, mais antiga', 'Modelo (A–Z)']

export function VehicleList({ pageSize = 4 }: { pageSize?: number }) {
  const [tab, setTab] = useState<string>('agendamento')
  const [q, setQ] = useState('')
  const [dns, setDns] = useState<string[]>([])
  const [sort, setSort] = useState(SORTS[0])
  const [view, setView] = useState<ViewMode>('list')
  const [shown, setShown] = useState(pageSize)
  const [loading, setLoading] = useState(false)

  const byTab = (id: string) => SAMPLE_VEHICLES.filter((v) => v.step === id)
  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    const list = SAMPLE_VEHICLES.filter(
      (v) =>
        v.step === tab &&
        (dns.length === 0 || dns.includes(`DN ${v.dn}`)) &&
        (!term || [v.model, v.owner, v.chassis].some((s) => s.toLowerCase().includes(term))),
    )
    const toDate = (s: string) => s.split('/').reverse().join('')
    return [...list].sort((a, b) =>
      sort === SORTS[2] ? a.model.localeCompare(b.model) : sort === SORTS[1] ? toDate(a.invoiced).localeCompare(toDate(b.invoiced)) : toDate(b.invoiced).localeCompare(toDate(a.invoiced)),
    )
  }, [tab, q, dns, sort])
  const visible = rows.slice(0, shown)
  const filtered = dns.length > 0 || q.trim() !== ''

  function more() {
    setLoading(true)
    setTimeout(() => {
      setShown((s) => s + pageSize)
      setLoading(false)
    }, 600)
  }

  return (
    <section className="vwp-vlist" aria-label="Veículos para entrega">
      <div className="vwp-vlist__top">
        <h2 className="vwp-vlist__title">Veículos para entrega</h2>
        <SearchField value={q} onChange={(s) => (setQ(s), setShown(pageSize))} />
      </div>
      <Tabs
        label="Etapa da entrega"
        items={STEPS.map((s) => ({ id: s.id, label: s.label, count: byTab(s.id).length }))}
        value={tab}
        onChange={(id) => (setTab(id), setShown(pageSize))}
      />
      <div className="vwp-vlist__filters">
        <Select label="Ordenar por" options={SORTS} value={sort} onChange={setSort} />
        <MultiSelect label="DN" options={['DN 473', 'DN 518', 'DN 602']} value={dns} onChange={(d) => (setDns(d), setShown(pageSize))} />
        <ViewToggle value={view} onChange={setView} />
      </div>
      <p className="vwp-vlist__summary" aria-live="polite">
        {rows.length} {rows.length === 1 ? 'veículo' : 'veículos'}
        {filtered && ' com os filtros aplicados'}
        {filtered && (
          <>
            {' · '}
            <button type="button" className="vwp-link" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }} onClick={() => (setDns([]), setQ(''))}>
              limpar filtros
            </button>
          </>
        )}
      </p>

      {rows.length === 0 ? (
        <div className="vwp-vlist__empty">Nenhum veículo encontrado. Tente outro termo ou limpe os filtros.</div>
      ) : view === 'list' ? (
        <div>
          <div className="vwp-vlist__head" aria-hidden>
            <span>Veículo</span>
            <span>Chassi</span>
            <span>Faturado em</span>
            <span>Entrega</span>
            <span>DN</span>
            <span>Status</span>
            <span />
          </div>
          <ul className="vwp-vlist__rows mt-3">
            {visible.map((v) => (
              <li key={v.chassis} className="vwp-vrow">
                <div className="min-w-0">
                  <p className="vwp-vrow__model">{v.model}</p>
                  <p className="vwp-vrow__owner">{v.owner}</p>
                </div>
                <div className="vwp-vrow__cell">
                  <span className="vwp-vrow__label">Chassi</span>
                  <Chassis value={v.chassis} />
                </div>
                <div className="vwp-vrow__cell">
                  <span className="vwp-vrow__label">Faturado em</span>
                  {v.invoiced}
                </div>
                <div className="vwp-vrow__cell">
                  <span className="vwp-vrow__label">Entrega</span>
                  {v.delivery}
                </div>
                <div className="vwp-vrow__cell">
                  <span className="vwp-vrow__label">DN</span>
                  <CodeChip>{v.dn}</CodeChip>
                </div>
                <div className="vwp-vrow__cell">
                  <StatusChip tone={v.tone}>{v.status}</StatusChip>
                </div>
                <div className="vwp-vrow__cell">
                  <Link>Ver detalhes</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul className="vwp-vlist__grid">
          {visible.map((v) => (
            <li key={v.chassis} className="flex">
              <VehicleCard v={v} />
            </li>
          ))}
        </ul>
      )}

      {rows.length > 0 && <LoadMore shown={visible.length} total={rows.length} loading={loading} onClick={more} />}
    </section>
  )
}

/* ─── Menu global (proposta) ─────────────────────────────── */

export type GlobalMenuVariant = 'dark' | 'light'

/** Barra horizontal com acesso rápido e todas as categorias (proposta do Figma "Menu Horizontal"). */
export function GlobalMenu({
  variant = 'light',
  user,
  open: openProp,
  onOpenChange,
  current,
  categories = GLOBAL_CATEGORIES,
}: {
  variant?: GlobalMenuVariant
  user?: string
  open?: boolean
  onOpenChange?: (o: boolean) => void
  current?: string
  categories?: string[]
}) {
  const [inner, setInner] = useState(false)
  const open = openProp ?? inner
  const setOpen = (o: boolean) => {
    setInner(o)
    onOpenChange?.(o)
  }
  const [q, setQ] = useState('')
  const panelId = useId()
  const shown = categories.filter((c) => c.toLowerCase().includes(q.trim().toLowerCase()))
  const dark = variant === 'dark' && !open
  return (
    <div className={cx('vwp-gmenu', dark && 'vwp-gmenu--dark')} onKeyDown={(e) => e.key === 'Escape' && open && setOpen(false)}>
      <header className="vwp-gmenu__bar">
        <IconButton icon={open ? 'close' : 'menu'} label={open ? 'Fechar menu' : 'Abrir menu'} ghost aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)} />
        <a className="vwp-gmenu__brand" href="#" onClick={(e) => e.preventDefault()} aria-label="Portal VW, página inicial">
          <VWLogo size={24} title="" />
          <span className="vwp-gmenu__name" aria-hidden>
            Portal VW
          </span>
        </a>
        {!dark && user && <span className="vwp-gmenu__greet">Seja bem-vindo, {user}</span>}
        {!dark && (
          <div className="vwp-gmenu__actions">
            <IconButton icon="calendar" label="Agenda" ghost />
            <IconButton icon="agent" label="Perfil" ghost />
            <IconButton icon="logout" label="Sair" ghost />
          </div>
        )}
        <span className="vwp-gmenu__badge" aria-hidden>
          <VWLogo size={72} title="" />
        </span>
      </header>
      {open && (
        <nav id={panelId} className="vwp-gmenu__panel" aria-label="Menu global">
          <div className="vwp-gmenu__quick">
            <p className="vwp-gmenu__label">Acesso rápido</p>
            <ul>
              {MENU_LINKS.map((l) => (
                <li key={l}>
                  <a href="#" onClick={(e) => e.preventDefault()} aria-current={l === current ? 'page' : undefined}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="vwp-gmenu__all">
            <div className="vwp-gmenu__all-head">
              <p className="vwp-gmenu__label">Todas as categorias</p>
              <label className="vwp-gmenu__search">
                <Icon name="search" size={14} />
                <input placeholder="Buscar categoria" aria-label="Buscar categoria" value={q} onChange={(e) => setQ(e.target.value)} />
                {q && (
                  <button type="button" className="vwp-search__clear" style={{ position: 'static', transform: 'none', width: 20, height: 20 }} aria-label="Limpar busca" onClick={() => setQ('')}>
                    <Icon name="clear" size={14} />
                  </button>
                )}
              </label>
            </div>
            <ul className="vwp-gmenu__cats">
              {shown.map((c) => (
                <li key={c}>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    {c}
                  </a>
                </li>
              ))}
            </ul>
            <p className="vwp-gmenu__count" aria-live="polite">
              {q ? `${shown.length} de ${categories.length} categorias` : `${categories.length} categorias`}
            </p>
          </div>
        </nav>
      )}
    </div>
  )
}
