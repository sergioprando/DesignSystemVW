import { useId, useState, type ButtonHTMLAttributes, type ComponentProps, type InputHTMLAttributes, type ReactNode } from 'react'
import { ICONS, VW_LOGO } from '../../data/icons'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/* ─── Ícone e logo ─────────────────────────────────────── */

export function Icon({ name, size = 24, title }: { name: string; size?: number; title?: string }) {
  const def = ICONS.find((i) => i.name === name)
  if (!def) return null
  return (
    <svg
      viewBox={def.viewBox}
      width={size}
      height={size}
      fill="none"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: def.body }}
    />
  )
}

export function VWLogo({ size = 48, title = 'Volkswagen' }: { size?: number; title?: string }) {
  return (
    <svg
      viewBox={VW_LOGO.viewBox}
      width={size}
      height={size}
      fill="currentColor"
      role="img"
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: VW_LOGO.body }}
    />
  )
}

/* ─── Botões e link ────────────────────────────────────── */

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'

export function Button({
  variant = 'primary',
  icon,
  iconRight,
  loading,
  block,
  state,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  icon?: string
  iconRight?: string
  loading?: boolean
  block?: boolean
  /** Só para documentação: força um estado visual. */
  state?: string
}) {
  return (
    <button
      type="button"
      className={cx('vwp-btn', variant !== 'primary' && `vwp-btn--${variant}`, block && 'vwp-btn--block', loading && 'is-loading', state, className)}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="vwp-spinner" aria-hidden /> : icon && <Icon name={icon} size={20} />}
      <span>{loading ? 'Carregando…' : children}</span>
      {!loading && iconRight && <Icon name={iconRight} size={20} />}
    </button>
  )
}

export function IconButton({
  icon,
  label,
  selected,
  ghost,
  state,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { icon: string; label: string; selected?: boolean; ghost?: boolean; state?: string }) {
  return (
    <button
      type="button"
      className={cx('vwp-icon-btn', ghost && 'vwp-icon-btn--ghost', state)}
      aria-label={label}
      title={label}
      aria-pressed={selected === undefined ? undefined : selected}
      {...rest}
    >
      <Icon name={icon} />
    </button>
  )
}

export function Link({ children, strong, state, href = '#' }: { children: ReactNode; strong?: boolean; state?: string; href?: string }) {
  return (
    <a href={href} onClick={(e) => href === '#' && e.preventDefault()} className={cx('vwp-link', strong && 'vwp-link--strong', state)}>
      {children}
    </a>
  )
}

/* ─── Campos ───────────────────────────────────────────── */

type FieldProps = {
  label: string
  hint?: string
  error?: string
  icon?: string
  leadIcon?: string
  state?: string
}

export function TextField({ label, hint, error, icon, leadIcon, state, disabled, ...rest }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  const msg = error ?? hint
  return (
    <div>
      <div className={cx('vwp-field', icon && 'vwp-field--icon', leadIcon && 'vwp-field--lead', error && 'is-error', disabled && 'is-disabled', state)}>
        <input
          id={id}
          className="vwp-field__control"
          placeholder=" "
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={msg ? `${id}-msg` : undefined}
          {...rest}
        />
        <label htmlFor={id} className="vwp-field__label">
          {label}
        </label>
        {(icon || leadIcon) && (
          <span className="vwp-field__icon">
            <Icon name={(icon || leadIcon)!} size={20} />
          </span>
        )}
      </div>
      {msg && (
        <p id={`${id}-msg`} className={cx('vwp-field', error && 'is-error')} style={{ margin: 0 }}>
          <span className="vwp-field__hint">{msg}</span>
        </p>
      )}
    </div>
  )
}

export function Select({
  label,
  options,
  value,
  onChange,
  error,
  disabled,
  state,
  openByDefault,
}: {
  label: string
  options: string[]
  value?: string
  onChange?: (v: string) => void
  error?: string
  disabled?: boolean
  state?: string
  openByDefault?: boolean
}) {
  const [open, setOpen] = useState(!!openByDefault)
  const [inner, setInner] = useState(value ?? '')
  const current = value ?? inner
  const id = useId()
  function pick(o: string) {
    setInner(o)
    onChange?.(o)
    setOpen(false)
  }
  return (
    <div>
      <div
        className={cx('vwp-field vwp-select vwp-field--icon', current && 'is-filled', error && 'is-error', disabled && 'is-disabled', state)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
      >
        <button
          type="button"
          id={id}
          className="vwp-field__control"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        >
          {current || ' '}
        </button>
        <label htmlFor={id} className="vwp-field__label">
          {label}
        </label>
        <span className="vwp-field__icon" style={{ transform: `translateY(-50%) rotate(${open ? 180 : 0}deg)`, transition: 'transform .15s' }}>
          <Icon name="chevron-down" size={20} />
        </span>
        {open && (
          <ul className={cx('vwp-select__menu', openByDefault && 'is-static')} role="listbox" aria-labelledby={id}>
            {options.map((o) => (
              <li key={o} role="option" aria-selected={o === current} tabIndex={0} className="vwp-select__option" onClick={() => pick(o)} onKeyDown={(e) => e.key === 'Enter' && pick(o)}>
                {o}
                {o === current && <Icon name="check-circle" size={16} />}
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && (
        <p className="vwp-field is-error" style={{ margin: 0 }}>
          <span className="vwp-field__hint">{error}</span>
        </p>
      )}
    </div>
  )
}

export function Choice({
  type = 'checkbox',
  label,
  state,
  disabled,
  error,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { type?: 'checkbox' | 'radio'; label: string; state?: string; error?: boolean }) {
  return (
    <label className={cx('vwp-choice', type === 'radio' && 'vwp-choice--radio', disabled && 'is-disabled', error && 'is-error', state)}>
      <input type={type} disabled={disabled} aria-invalid={error || undefined} {...rest} />
      <span className="vwp-choice__box" aria-hidden />
      {label}
    </label>
  )
}

/* ─── Chips, badge, aba, divisor ───────────────────────── */

export type StatusTone = 'neutral' | 'attention' | 'scheduled' | 'progress' | 'done' | 'cancelled'

export function StatusChip({ tone = 'neutral', children, icon = true }: { tone?: StatusTone; children: ReactNode; icon?: boolean }) {
  return (
    <span className={cx('vwp-status', tone !== 'neutral' && `vwp-status--${tone}`)}>
      {icon && <Icon name="clock" size={12} />}
      {children}
    </span>
  )
}

export function CodeChip({ children }: { children: ReactNode }) {
  return <span className="vwp-code">{children}</span>
}

export function Badge({ children, tone, icon }: { children: ReactNode; tone?: 'brand' | 'count'; icon?: string }) {
  return (
    <span className={cx('vwp-badge', tone && `vwp-badge--${tone}`)}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  )
}

export function Tab({ selected, state, children, ...rest }: ComponentProps<'button'> & { selected?: boolean; state?: string }) {
  return (
    <button type="button" role="tab" aria-selected={!!selected} className={cx('vwp-tab', state)} {...rest}>
      {children}
    </button>
  )
}

export function Divider({ vertical, strong }: { vertical?: boolean; strong?: boolean }) {
  return <hr className={cx('vwp-divider', vertical && 'vwp-divider--vertical', strong && 'vwp-divider--strong')} aria-orientation={vertical ? 'vertical' : undefined} />
}
