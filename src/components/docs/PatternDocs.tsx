import { useState } from 'react'
import { Button, Select } from '../atoms/Atoms'
import {
  Breadcrumb,
  DashboardCard,
  DashboardItem,
  GlobalMenu,
  Header,
  KpiCard,
  LinkCard,
  LoadMore,
  Modal,
  MultiSelect,
  SearchField,
  SideMenu,
  Tabs,
  VehicleCard,
  VehicleList,
  ViewToggle,
  type ViewMode,
} from '../patterns/Patterns'
import { DASH_COLORS, SAMPLE_VEHICLES } from '../../data/patterns'
import { AtomPage, Stage, States } from './AtomDocs'
import { SubTitle } from '../ui/Doc'

const MOL = 'molécula'
const ORG = 'organismo'

/* ═══ MOLÉCULAS ═══════════════════════════════════════════ */

export function MolSearch() {
  return (
    <AtomPage
      kind={MOL}
      title="Campo de busca"
      description="Campo de texto com lupa à esquerda e botão de limpar que aparece quando há texto. Usado no topo da Home e da lista de veículos."
      source=".vwone-delivery-list__search-input (430 × 50 px, borda #C2CACF, raio 8 px) e .vehicle-delivery__search-input-mobile. A Home e a lista tinham buscas com tamanhos e ícones diferentes, e nenhuma tinha botão de limpar visível."
      specs={[
        ['Composição', 'campo de texto + ícone search + botão clear', 'consolidado'],
        ['Largura máxima', '430px', 'medido'],
        ['Altura', '50px · --vwp-size-control-height', 'medido'],
        ['Ícone', 'search 20px, 16px da borda', 'consolidado'],
        ['Limpar', 'botão de 32px com ícone clear, aparece com texto', 'proposto'],
        ['Atalho', 'Esc limpa o campo', 'proposto'],
      ]}
      diffs={[
        ['Implementações', 'Home e lista com buscas diferentes', 'Uma molécula'],
        ['Limpar', 'botão nativo do navegador (some em alguns)', 'Botão próprio com rótulo "Limpar busca"'],
      ]}
      a11y={['Fica dentro de role="search".', 'O botão de limpar tem rótulo e devolve o foco para o campo.', 'O rótulo flutuante é um <label> de verdade, não um placeholder.']}
      code={`<SearchField label="Pesquise por nome, CPF, modelo ou chassi" value={q} onChange={setQ} />`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <Stage>
        <SearchField />
      </Stage>
      <SubTitle>Estados</SubTitle>
      <States
        wide
        items={[
          { label: 'Vazio', el: <SearchField />, origin: 'medido' },
          { label: 'Com texto', el: <SearchField value="T-Cross" />, origin: 'proposto' },
          { label: 'Foco', el: <SearchField state="is-focus" />, origin: 'proposto' },
        ]}
      />
    </AtomPage>
  )
}

export function MolFloatingSelect() {
  const [dns, setDns] = useState<string[]>(['DN 473', 'DN 518'])
  return (
    <AtomPage
      kind={MOL}
      title="Select com rótulo flutuante"
      description="Select de múltipla escolha para filtros, como o de DN: rótulo flutuante, busca dentro do menu, checkboxes e um contador +N quando há mais de uma opção marcada."
      source=".dashboard-entrega__select-button-dn e .vwone-delivery-list__filter__select-box-dn: botão de 50 px, menu com busca e ícones checked-dn/unchecked-dn, contador .dn-plus-count roxo #5B08A4 com raio 12 px."
      specs={[
        ['Corpo', 'igual ao select (50px, raio 8px)', 'medido'],
        ['Menu', 'máx. 305px de altura, rola', 'medido'],
        ['Busca no menu', 'linha inferior #DFE4E8, ícone search 16px', 'medido'],
        ['Opção', 'checkbox do sistema', 'consolidado'],
        ['Contador', '+N · #5B08A4 · 12px bold · raio 12px', 'medido'],
        ['Nada marcado', 'mostra "Todos"', 'medido'],
      ]}
      diffs={[
        ['Implementações', 'Home e lista com dois selects de DN', 'Uma molécula'],
        ['Fechar', 'só clicando fora', 'Esc, clique fora ou Tab para fora'],
      ]}
      a11y={['O menu é role="listbox" com aria-multiselectable.', 'O contador tem rótulo ("e mais 1"), para o leitor de tela não ler só "+1".', 'Cada opção é um checkbox real.']}
      code={`<MultiSelect label="DN" options={['DN 473', 'DN 518', 'DN 602']} value={dns} onChange={setDns} />`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <Stage>
        <div className="w-[317px]">
          <MultiSelect label="DN" options={['DN 473', 'DN 518', 'DN 602', 'DN 715', 'DN 830']} value={dns} onChange={setDns} />
        </div>
      </Stage>
      <SubTitle>Menu aberto</SubTitle>
      <div className="w-[317px]">
        <MultiSelect label="DN" options={['DN 473', 'DN 518', 'DN 602']} value={['DN 473']} openByDefault />
      </div>
    </AtomPage>
  )
}

export function MolTabs() {
  const [v, setV] = useState('a')
  return (
    <AtomPage
      kind={MOL}
      title="Grupo de abas"
      description="Conjunto de itens de aba sobre uma linha de base. Mostra a etapa da entrega com a quantidade de veículos em cada uma."
      source=".vwone-delivery-list-status-conteiner: abas com texto 16 px, ativa em negrito com sublinhado de 1,6 px #001E50 e contador entre parênteses no próprio texto."
      specs={[
        ['Item', 'átomo Item de aba', 'consolidado'],
        ['Espaço entre abas', '32px', 'proposto'],
        ['Contador', '(N) no texto da aba', 'medido'],
        ['Linha de base', '1px #DFE4E8', 'medido'],
        ['Rolagem', 'horizontal no celular', 'proposto'],
      ]}
      diffs={[['Teclado', 'só Tab', 'Setas esquerda e direita trocam de aba']]}
      a11y={['role="tablist" com aria-label.', 'Só a aba ativa entra na ordem do Tab; as setas movem entre as abas.']}
      code={`<Tabs label="Etapa da entrega" value={tab} onChange={setTab}
  items={[{ id: 'agendamento', label: 'Liberar agendamento', count: 186 }, …]} />`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <Stage column>
        <Tabs
          label="Etapa da entrega"
          value={v}
          onChange={setV}
          items={[
            { id: 'a', label: 'Liberar agendamento', count: 186 },
            { id: 'b', label: 'Liberar entrega', count: 1 },
            { id: 'c', label: 'Finalizar entrega', count: 6 },
          ]}
        />
      </Stage>
    </AtomPage>
  )
}

export function MolBreadcrumb() {
  return (
    <AtomPage
      kind={MOL}
      title="Breadcrumb"
      description="Mostra onde a pessoa está e leva de volta aos níveis acima. Fica entre o header e o título da página."
      source=".vwone-breadcrumb (flex, gap 8 px, margem lateral de 35 px), separador de 17 px e item atual em negrito. Lista e Detalhes tinham três classes diferentes para o mesmo breadcrumb."
      specs={[
        ['Texto', 'body.sm 14px · #001E50', 'consolidado'],
        ['Gap', '8px', 'medido'],
        ['Separador', 'breadcrumb-separator 12px · #6A767D', 'medido'],
        ['Item atual', 'negrito, sem link', 'medido'],
        ['Links', 'sublinhados, hover azul', 'proposto'],
      ]}
      diffs={[
        ['Implementações', '3 classes (lista, detalhes, genérica)', 'Uma molécula'],
        ['Margem', '35px próprios', 'Segue a margem do grid'],
      ]}
      a11y={['<nav aria-label="Você está em"> com lista ordenada.', 'O item atual tem aria-current="page".', 'O separador é decorativo (aria-hidden).']}
      code={`<Breadcrumb items={[{ label: 'Início' }, { label: 'Veículos para entrega' }, { label: 'T-Cross' }]} />`}
    >
      <SubTitle>Exemplos</SubTitle>
      <Stage column>
        <Breadcrumb items={[{ label: 'Início' }, { label: 'Veículos para entrega' }]} />
        <Breadcrumb items={[{ label: 'Início' }, { label: 'Veículos para entrega' }, { label: 'Detalhes de entrega' }]} />
      </Stage>
    </AtomPage>
  )
}

export function MolViewToggle() {
  const [v, setV] = useState<ViewMode>('list')
  return (
    <AtomPage
      kind={MOL}
      title="Alternância lista/grade"
      description="Dois botões de ícone que trocam a forma de ver os veículos. Só um fica ativo."
      source=".vwone-delivery-list__view-button: círculo de 44 px, borda #96A3A8, ativo com fundo #0040C5 e ícone branco, gap de 6 px."
      specs={[
        ['Botões', 'átomo Botão de ícone (44px)', 'medido'],
        ['Gap', '6px', 'medido'],
        ['Ativo', 'fundo #0040C5, ícone branco', 'medido'],
        ['Ícones', 'view-list e view-grid', 'medido'],
      ]}
      a11y={['Os botões usam aria-pressed e têm rótulo ("Ver em lista", "Ver em grade").', 'O grupo tem role="group" e aria-label.']}
      code={`<ViewToggle value={view} onChange={setView} />`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <Stage>
        <ViewToggle value={v} onChange={setV} />
        <span style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-strong-muted)' }}>Modo: {v === 'list' ? 'lista' : 'grade'}</span>
      </Stage>
    </AtomPage>
  )
}

export function MolDashboardItem() {
  return (
    <AtomPage
      kind={MOL}
      title="Item do dashboard"
      description="Uma linha de status do dashboard: nome, quantidade e percentual. Um ponto de cor liga a linha à barra do card."
      source=".dashboard-entrega__status-item: fundo #F3F4F5, raio 12 px, 65 px de altura, padding 12 × 16; número em 20 px bold e percentual numa pílula branca de raio 12 px."
      specs={[
        ['Fundo', '#F3F4F5 · surface-muted', 'medido'],
        ['Raio', '12px · --vwp-radius-lg', 'medido'],
        ['Altura mínima', '65px', 'medido'],
        ['Padding', '12px 16px', 'medido'],
        ['Rótulo', 'body 16px', 'medido'],
        ['Número', '20px bold', 'medido'],
        ['Percentual', '16px bold, pílula branca, raio 12px', 'medido'],
        ['Ponto de cor', '12px, mesma cor da barra', 'proposto'],
      ]}
      diffs={[['Cor do texto', '#000E26 (fora da paleta)', '#001E50 · text-primary']]}
      a11y={['O ponto de cor é decorativo; o rótulo sempre aparece em texto.']}
      code={`<DashboardItem label="Não iniciados" value={179} pct={99} />`}
    >
      <SubTitle>Exemplos</SubTitle>
      <Stage column>
        <div className="flex max-w-[368px] flex-col gap-3">
          <DashboardItem label="Não iniciados" value={179} pct={99} color={DASH_COLORS[0]} />
          <DashboardItem label="Em preenchimento" value={1} pct={1} color={DASH_COLORS[1]} />
          <DashboardItem label="Concluídos" value={0} color={DASH_COLORS[2]} />
        </div>
      </Stage>
    </AtomPage>
  )
}

export function MolLoadMore() {
  const [shown, setShown] = useState(20)
  const [loading, setLoading] = useState(false)
  return (
    <AtomPage
      kind={MOL}
      title="Carregar mais"
      description="Fim de uma lista paginada: quantos itens já aparecem, uma barra de progresso e o botão para trazer mais. Some quando tudo já foi carregado."
      source=".vwone-delivery-list__load-more-vehicles: botão de contorno #001E50, 378 × 44 px, raio cheio, margem de 32 px. O portal não dizia quantos veículos faltavam."
      specs={[
        ['Botão', 'átomo Botão secundário, até 378px', 'medido'],
        ['Margem', '32px acima e abaixo', 'medido'],
        ['Contador', '"Mostrando N de T veículos" · body.sm', 'proposto'],
        ['Barra', '200 × 4px, preenchimento #001E50', 'proposto'],
        ['Carregando', 'botão com spinner', 'consolidado'],
      ]}
      diffs={[['Progresso', 'nenhum', 'Contador e barra']]}
      a11y={['O contador fica em aria-live="polite" para anunciar os novos itens.', 'O botão fica com aria-busy enquanto carrega.']}
      code={`<LoadMore shown={20} total={186} loading={loading} onClick={carregar} />`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <Stage column>
        <LoadMore
          shown={shown}
          total={60}
          loading={loading}
          onClick={() => {
            setLoading(true)
            setTimeout(() => (setShown((s) => s + 20), setLoading(false)), 700)
          }}
        />
        {shown >= 60 && (
          <div className="flex justify-center">
            <Button variant="tertiary" onClick={() => setShown(20)}>
              Recomeçar o exemplo
            </Button>
          </div>
        )}
      </Stage>
    </AtomPage>
  )
}

/* ═══ ORGANISMOS ══════════════════════════════════════════ */

export function OrgHeader() {
  return (
    <AtomPage
      kind={ORG}
      title="Header"
      description="Topo fixo de todas as páginas: menu à esquerda, logo no centro sobre uma linha horizontal e, à direita, agenda e perfil."
      source=".vwone-header: fixo, fundo branco, 94 px de altura, padding de 16 px no topo; linha .vwone-header-divider com o logo de 48 px no centro; ações à direita com gap de 30 px."
      specs={[
        ['Altura', '94px · --vwp-size-header-height', 'medido'],
        ['Posição', 'fixo no topo, z-index 98', 'medido'],
        ['Logo', '48px (40px no celular), centralizado', 'medido'],
        ['Linha', '1px #001E50 atravessando a tela', 'medido'],
        ['Botões', 'botão de ícone ghost, 44px', 'consolidado'],
        ['Gap das ações', '16px', 'proposto'],
      ]}
      diffs={[
        ['Área de toque', 'menu com 48 × 30px', '44 × 44px'],
        ['Rótulos', 'ícones sem nome acessível', 'Cada botão com rótulo'],
      ]}
      a11y={['É um <header> (landmark banner).', 'O logo é um link para a Home com rótulo.', 'Os três botões têm rótulo e foco visível.']}
      code={`<Header onMenu={() => setMenuOpen(true)} />`}
    >
      <SubTitle>Exemplo</SubTitle>
      <div style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)', overflow: 'hidden' }}>
        <Header />
      </div>
    </AtomPage>
  )
}

export function OrgSideMenu() {
  const [open, setOpen] = useState(false)
  return (
    <AtomPage
      kind={ORG}
      title="Menu lateral"
      description="Menu de navegação que abre sobre a tela inteira, em azul com gradiente. Lista as quatro áreas do portal em letras grandes e, embaixo, os atalhos de apoio."
      source=".vwone-header-upper-menu: tela cheia, gradiente radial de #00437A para #001E50, padding 40 × 120 px; links em VWHead 32 px light, brancos; botão Fechar em 14 px."
      specs={[
        ['Fundo', 'gradiente radial #00437A → #001E50', 'medido'],
        ['Padding', '40px 120px (24px 16px no celular)', 'medido'],
        ['Links', 'heading.md · VWHead 32/40 light · branco', 'medido'],
        ['Fechar', 'body.sm 14px + ícone close', 'medido'],
        ['Link atual e hover', 'sublinhado + seta', 'proposto'],
        ['Atalhos', 'body.sm, linha branca a 30%', 'proposto'],
      ]}
      diffs={[
        ['Fechar', 'só o botão Fechar', 'Botão Fechar ou Esc'],
        ['Página atual', 'sem indicação', 'aria-current + sublinhado'],
      ]}
      a11y={['Abre como role="dialog" com aria-modal e leva o foco para o Fechar.', 'Esc fecha.', 'Contraste branco sobre #001E50: 16,7:1.']}
      code={`{menuOpen && <SideMenu overlay current="DEF" onClose={() => setMenuOpen(false)} />}`}
    >
      <SubTitle>Exemplo</SubTitle>
      <div style={{ borderRadius: 'var(--vwp-radius-md)', overflow: 'hidden', minHeight: 420, display: 'flex' }}>
        <div className="flex-1">
          <SideMenu current="Veículos para entrega" />
        </div>
      </div>
      <div className="mt-4">
        <Button variant="secondary" icon="menu" onClick={() => setOpen(true)}>
          Abrir em tela cheia
        </Button>
      </div>
      {open && <SideMenu overlay current="Veículos para entrega" onClose={() => setOpen(false)} />}
    </AtomPage>
  )
}

export function OrgVehicleCard() {
  return (
    <AtomPage
      kind={ORG}
      title="Card de veículo"
      description="Resumo de um veículo para entrega: status, DN, modelo, cliente, chassi com botão de copiar, data de faturamento e o link para os detalhes. Aparece no carrossel da Home e na lista em grade."
      source=".vehicle-delivery__card: 389 × 239 px, padding 16 px, borda #C2CACF, raio 8 px; modelo em VWHead 16 px #001E50; link Ver detalhes sublinhado à direita."
      specs={[
        ['Padding', '16px', 'medido'],
        ['Borda', '1px #C2CACF · raio 8px', 'medido'],
        ['Topo', 'chip de status + chip de código (DN)', 'medido'],
        ['Modelo', 'VWHead 16/24 bold · #001E50', 'medido'],
        ['Cliente', 'body.sm · #3C484D', 'consolidado'],
        ['Chassi', 'mono 14px + copiar 16px', 'medido'],
        ['Hover', 'borda #001E50 + sombra sm', 'proposto'],
      ]}
      diffs={[
        ['Copiar chassi', 'sem retorno ao clicar', 'Ícone vira check e o rótulo muda para "Chassi copiado"'],
        ['Hover', 'nenhum', 'Borda escura e sombra'],
      ]}
      a11y={['É um <article> com rótulo modelo + cliente.', 'O botão de copiar diz qual chassi copia.', 'O status sempre tem texto.']}
      code={`<VehicleCard v={{ model: 'T-Cross', owner: 'Ana Beatriz Moura', chassis: '9BW…', invoiced: '04/12/2026', dn: '473', status: 'Aguardando preenchimento', tone: 'neutral' }} />`}
    >
      <SubTitle>Exemplos</SubTitle>
      <div className="grid gap-4 md:grid-cols-3">
        <VehicleCard v={SAMPLE_VEHICLES[0]} />
        <VehicleCard v={SAMPLE_VEHICLES[2]} state="is-hover" />
        <VehicleCard v={SAMPLE_VEHICLES[3]} />
      </div>
      <p className="mt-2" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-secondary)' }}>
        O segundo card mostra o estado de hover. Nomes e chassis são fictícios.
      </p>
    </AtomPage>
  )
}

export function OrgLinkCard() {
  return (
    <AtomPage
      kind={ORG}
      title="Card de link útil"
      description="Atalho para um sistema externo da rede (Academia de Vendas, SIM VW, Portal CEM…). Abre em nova aba."
      source=".vwone-links-list-cards: 210 × 180 px, fundo #F3F4F5, raio 10,38 px; título em VWText 20 px bold; ícone de compartilhar de 32 px no canto; descrição prevista em VWHead 14 px, vazia em todos os cards."
      specs={[
        ['Tamanho mínimo', '180px de altura', 'medido'],
        ['Fundo', '#F3F4F5 · surface-muted', 'medido'],
        ['Raio', '12px · --vwp-radius-lg (era 10,38px)', 'consolidado'],
        ['Título', 'title 20px bold', 'medido'],
        ['Descrição', 'body.sm · #3C484D (opcional)', 'consolidado'],
        ['Ícone', 'arrow-right 24px, canto superior direito', 'proposto'],
        ['Hover', 'fundo #DFE4E8', 'proposto'],
      ]}
      diffs={[
        ['Raio', '10,38px (fora da escala)', '12px'],
        ['Descrição', 'VWHead, vazia', 'VWText, opcional'],
      ]}
      a11y={['O card inteiro é um link.', 'Avisa "(abre em nova aba)" para leitor de tela.']}
      code={`<LinkCard title="Academia de Vendas" href="https://…" />`}
    >
      <SubTitle>Exemplos</SubTitle>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <LinkCard title="Academia de Vendas" />
        <LinkCard title="SIM VW" state="is-hover" />
        <LinkCard title="Portal CEM" description="Atendimento ao cliente" />
        <LinkCard title="ICR" />
        <LinkCard title="Volks Mais" state="is-focus" />
      </div>
      <p className="mt-2" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-secondary)' }}>
        SIM VW em hover, Volks Mais em foco.
      </p>
    </AtomPage>
  )
}

export function OrgDashboardCard() {
  const [period, setPeriod] = useState('Nos últimos 6 meses')
  return (
    <AtomPage
      kind={ORG}
      title="Card do dashboard"
      description="Bloco do dashboard de entrega: título da etapa, barra empilhada com a proporção de cada status, os itens com números e o link para a lista filtrada. No topo, cards de resumo com o total de cada etapa."
      source=".dashboard-entrega__card (borda #DFE4E8, raio 18 px), .dashboard-entrega__barra-status (48 px, raio 8 px), .dashboard-entrega__status-lista (gap 14 px) e .dashboard-entrega__link."
      specs={[
        ['Card de resumo', 'borda #DFE4E8, raio 18px, padding 16/24/24/16', 'medido'],
        ['Número do resumo', 'VWHead 40px light', 'proposto'],
        ['Barra', '48px de altura, raio 8px', 'medido'],
        ['Cores da barra', 'cinza, azul, verde dos chips de status', 'proposto'],
        ['Itens', 'molécula Item do dashboard, gap 12px', 'consolidado'],
        ['Link', 'átomo Link', 'consolidado'],
      ]}
      diffs={[
        ['Margens', 'negativas (-10, -45px) para alinhar', 'Sem margem negativa, alinhado ao grid'],
        ['Raio do resumo', '18px', 'Mantido (único no portal)'],
      ]}
      a11y={['A barra tem role="img" com o texto de todos os valores.', 'Os números também aparecem em texto nos itens; a cor nunca é a única pista.']}
      code={`<DashboardCard title="Liberar agendamento" link="Acessar lista de Liberar agendamento"
  items={[{ label: 'Não iniciados', value: 179 }, { label: 'Em preenchimento', value: 1 }, { label: 'Concluídos', value: 0 }]} />`}
    >
      <SubTitle>Resumo</SubTitle>
      <div className="mb-4 w-[317px]">
        <Select label="Período" options={['Nos últimos 30 dias', 'Nos últimos 3 meses', 'Nos últimos 6 meses']} value={period} onChange={setPeriod} />
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <KpiCard value={179} label="Não iniciados" />
        <KpiCard value={1} label="Liberar agendamento" />
        <KpiCard value={0} label="Liberar entrega" />
        <KpiCard value={6} label="Finalizar entrega" />
      </div>
      <SubTitle>Cards por etapa</SubTitle>
      <div className="grid gap-8 md:grid-cols-3">
        <DashboardCard
          title="Liberar agendamento"
          link="Acessar lista de Liberar agendamento"
          items={[
            { label: 'Não iniciados', value: 179 },
            { label: 'Em preenchimento', value: 1 },
            { label: 'Concluídos', value: 0 },
          ]}
        />
        <DashboardCard
          title="Liberar entrega"
          link="Acessar lista de Liberar entrega"
          items={[
            { label: 'Não iniciados', value: 0 },
            { label: 'Em preenchimento', value: 0 },
            { label: 'Concluídos', value: 6 },
          ]}
        />
        <DashboardCard
          title="Finalizar entrega"
          link="Acessar lista de Finalizar entrega"
          items={[
            { label: 'Não iniciados', value: 6 },
            { label: 'Em preenchimento', value: 0 },
            { label: 'Concluídos', value: 487 },
          ]}
        />
      </div>
    </AtomPage>
  )
}

export function OrgModal() {
  const [open, setOpen] = useState(false)
  return (
    <AtomPage
      kind={ORG}
      title="Modal"
      description="Janela sobre a página para confirmar uma ação ou pedir um dado rápido. Título, texto, e até três ações: terciária à esquerda, secundária e primária à direita."
      source=".modal__footer (grid com terciário na coluna 1, secundário na 3 e primário na 4 a partir de 1024 px) e .vwone-negotiation__modal-alert (botão de 44 px, raio 25 px). O portal tinha pelo menos 4 modais com estruturas diferentes."
      specs={[
        ['Largura máxima', '720px (480px no tamanho sm)', 'proposto'],
        ['Padding', '32px', 'proposto'],
        ['Raio', '12px · --vwp-radius-lg', 'proposto'],
        ['Sombra', '--vwp-shadow-lg', 'medido'],
        ['Fundo da página', '#000E26 a 60%', 'proposto'],
        ['Título', 'heading.md 32px light', 'consolidado'],
        ['Rodapé', 'terciário à esquerda, secundário e primário à direita', 'medido'],
        ['Celular', 'botões empilhados, primário no topo', 'proposto'],
      ]}
      diffs={[
        ['Implementações', '4 modais diferentes', 'Um organismo'],
        ['Teclado', 'sem Esc e sem prender o foco', 'Esc fecha e o Tab fica dentro do modal'],
      ]}
      a11y={['role="dialog" com aria-modal e aria-labelledby apontando para o título.', 'Ao abrir, o foco vai para o modal; ao fechar, volta para quem abriu.', 'Clique fora ou Esc fecham.']}
      code={`{open && (
  <Modal title="Cancelar agendamento?" primary="Cancelar agendamento" secondary="Voltar" onClose={() => setOpen(false)}>
    <p>O cliente recebe um aviso e o horário fica livre.</p>
  </Modal>
)}`}
    >
      <SubTitle>Exemplo</SubTitle>
      <div className="flex justify-center px-6 py-10" style={{ background: 'rgba(0, 14, 38, 0.6)', borderRadius: 'var(--vwp-radius-md)' }}>
        <Modal inline title="Cancelar agendamento?" primary="Cancelar agendamento" secondary="Voltar" tertiary="Ver regras">
          <p>O cliente recebe um aviso por e-mail e o horário fica livre para outra entrega. Essa ação não pode ser desfeita.</p>
        </Modal>
      </div>
      <div className="mt-4">
        <Button onClick={() => setOpen(true)}>Abrir modal de verdade</Button>
      </div>
      {open && (
        <Modal title="Cancelar agendamento?" size="sm" primary="Cancelar agendamento" secondary="Voltar" onClose={() => setOpen(false)}>
          <p>O cliente recebe um aviso por e-mail e o horário fica livre para outra entrega.</p>
        </Modal>
      )}
    </AtomPage>
  )
}

export function OrgVehicleList() {
  return (
    <AtomPage
      kind={ORG}
      title="Lista de veículos com filtros"
      description="A tela de trabalho principal: título e busca, abas por etapa, ordenação, filtro de DN, alternância lista/grade, a lista e o carregar mais. Tudo funciona neste exemplo, com dados fictícios."
      source=".vwone-delivery-list: título display 60 px, busca 430 px, abas com contador, filtros de 317 px, cabeçalho em #6A767D, linhas com borda #DFE4E8, raio 8 px e padding 24 px; botão Carregar mais de 378 px."
      specs={[
        ['Título', 'display 60/72 light', 'medido'],
        ['Filtros', 'select e select múltiplo de 317px, gap 16px', 'medido'],
        ['Cabeçalho', 'body.sm · #3C484D', 'consolidado'],
        ['Linha', 'padding 24px, borda #DFE4E8, raio 8px, gap 8px', 'medido'],
        ['Resumo', '"N veículos com os filtros aplicados · limpar filtros"', 'proposto'],
        ['Vazio', 'mensagem com orientação', 'proposto'],
        ['Espaço menor que 820px', 'linha vira bloco de duas colunas com rótulos', 'proposto'],
      ]}
      diffs={[
        ['Filtros aplicados', 'sem contador, fora da tela', 'Resumo com total e "limpar filtros" logo acima da lista'],
        ['Cabeçalho', '#6A767D (4,7:1)', '#3C484D (7,4:1)'],
        ['Lista vazia', 'área em branco', 'Mensagem com o que fazer'],
      ]}
      a11y={['O total e o resumo ficam em aria-live.', 'A busca, as abas e os filtros seguem as regras das moléculas.', 'No celular cada valor ganha rótulo visível.']}
      code={`<VehicleList pageSize={20} />`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <div className="py-8" style={{ borderTop: 'var(--vwp-border-subtle)', borderBottom: 'var(--vwp-border-subtle)' }}>
        <VehicleList />
      </div>
    </AtomPage>
  )
}

export function OrgGlobalMenu() {
  return (
    <AtomPage
      kind={ORG}
      title="Menu global (proposta)"
      description="Proposta de navegação que junta header e menu numa barra só: nome do portal, saudação, agenda, perfil e sair, e um painel com acesso rápido às quatro áreas e todas as categorias com busca. Substitui o menu lateral em tela cheia."
      source="Figma do protótipo, componente Menu Horizontal (página Compenentes, nó 21-1804), com três estados: barra azul, barra branca com saudação e menu aberto. Não existe no portal de hoje."
      specs={[
        ['Barra', '52px de altura, linha inferior 2px #001E50', 'proposto'],
        ['Variante azul', 'fundo #001E50, ícones e texto brancos', 'proposto'],
        ['Nome do portal', 'VWHead 22px light, caixa alta', 'proposto'],
        ['Saudação', 'body 16px, some abaixo de 900px', 'proposto'],
        ['Logo grande', '72px sobre a linha, a 71% da largura (centro no celular)', 'proposto'],
        ['Ícones', 'menu/close, calendar, agent, logout, search: todos já do sistema', 'consolidado'],
        ['Acesso rápido', 'body.lg 20px, divisor vertical 2px #001E50', 'proposto'],
        ['Categorias', 'body.lg 20px, 7 por coluna, busca filtra na hora', 'proposto'],
        ['Busca', 'pílula de 28px, borda #6A767D', 'proposto'],
      ]}
      diffs={[
        ['Navegação', 'menu em tela cheia com 4 links', 'Painel sob a barra com acesso rápido + todas as categorias'],
        ['Sair', 'escondido no menu do avatar', 'Ícone sempre visível na barra'],
        ['Encontrar uma área', 'rolar e procurar', 'Busca de categoria com contador'],
      ]}
      a11y={[
        'O botão de menu tem aria-expanded e aria-controls; troca o rótulo entre "Abrir menu" e "Fechar menu".',
        'Esc fecha o painel. O painel é um <nav aria-label="Menu global">.',
        'O contador de categorias fica em aria-live e anuncia o resultado da busca.',
        'O logo grande é decorativo; o link da marca tem rótulo próprio.',
      ]}
      code={`<GlobalMenu variant="light" user="Sergio" current="DEF" />`}
    >
      <SubTitle>Estados</SubTitle>
      <div className="vwp-frame flex flex-col gap-16" style={{ background: 'var(--vwp-color-surface-muted)', padding: '24px 24px 56px', borderRadius: 'var(--vwp-radius-md)' }}>
        <div>
          <p className="mb-2" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>1 · Barra azul (fechado, sem sessão)</p>
          <GlobalMenu variant="dark" />
        </div>
        <div>
          <p className="mb-2" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>2 · Barra branca com saudação</p>
          <GlobalMenu user="Sergio" />
        </div>
        <div>
          <p className="mb-2" style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>3 · Menu aberto (busque uma categoria, por exemplo "2")</p>
          <GlobalMenu user="Sergio" open current="Veículos para entrega" />
        </div>
      </div>
      <SubTitle>Exemplo (interativo)</SubTitle>
      <div className="vwp-frame" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)', paddingBottom: 48 }}>
        <GlobalMenu user="Sergio" current="Veículos para entrega" />
      </div>
    </AtomPage>
  )
}
