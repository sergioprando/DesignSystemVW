import { useState, type ReactNode } from 'react'
import { Button, Icon, IconButton, Link, Select, StatusChip } from '../atoms/Atoms'
import { Breadcrumb, Chassis, DashboardCard, Header, KpiCard, LinkCard, MultiSelect, SearchField, SideMenu, VehicleCard, VehicleList } from '../patterns/Patterns'
import { SAMPLE_VEHICLES } from '../../data/patterns'
import { Callout, Meta, SectionTitle, SubTitle, Table } from '../ui/Doc'

/* ─── Moldura com larguras de tela ───────────────────────── */

const WIDTHS = [
  { id: 'desktop', label: 'Desktop', w: 1440 },
  { id: 'tablet', label: 'Tablet', w: 768 },
  { id: 'mobile', label: 'Celular', w: 375 },
] as const

function TemplateFrame({ children }: { children: ReactNode }) {
  const [w, setW] = useState<number>(1440)
  const [full, setFull] = useState(false)
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {WIDTHS.map((o) => (
          <Button key={o.id} variant={w === o.w ? 'primary' : 'secondary'} onClick={() => setW(o.w)} style={{ height: 36, padding: '0 16px' }}>
            {o.label} · {o.w}
          </Button>
        ))}
        <span className="ml-auto">
          <Button variant="tertiary" icon="view-grid" onClick={() => setFull(true)}>
            Ver em tela cheia
          </Button>
        </span>
      </div>
      <div className="overflow-x-auto" style={{ border: 'var(--vwp-border-default)', borderRadius: 'var(--vwp-radius-md)', background: 'var(--vwp-color-surface-muted)' }}>
        <div className="vwp-frame vwp-page mx-auto" style={{ width: '100%', maxWidth: w, minWidth: Math.min(w, 375) }}>
          {children}
        </div>
      </div>
      {full && (
        <div className="vwp-page vwp-frame" style={{ position: 'fixed', inset: 0, zIndex: 90, overflowY: 'auto' }} role="dialog" aria-label="Template em tela cheia">
          <div style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 91 }}>
            <Button icon="close" onClick={() => setFull(false)}>
              Fechar tela cheia
            </Button>
          </div>
          {children}
        </div>
      )}
    </>
  )
}

/** Header + menu lateral funcionando, comum aos três templates. */
function Shell({ current, children }: { current?: string; children: ReactNode }) {
  const [menu, setMenu] = useState(false)
  return (
    <>
      <Header onMenu={() => setMenu(true)} />
      {menu && <SideMenu overlay current={current} onClose={() => setMenu(false)} />}
      <main className="vwp-container vwp-page__main">{children}</main>
    </>
  )
}

function TemplateDoc({ title, description, composition, children }: { title: string; description: string; composition: [string, string][]; children: ReactNode }) {
  return (
    <div>
      <SectionTitle title={title} description={description} meta={<Meta>template</Meta>} />
      <Callout>
        Tudo nesta tela vem dos átomos, moléculas e organismos do sistema, sem CSS próprio além do layout. Os dados são fictícios. Use os
        botões para ver a tela em 1440, 768 e 375 px.
      </Callout>
      <TemplateFrame>{children}</TemplateFrame>
      <SubTitle>Composição</SubTitle>
      <Table head={['Bloco', 'Componentes']} rows={composition.map(([a, b]) => [<strong key="a">{a}</strong>, <span key="b">{b}</span>])} />
    </div>
  )
}

/* ─── Home ───────────────────────────────────────────────── */

function HomeScreen() {
  const [page, setPage] = useState(0)
  const pages = Math.ceil(SAMPLE_VEHICLES.length / 3)
  const visible = SAMPLE_VEHICLES.slice(page * 3, page * 3 + 3)
  const [period, setPeriod] = useState('Nos últimos 6 meses')
  return (
    <Shell>
      <div className="vwp-page__section-head">
        <h1 className="vwp-page__h1">Olá, Mariana</h1>
        <div style={{ flex: '1 1 280px', maxWidth: 430 }}>
          <SearchField label="Buscar veículo por modelo, chassi, cliente ou CPF" />
        </div>
      </div>

      <section className="vwp-page__section" style={{ marginTop: 'var(--vwp-space-10)' }} aria-label="Entrega de veículos">
        <div className="vwp-page__section-head">
          <h2 className="vwp-page__h2">Entrega de veículos</h2>
          <Link>Ver lista completa</Link>
        </div>
        <div className="vwp-carousel__track">
          {visible.map((v) => (
            <VehicleCard key={v.chassis} v={v} />
          ))}
        </div>
        <div className="vwp-carousel__nav">
          <IconButton icon="chevron-left" label="Anteriores" ghost disabled={page === 0} onClick={() => setPage((p) => p - 1)} />
          <ol className="vwp-carousel__dots">
            {Array.from({ length: pages }, (_, i) => (
              <li key={i}>
                <button type="button" aria-label={`Página ${i + 1} de ${pages}`} aria-current={i === page} onClick={() => setPage(i)} />
              </li>
            ))}
          </ol>
          <IconButton icon="chevron-right" label="Próximos" ghost disabled={page === pages - 1} onClick={() => setPage((p) => p + 1)} />
        </div>
      </section>

      <section className="vwp-page__section" aria-label="Links úteis">
        <div className="vwp-page__section-head">
          <h2 className="vwp-page__h2">Links úteis</h2>
        </div>
        <div className="vwp-links-grid">
          {['Academia de Vendas', 'SIM VW', 'Portal CEM', 'ICR', 'Volks Mais'].map((t) => (
            <LinkCard key={t} title={t} />
          ))}
        </div>
      </section>

      <section className="vwp-page__section" aria-label="Dashboard de entrega">
        <div className="vwp-page__section-head">
          <h2 className="vwp-page__h1">Dashboard de entrega</h2>
        </div>
        <div className="vwp-filter-row">
          <Select label="Período" options={['Nos últimos 30 dias', 'Nos últimos 3 meses', 'Nos últimos 6 meses']} value={period} onChange={setPeriod} />
          <MultiSelect label="DN" options={['DN 473', 'DN 518', 'DN 602']} />
        </div>
        <h3 className="vwp-page__h3" style={{ marginBottom: 'var(--vwp-space-4)' }}>
          Visão geral
        </h3>
        <div className="vwp-kpi-grid">
          <KpiCard value={179} label="Não iniciados" />
          <KpiCard value={1} label="Liberar agendamento" />
          <KpiCard value={0} label="Liberar entrega" />
          <KpiCard value={6} label="Finalizar entrega" />
        </div>
        <div className="vwp-dash-grid">
          <DashboardCard title="Liberar agendamento" link="Acessar lista de Liberar agendamento" items={[{ label: 'Não iniciados', value: 179 }, { label: 'Em preenchimento', value: 1 }, { label: 'Concluídos', value: 0 }]} />
          <DashboardCard title="Liberar entrega" link="Acessar lista de Liberar entrega" items={[{ label: 'Não iniciados', value: 0 }, { label: 'Em preenchimento', value: 0 }, { label: 'Concluídos', value: 6 }]} />
          <DashboardCard title="Finalizar entrega" link="Acessar lista de Finalizar entrega" items={[{ label: 'Não iniciados', value: 6 }, { label: 'Em preenchimento', value: 0 }, { label: 'Concluídos', value: 487 }]} />
        </div>
      </section>
    </Shell>
  )
}

export function TplHome() {
  return (
    <TemplateDoc
      title="Home"
      description="Primeira tela depois do login: saudação e busca, carrossel com os veículos que esperam entrega, links úteis e o dashboard de entrega."
      composition={[
        ['Topo', 'Header + Menu lateral (abre pelo ícone de menu)'],
        ['Saudação e busca', 'heading.lg + Campo de busca'],
        ['Entrega de veículos', 'Card de veículo × 3 por página + botões de ícone + pontos de paginação'],
        ['Links úteis', 'Card de link útil × 5'],
        ['Dashboard', 'Select + Select com rótulo flutuante + Card do dashboard (resumo e por etapa)'],
      ]}
    >
      <HomeScreen />
    </TemplateDoc>
  )
}

/* ─── Veículos para entrega ──────────────────────────────── */

export function TplList() {
  return (
    <TemplateDoc
      title="Veículos para entrega"
      description="A lista de trabalho do consultor: busca, abas por etapa, filtros, lista ou grade e carregar mais."
      composition={[
        ['Topo', 'Header + Menu lateral'],
        ['Navegação', 'Breadcrumb'],
        ['Conteúdo', 'Lista de veículos com filtros (organismo completo)'],
      ]}
    >
      <Shell current="Veículos para entrega">
        <Breadcrumb items={[{ label: 'Início' }, { label: 'Veículos para entrega' }]} />
        <div style={{ marginTop: 'var(--vwp-space-6)' }}>
          <VehicleList pageSize={4} />
        </div>
      </Shell>
    </TemplateDoc>
  )
}

/* ─── Detalhes de entrega ────────────────────────────────── */

type TaskState = { name: string; tone: 'neutral' | 'done' | 'progress'; status: string }

function DeliverySteps() {
  const [tasks, setTasks] = useState<TaskState[]>([
    { name: 'Preparação do veículo', tone: 'neutral', status: 'Aguardando preenchimento' },
    { name: 'Adicionais', tone: 'neutral', status: 'Aguardando preenchimento' },
    { name: 'Liberação do agendamento', tone: 'neutral', status: 'Aguardando preenchimento' },
  ])
  const doneCount = tasks.filter((t) => t.tone === 'done').length
  const allDone = doneCount === tasks.length
  function fillNext() {
    setTasks((ts) => {
      const i = ts.findIndex((t) => t.tone !== 'done')
      return ts.map((t, n) => (n === i ? { ...t, tone: 'done', status: 'Concluído' } : t))
    })
  }
  const steps = [
    { title: 'Liberar agendamento', state: allDone ? 'is-done' : 'is-current' },
    { title: 'Liberar entrega', state: allDone ? 'is-current' : 'is-locked' },
    { title: 'Finalizar entrega', state: 'is-locked' },
  ]
  return (
    <ol className="vwp-steps">
      {steps.map((s, i) => (
        <li key={s.title} className={`vwp-step ${s.state}`} aria-current={s.state === 'is-current' ? 'step' : undefined}>
          <span className="vwp-step__icon" aria-hidden>
            {s.state === 'is-done' ? <Icon name="check-circle" size={20} /> : i + 1}
          </span>
          <div>
            <h3 className="vwp-step__title">{s.title}</h3>
            {i === 0 && (
              <>
                <p className="vwp-step__hint">
                  {doneCount} de {tasks.length} itens concluídos
                </p>
                <ul className="vwp-step__tasks">
                  {tasks.map((t) => (
                    <li key={t.name} className="vwp-task">
                      <span className="vwp-task__name">{t.name}</span>
                      <StatusChip tone={t.tone}>{t.status}</StatusChip>
                    </li>
                  ))}
                </ul>
                {!allDone && (
                  <div className="vwp-step__actions">
                    <Button iconRight="arrow-right" onClick={fillNext}>
                      Preencher checklist
                    </Button>
                    <Button variant="tertiary">Concluir entrega sem preencher</Button>
                  </div>
                )}
              </>
            )}
            {i > 0 && s.state === 'is-locked' && <p className="vwp-step__hint">Complete a etapa anterior para liberar.</p>}
            {i === 1 && s.state === 'is-current' && <p className="vwp-step__hint">Pronta para começar.</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

function DetailsScreen() {
  const v = SAMPLE_VEHICLES[2]
  return (
    <Shell current="Veículos para entrega">
      <Breadcrumb items={[{ label: 'Início' }, { label: 'Veículos para entrega' }, { label: v.model }]} />

      <section className="vwp-panel" style={{ marginTop: 'var(--vwp-space-6)' }} aria-label="Veículo">
        <div className="vwp-vehicle-hero">
          <div>
            <h1 className="vwp-vehicle-hero__model">{v.model}</h1>
            <p className="vwp-vehicle-hero__version">Tiguan R-Line 350 TSI 4Motion</p>
            <dl className="vwp-dl">
              <dt>Ano</dt>
              <dd>2026</dd>
              <dt>Chassi</dt>
              <dd>
                <Chassis value={v.chassis} />
              </dd>
              <dt>Data de faturamento</dt>
              <dd>{v.invoiced}</dd>
              <dt>Cor</dt>
              <dd>Preto</dd>
              <dt>Acessórios</dt>
              <dd>Não incluso</dd>
            </dl>
          </div>
          <div className="vwp-vehicle-hero__img">
            <Icon name="car" size={96} />
            <small>Foto do modelo entra aqui · imagem meramente ilustrativa</small>
          </div>
        </div>
      </section>

      <div className="vwp-two-col">
        <section className="vwp-panel vwp-panel--compact" aria-label="Responsável pela entrega">
          <h2 className="vwp-panel__title">Responsável pela entrega</h2>
          <Link>
            <span className="vwp-action-link">
              Adicionar responsável <Icon name="agent" size={20} />
            </span>
          </Link>
        </section>
        <section className="vwp-panel vwp-panel--compact" aria-label="Previsão de entrega">
          <h2 className="vwp-panel__title">Previsão de entrega</h2>
          <Link>
            <span className="vwp-action-link">
              Adicionar previsão de entrega <Icon name="calendar" size={20} />
            </span>
          </Link>
        </section>
      </div>

      <section className="vwp-panel" style={{ marginTop: 'var(--vwp-space-4)' }} aria-label="Dados do cliente">
        <h2 className="vwp-panel__title">Dados do cliente</h2>
        <dl className="vwp-fields">
          <div>
            <dt>Nome</dt>
            <dd>{v.owner}</dd>
          </div>
          <div>
            <dt>CPF</dt>
            <dd>000.000.000-00</dd>
          </div>
          <div>
            <dt>Telefone</dt>
            <dd>Não informado</dd>
          </div>
        </dl>
      </section>

      <section className="vwp-page__section" aria-label="Etapas da entrega">
        <div className="vwp-page__section-head">
          <h2 className="vwp-page__h2">Etapas da entrega</h2>
        </div>
        <DeliverySteps />
      </section>
    </Shell>
  )
}

export function TplDetails() {
  return (
    <TemplateDoc
      title="Detalhes de entrega"
      description="Tudo sobre um veículo: dados do carro, responsável, previsão, cliente e as três etapas da entrega. A primeira etapa funciona: clique em Preencher checklist para avançar."
      composition={[
        ['Topo', 'Header + Menu lateral + Breadcrumb'],
        ['Veículo', 'Painel (borda #C2CACF, raio 8, padding 40) + lista de definições + Chassi com copiar'],
        ['Responsável e previsão', 'Painel compacto + Link com ícone'],
        ['Cliente', 'Painel + campos em 3 colunas (20 px, como no portal)'],
        ['Etapas', 'Etapas da entrega (stepper novo) + Chip de status + Botão primário e terciário'],
      ]}
    >
      <DetailsScreen />
    </TemplateDoc>
  )
}
