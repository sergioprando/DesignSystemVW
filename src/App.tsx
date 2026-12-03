import { useEffect, useState, type ComponentType } from 'react'
import { AppShell } from './components/shell/AppShell'
import { Overview } from './components/tokens/Overview'
import { Audit } from './components/tokens/Audit'
import { ContrastColors, PrimitiveColors, SemanticColors } from './components/tokens/Colors'
import { Typography } from './components/tokens/Typography'
import { Grid, Sizes, Spacing } from './components/tokens/Layout'
import { Borders, Radius, Shadows } from './components/tokens/Effects'
import { Callout, SectionTitle } from './components/ui/Doc'
import { ALL_ITEMS, PHASES } from './data/navigation'

const SECTIONS: Record<string, ComponentType> = {
  audit: Audit,
  'colors-primitives': PrimitiveColors,
  'colors-semantic': SemanticColors,
  'colors-contrast': ContrastColors,
  typography: Typography,
  spacing: Spacing,
  grid: Grid,
  sizes: Sizes,
  radius: Radius,
  borders: Borders,
  shadows: Shadows,
}

function ComingSoon({ id }: { id: string }) {
  const item = ALL_ITEMS.find((i) => i.id === id)
  const phase = PHASES.find((p) => p.n === item?.phase)
  return (
    <div>
      <SectionTitle title={item?.label ?? ''} description={`Entra na fase ${phase?.n}: ${phase?.name.toLowerCase()}.`} />
      <Callout>{phase?.what}.</Callout>
    </div>
  )
}

/** A seção ativa fica no hash da URL (#typography), para recarregar e compartilhar links. */
function readHash(): string {
  const id = window.location.hash.replace('#', '')
  return ALL_ITEMS.some((i) => i.id === id) ? id : 'overview'
}

export default function App() {
  const [active, setActive] = useState<string>(readHash)

  useEffect(() => {
    const onHash = () => setActive(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function navigate(id: string) {
    window.location.hash = id
    setActive(id)
    window.scrollTo({ top: 0 })
  }

  const Section = SECTIONS[active]

  return (
    <AppShell active={active} onSelect={navigate}>
      {active === 'overview' ? <Overview onNavigate={navigate} /> : Section ? <Section /> : <ComingSoon id={active} />}
    </AppShell>
  )
}
