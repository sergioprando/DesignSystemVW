/**
 * Lê o tokens.css e gera os formatos de exportação.
 * A fonte da verdade continua sendo o CSS: tudo aqui é derivado dele.
 */
import css from '../styles/tokens.css?raw'

export type Token = { name: string; value: string; type: string; alias?: string }

const clean = css.replace(/\/\*[\s\S]*?\*\//g, '')

function typeOf(name: string, value: string): string {
  if (name.startsWith('shadow') || name === 'focus-ring') return 'shadow'
  if (name.startsWith('type-')) return 'typography'
  if (name.startsWith('font-family')) return 'fontFamily'
  if (name.startsWith('font-weight')) return 'fontWeight'
  if (name.startsWith('border-width')) return 'dimension'
  if (name.startsWith('border-')) return 'border'
  if (/^(#|rgb|hsl)/.test(value) || name.startsWith('color-') || /^(white|black|blue|grey|green|red|orange|yellow|purple|cyan)-?/.test(name)) return 'color'
  if (/^-?[\d.]+(px|rem|%)$/.test(value)) return 'dimension'
  if (/^\d+$/.test(value)) return 'number'
  return 'string'
}

/** Valores base (primeira ocorrência de cada token, fora de media queries). */
export const TOKENS: Token[] = (() => {
  const seen = new Set<string>()
  const out: Token[] = []
  for (const m of clean.matchAll(/--vwp-([a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    const [, name, raw] = m
    if (seen.has(name)) continue
    seen.add(name)
    const value = raw.trim().replace(/\s+/g, ' ')
    const ref = value.match(/^var\(--vwp-([a-z0-9-]+)\)$/)
    out.push({ name, value, type: typeOf(name, value), alias: ref?.[1] })
  }
  return out
})()

const byName = new Map(TOKENS.map((t) => [t.name, t]))

/** Resolve referências var(--vwp-x) até o valor final. */
export function resolve(value: string, depth = 0): string {
  if (depth > 8) return value
  return value.replace(/var\(--vwp-([a-z0-9-]+)\)/g, (_, n: string) => resolve(byName.get(n)?.value ?? `var(--vwp-${n})`, depth + 1))
}

export const TOKENS_CSS = css

/** Formato W3C Design Tokens (DTCG), aceito pelo Tokens Studio no Figma. */
export function toDTCG(): string {
  const root: Record<string, Record<string, unknown>> = {}
  for (const t of TOKENS) {
    const group = groupOf(t.name)
    root[group] ??= {}
    const value = t.value.replace(/var\(--vwp-([a-z0-9-]+)\)/g, (_, n: string) => `{${groupOf(n)}.${n}}`)
    root[group][t.name] = { $value: value, $type: t.type }
  }
  return JSON.stringify({ vwp: root }, null, 2)
}

function groupOf(name: string): string {
  const t = byName.get(name)
  if (!t) return 'primitive'
  return t.alias || name.startsWith('color-') || name.startsWith('type-') || name.startsWith('size-') || name.startsWith('grid-') || name.startsWith('focus') ? 'semantic' : 'primitive'
}

/** Valores resolvidos, um por linha, para quem não usa CSS (apps nativos, planilhas). */
export function toFlatJSON(): string {
  return JSON.stringify(Object.fromEntries(TOKENS.map((t) => [`vwp-${t.name}`, resolve(t.value)])), null, 2)
}

/** Tema do Tailwind 4 apontando para as variáveis. */
export function toTailwind(): string {
  const pick = (prefix: string, ns: string) =>
    TOKENS.filter((t) => t.name.startsWith(prefix))
      .map((t) => `  --${ns}-${t.name.slice(prefix.length)}: var(--vwp-${t.name});`)
      .join('\n')
  return `/* Cole depois de @import 'tailwindcss'; e do tokens.css */
@theme inline {
${pick('color-', 'color')}
${pick('space-', 'spacing')}
${pick('radius-', 'radius')}
${pick('shadow-', 'shadow')}
}`
}

export function download(filename: string, text: string, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
