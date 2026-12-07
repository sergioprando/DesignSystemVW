import { useEffect, useState, type ComponentType } from 'react'
import { AppShell } from './components/shell/AppShell'
import { Overview } from './components/tokens/Overview'
import { Audit } from './components/tokens/Audit'
import { ContrastColors, PrimitiveColors, SemanticColors } from './components/tokens/Colors'
import { Typography } from './components/tokens/Typography'
import { Grid, Sizes, Spacing } from './components/tokens/Layout'
import { Borders, Radius, Shadows } from './components/tokens/Effects'
import { Icons, Logo } from './components/tokens/Brand'
import { AtomBadge, AtomButton, AtomCheckbox, AtomChipCode, AtomChipStatus, AtomDivider, AtomIconButton, AtomInput, AtomLink, AtomRadio, AtomSelect, AtomTab } from './components/docs/AtomDocs'
import { MolBreadcrumb, MolDashboardItem, MolFloatingSelect, MolLoadMore, MolSearch, MolTabs, MolViewToggle, OrgDashboardCard, OrgGlobalMenu, OrgHeader, OrgLinkCard, OrgModal, OrgSideMenu, OrgVehicleCard, OrgVehicleList } from './components/docs/PatternDocs'
import { GuideJourneys, GuideScreens } from './components/docs/Guidelines'
import { TplDetails, TplHome, TplList } from './components/docs/Templates'
import { ExportTokens, MigrationGuide } from './components/docs/Delivery'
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
  logo: Logo,
  icons: Icons,
  'atom-button': AtomButton,
  'atom-icon-button': AtomIconButton,
  'atom-link': AtomLink,
  'atom-input': AtomInput,
  'atom-select': AtomSelect,
  'atom-checkbox': AtomCheckbox,
  'atom-radio': AtomRadio,
  'atom-chip-status': AtomChipStatus,
  'atom-chip-code': AtomChipCode,
  'atom-badge': AtomBadge,
  'atom-tab': AtomTab,
  'atom-divider': AtomDivider,
  'mol-search': MolSearch,
  'mol-floating-select': MolFloatingSelect,
  'mol-tabs': MolTabs,
  'mol-breadcrumb': MolBreadcrumb,
  'mol-view-toggle': MolViewToggle,
  'mol-dashboard-item': MolDashboardItem,
  'mol-load-more': MolLoadMore,
  'org-header': OrgHeader,
  'org-side-menu': OrgSideMenu,
  'org-global-menu': OrgGlobalMenu,
  'org-vehicle-card': OrgVehicleCard,
  'org-link-card': OrgLinkCard,
  'org-dashboard-card': OrgDashboardCard,
  'org-modal': OrgModal,
  'org-vehicle-list': OrgVehicleList,
  'guide-journeys': GuideJourneys,
  'guide-screens': GuideScreens,
  'tpl-home': TplHome,
  'tpl-list': TplList,
  'tpl-details': TplDetails,
  export: ExportTokens,
  migration: MigrationGuide,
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
