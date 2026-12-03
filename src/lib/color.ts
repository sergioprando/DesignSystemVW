/** Converte "#RRGGBB" (ou rgba(...)) em [r, g, b]. Retorna null se não parseável. */
function parseColor(input: string): [number, number, number] | null {
  const hex = input.trim()
  if (hex.startsWith('#')) {
    const raw = hex.slice(1)
    if (raw.length === 3) {
      return [
        parseInt(raw[0] + raw[0], 16),
        parseInt(raw[1] + raw[1], 16),
        parseInt(raw[2] + raw[2], 16),
      ]
    }
    if (raw.length >= 6) {
      return [
        parseInt(raw.slice(0, 2), 16),
        parseInt(raw.slice(2, 4), 16),
        parseInt(raw.slice(4, 6), 16),
      ]
    }
    return null
  }
  const rgba = hex.match(/rgba?\(([^)]+)\)/)
  if (rgba) {
    const parts = rgba[1].split(',').map((p) => Number(p.trim()))
    if (parts.length >= 3) return [parts[0], parts[1], parts[2]]
  }
  return null
}

/** Luminância relativa (WCAG). */
function luminance([r, g, b]: [number, number, number]): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

/**
 * Retorna a cor de texto (preto ou branco) com melhor contraste sobre `bg`.
 * Usado só na documentação, para rotular swatches de forma legível.
 */
export function readableTextOn(bg: string): string {
  const rgb = parseColor(bg)
  if (!rgb) return '#000000'
  return luminance(rgb) > 0.45 ? '#000E26' : '#FFFFFF'
}

/** true quando a cor é clara o bastante para precisar de borda visível sobre fundo branco. */
export function needsBorder(bg: string): boolean {
  const rgb = parseColor(bg)
  if (!rgb) return true
  return luminance(rgb) > 0.85
}

/** Razão de contraste WCAG entre duas cores (1 a 21). */
export function contrastRatio(a: string, b: string): number {
  const ra = parseColor(a)
  const rb = parseColor(b)
  if (!ra || !rb) return 1
  const [hi, lo] = [luminance(ra), luminance(rb)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Formata a razão no padrão brasileiro: 4,5:1 */
export function formatRatio(r: number): string {
  return `${r.toFixed(1).replace('.', ',')}:1`
}
