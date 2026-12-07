import { useState, type ReactNode } from 'react'
import { Badge, Button, Choice, CodeChip, Divider, Icon, IconButton, Link, Select, StatusChip, Tab, TextField } from '../atoms/Atoms'
import { Callout, Code, CopyButton, Meta, OriginBadge, SectionTitle, SubTitle, Table } from '../ui/Doc'
import type { Origin } from '../../data/origin'

/* ─── Moldura comum das páginas de átomo ───────────────── */

export function Stage({ children, dark, column }: { children: ReactNode; dark?: boolean; column?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-4 px-6 py-8 ${column ? 'flex-col items-stretch' : ''}`}
      style={{
        backgroundColor: dark ? 'var(--vwp-color-surface-muted)' : 'var(--vwp-color-surface-default)',
        border: 'var(--vwp-border-subtle)',
        borderRadius: 'var(--vwp-radius-md)',
      }}
    >
      {children}
    </div>
  )
}

export function States({ items, wide }: { items: { label: string; el: ReactNode; origin?: Origin }[]; wide?: boolean }) {
  return (
    <div className={`grid gap-3 ${wide ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'}`}>
      {items.map((s) => (
        <div key={s.label} className="flex min-w-0 flex-col gap-3 p-4" style={{ border: 'var(--vwp-border-subtle)', borderRadius: 'var(--vwp-radius-md)' }}>
          <div className="flex min-h-[52px] items-center">{s.el}</div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-strong-muted)' }}>{s.label}</span>
            {s.origin && <OriginBadge origin={s.origin} />}
          </div>
        </div>
      ))}
    </div>
  )
}

export type Spec = [string, string, Origin?]
export type Diff = [string, string, string]

export function AtomPage({
  kind = 'átomo',
  title,
  description,
  source,
  children,
  specs,
  diffs,
  code,
  a11y,
}: {
  kind?: string
  title: string
  description: string
  source: string
  children: ReactNode
  specs: Spec[]
  diffs?: Diff[]
  code: string
  a11y: string[]
}) {
  return (
    <div>
      <SectionTitle title={title} description={description} meta={<Meta>{kind}</Meta>} />
      <Callout>
        <strong>Base no portal:</strong> {source}
      </Callout>
      {children}

      <SubTitle>Especificação</SubTitle>
      <Table
        head={['Propriedade', 'Valor', 'Origem']}
        rows={specs.map(([k, v, o]) => [
          <span key="k">{k}</span>,
          <span key="v" className="font-mono text-[12px]">{v}</span>,
          o ? <OriginBadge key="o" origin={o} /> : <span key="o" />,
        ])}
      />

      {diffs && (
        <>
          <SubTitle>O que muda em relação ao portal</SubTitle>
          <Table
            head={['Aspecto', 'Hoje no portal', 'No sistema']}
            rows={diffs.map(([a, b, c]) => [
              <strong key="a">{a}</strong>,
              <span key="b" style={{ color: 'var(--vwp-color-text-strong-muted)' }}>{b}</span>,
              <span key="c">{c}</span>,
            ])}
          />
        </>
      )}

      <SubTitle>Acessibilidade</SubTitle>
      <ul className="m-0 max-w-3xl list-disc space-y-1.5 pl-5" style={{ font: 'var(--vwp-type-body-sm)' }}>
        {a11y.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <SubTitle>Código</SubTitle>
      <div className="relative">
        <pre className="m-0 overflow-x-auto p-4 pr-24 font-mono text-[12px]" style={{ backgroundColor: 'var(--vwp-color-surface-muted)', borderRadius: 'var(--vwp-radius-md)' }}>
          {code}
        </pre>
        <span className="absolute right-3 top-3">
          <CopyButton text={code} />
        </span>
      </div>
    </div>
  )
}

/* ─── Botão ─────────────────────────────────────────────── */

export function AtomButton() {
  return (
    <AtomPage
      title="Botão"
      description="Ação principal de uma tela. Três hierarquias: primário (uma por tela), secundário e terciário (aparência de link). Altura fixa de 44 px e raio cheio."
      source=".button, .button.--secondary e .button.--tertiary, com :disabled e .--loading. O portal tinha 4 implementações de botão e nenhum estado de hover ou pressionado."
      specs={[
        ['Altura', '44px · --vwp-size-button-height', 'medido'],
        ['Padding horizontal', '32px · --vwp-space-8', 'medido'],
        ['Raio', '9999px · --vwp-radius-full', 'consolidado'],
        ['Texto', 'body · VWText 16/24', 'consolidado'],
        ['Primário', 'fundo brand-primary #001E50, texto branco', 'medido'],
        ['Secundário', 'fundo branco, borda 1px #001E50, texto #000E26', 'medido'],
        ['Hover', 'primário #00437A · secundário fundo #F3F4F5', 'proposto'],
        ['Pressionado', 'primário #000E26 · secundário fundo #DFE4E8', 'proposto'],
        ['Foco', 'anel 2px #0040C5 com 2px de respiro branco', 'proposto'],
        ['Desabilitado', 'fundo #C2CACF, texto #3C484D', 'medido'],
        ['Ícone', '20px, gap 8px', 'proposto'],
      ]}
      diffs={[
        ['Raio', '100px, 999px e 25px', '9999px em todos'],
        ['Altura', '40 a 44px', '44px'],
        ['Fonte', 'VWText, Arial (DEF) e fonte do sistema (Mercado de troca)', 'VWText sempre'],
        ['Hover', 'Não existe', 'Escurece no primário, fundo cinza no secundário'],
        ['Secundário desabilitado', 'Texto #96A3A8 (2,6:1)', 'Texto #6A767D (4,7:1)'],
      ]}
      a11y={[
        'Contraste do texto: primário 16,1:1, secundário 19,3:1, desabilitado 5,7:1.',
        'Foco visível com :focus-visible; o portal não tinha nenhum.',
        'Em carregamento, o botão recebe aria-busy e fica inativo até a resposta.',
        'Use <button> para ações e <a> (Link) para navegar.',
      ]}
      code={`<button class="vwp-btn">Preencher checklist</button>
<button class="vwp-btn vwp-btn--secondary">Carregar mais veículos</button>
<button class="vwp-btn vwp-btn--tertiary">Cancelar</button>

// React
<Button>Preencher checklist</Button>
<Button variant="secondary" icon="calendar">Agendar entrega</Button>`}
    >
      <SubTitle>Hierarquias</SubTitle>
      <Stage>
        <Button>Preencher checklist</Button>
        <Button variant="secondary">Carregar mais veículos</Button>
        <Button variant="tertiary">Cancelar</Button>
        <Button variant="secondary" icon="calendar">Agendar entrega</Button>
        <Button iconRight="arrow-right">Continuar</Button>
      </Stage>

      {(['primary', 'secondary', 'tertiary'] as const).map((v) => (
        <div key={v}>
          <SubTitle>Estados · {v === 'primary' ? 'primário' : v === 'secondary' ? 'secundário' : 'terciário'}</SubTitle>
          <States
            items={[
              { label: 'Padrão', el: <Button variant={v}>Confirmar</Button>, origin: 'medido' },
              { label: 'Hover', el: <Button variant={v} state="is-hover">Confirmar</Button>, origin: 'proposto' },
              { label: 'Pressionado', el: <Button variant={v} state="is-active">Confirmar</Button>, origin: 'proposto' },
              { label: 'Foco', el: <Button variant={v} state="is-focus">Confirmar</Button>, origin: 'proposto' },
              { label: 'Desabilitado', el: <Button variant={v} disabled>Confirmar</Button>, origin: 'medido' },
              { label: 'Carregando', el: <Button variant={v} loading>Confirmar</Button>, origin: 'medido' },
            ]}
          />
        </div>
      ))}

      <SubTitle>Largura total (celular)</SubTitle>
      <div className="max-w-sm">
        <Stage column>
          <Button block>Gerar arquivo</Button>
          <Button block variant="secondary">Voltar</Button>
        </Stage>
      </div>
    </AtomPage>
  )
}

/* ─── Botão de ícone ───────────────────────────────────── */

export function AtomIconButton() {
  const [view, setView] = useState<'list' | 'grid'>('list')
  return (
    <AtomPage
      title="Botão de ícone"
      description="Ação representada só por um ícone, em um círculo de 44 px. Usado na alternância lista/grade e em ações secundárias como fechar e copiar."
      source=".vwone-delivery-list__view-button (44 × 44, raio 50%, borda #96A3A8; ativo com fundo #0040C5 e ícone branco)."
      specs={[
        ['Tamanho', '44 × 44px · --vwp-size-icon-button', 'medido'],
        ['Ícone', '24px', 'medido'],
        ['Borda', '1px #96A3A8', 'medido'],
        ['Ícone inativo', '#6A767D (o portal usa #96A3A8, 2,6:1)', 'consolidado'],
        ['Selecionado', 'fundo #0040C5, ícone branco', 'medido'],
        ['Hover', 'borda e ícone #001E50', 'proposto'],
        ['Variante sem borda', 'transparente, ícone #001E50', 'medido'],
      ]}
      a11y={[
        'Sempre com aria-label (o nome aparece também como dica ao passar o mouse).',
        'Na alternância, aria-pressed indica qual vista está ativa.',
        'Ícone inativo passa de 2,6:1 para 4,7:1 de contraste.',
      ]}
      code={`<button class="vwp-icon-btn" aria-label="Ver em lista" aria-pressed="true">…svg…</button>

<IconButton icon="view-grid" label="Ver em grade" selected={false} />`}
    >
      <SubTitle>Alternância lista/grade (interativa)</SubTitle>
      <Stage>
        <IconButton icon="view-list" label="Ver em lista" selected={view === 'list'} onClick={() => setView('list')} />
        <IconButton icon="view-grid" label="Ver em grade" selected={view === 'grid'} onClick={() => setView('grid')} />
        <span style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-secondary)' }}>Vista: {view === 'list' ? 'lista' : 'grade'}</span>
      </Stage>
      <SubTitle>Estados</SubTitle>
      <States
        items={[
          { label: 'Padrão', el: <IconButton icon="view-grid" label="Grade" />, origin: 'medido' },
          { label: 'Hover', el: <IconButton icon="view-grid" label="Grade" state="is-hover" />, origin: 'proposto' },
          { label: 'Foco', el: <IconButton icon="view-grid" label="Grade" state="is-focus" />, origin: 'proposto' },
          { label: 'Selecionado', el: <IconButton icon="view-grid" label="Grade" selected />, origin: 'medido' },
          { label: 'Desabilitado', el: <IconButton icon="view-grid" label="Grade" disabled />, origin: 'proposto' },
          { label: 'Sem borda', el: <IconButton icon="close" label="Fechar" ghost />, origin: 'medido' },
        ]}
      />
    </AtomPage>
  )
}

/* ─── Link ─────────────────────────────────────────────── */

export function AtomLink() {
  return (
    <AtomPage
      title="Link"
      description="Navegação para outra página ou trecho. Sempre sublinhado, na cor da marca, herdando o tamanho do texto em volta."
      source='Links "Ver detalhes", "Ver lista completa" e "Histórico de negociações" (este último em -apple-system e #0040C5 no Mercado de troca).'
      specs={[
        ['Cor', '#001E50 · --vwp-color-text-link', 'medido'],
        ['Sublinhado', 'sempre, 3px abaixo da linha de base', 'medido'],
        ['Hover', '#0040C5, sublinhado de 2px', 'proposto'],
        ['Foco', 'anel de foco padrão', 'proposto'],
        ['Fonte', 'herda do texto em volta', 'consolidado'],
      ]}
      diffs={[['Cor e fonte', '#001E50 em VWText e #0040C5 em fonte do sistema', '#001E50 em VWText sempre']]}
      a11y={['O texto do link diz para onde ele leva ("Ver detalhes da entrega"), não só "clique aqui".', 'Sublinhado garante que o link não dependa só da cor.']}
      code={`<a class="vwp-link" href="/entrega-de-veiculo.html">Ver lista completa</a>`}
    >
      <SubTitle>No texto</SubTitle>
      <Stage>
        <p className="m-0" style={{ font: 'var(--vwp-type-body)' }}>
          12 veículos aguardam entrega. <Link>Ver lista completa</Link>
        </p>
        <p className="m-0" style={{ font: 'var(--vwp-type-body-sm)' }}>
          <Link strong>Ver detalhes</Link>
        </p>
      </Stage>
      <SubTitle>Estados</SubTitle>
      <States
        items={[
          { label: 'Padrão', el: <Link>Ver detalhes</Link>, origin: 'medido' },
          { label: 'Hover', el: <Link state="is-hover">Ver detalhes</Link>, origin: 'proposto' },
          { label: 'Pressionado', el: <Link state="is-active">Ver detalhes</Link>, origin: 'proposto' },
          { label: 'Foco', el: <Link state="is-focus">Ver detalhes</Link>, origin: 'proposto' },
        ]}
      />
    </AtomPage>
  )
}

/* ─── Campo de texto ───────────────────────────────────── */

export function AtomInput() {
  return (
    <AtomPage
      title="Campo de texto"
      description="Entrada de texto com rótulo flutuante: o rótulo fica no meio do campo vazio e sobe para 12 px quando o campo recebe foco ou valor. Altura de 50 px."
      source=".input-group__input (borda 1px #C2CACF, raio 8px, padding 23,5 × 16 × 7,5) e .input-group__label (12px, à esquerda 18px, topo 12px). Só existia um estado de erro, do formulário padrão do AEM."
      specs={[
        ['Altura', '50px · --vwp-size-control-height', 'medido'],
        ['Raio', '8px · --vwp-radius-md', 'medido'],
        ['Padding', '22px 16px 6px', 'consolidado'],
        ['Rótulo (vazio)', 'body 16px, #6A767D', 'proposto'],
        ['Rótulo (preenchido)', 'caption 12px, #001E50', 'medido'],
        ['Borda', '1px #6A767D · --vwp-color-border-input', 'proposto'],
        ['Hover', 'borda #001E50', 'proposto'],
        ['Foco', 'borda 2px #0040C5', 'proposto'],
        ['Erro', 'borda 2px #E3000F, mensagem #C8102E', 'proposto'],
        ['Desabilitado', 'fundo #F3F4F5, borda #C2CACF', 'proposto'],
        ['Busca (Home)', 'altura 56px, ícone à esquerda', 'medido'],
      ]}
      diffs={[
        ['Borda', '#C2CACF (1,7:1) e #DDD6D6 na busca', '#6A767D (4,7:1), passa no mínimo de 3:1'],
        ['Foco', 'outline removido (outline: 0)', 'Borda de 2px em #0040C5'],
        ['Erro', 'Só mostra a mensagem do AEM, sem cor', 'Borda vermelha, rótulo vermelho e mensagem abaixo'],
      ]}
      a11y={[
        'O rótulo é um <label> ligado ao campo; o placeholder nunca substitui o rótulo.',
        'A mensagem de erro fica ligada ao campo por aria-describedby e o campo recebe aria-invalid.',
        'O erro não depende só da cor: tem texto explicando o que corrigir.',
      ]}
      code={`<div class="vwp-field">
  <input id="chassi" class="vwp-field__control" placeholder=" " />
  <label for="chassi" class="vwp-field__label">Chassi</label>
</div>

<TextField label="Chassi" error="Informe os 17 caracteres do chassi" />`}
    >
      <SubTitle>Exemplos (interativos)</SubTitle>
      <div className="grid gap-4 md:grid-cols-2">
        <TextField label="Nome do cliente" defaultValue="Raul dos Reis Gordilho Filho" />
        <TextField label="Chassi" hint="17 caracteres, sem espaços" />
        <TextField label="Buscar veículo por modelo, chassi, cliente ou CPF" leadIcon="search" style={{ height: 56 }} />
        <TextField label="Data da entrega" icon="calendar" defaultValue="12/12/2026" />
      </div>
      <SubTitle>Estados</SubTitle>
      <States
        wide
        items={[
          { label: 'Vazio', el: <TextField label="Chassi" />, origin: 'medido' },
          { label: 'Preenchido', el: <TextField label="Chassi" defaultValue="9BWBH6BFXV4047807" />, origin: 'medido' },
          { label: 'Hover', el: <TextField label="Chassi" state="is-hover" />, origin: 'proposto' },
          { label: 'Foco', el: <TextField label="Chassi" state="is-focus" defaultValue="9BWBH6" />, origin: 'proposto' },
          { label: 'Erro', el: <TextField label="Chassi" defaultValue="9BWBH6" error="Informe os 17 caracteres" />, origin: 'proposto' },
          { label: 'Desabilitado', el: <TextField label="Chassi" defaultValue="9BWBH6BFXV4047807" disabled />, origin: 'proposto' },
        ]}
      />
    </AtomPage>
  )
}

/* ─── Select ───────────────────────────────────────────── */

export function AtomSelect() {
  const opts = ['Mais recentes', 'Mais antigos', 'Modelo (A–Z)', 'Prazo de entrega']
  return (
    <AtomPage
      title="Select"
      description="Escolha de uma opção numa lista. Mesmo corpo do campo de texto (50 px, rótulo flutuante), com seta à direita e menu flutuante com sombra."
      source=".vwone-dropdown__button (50px, borda #C2CACF, raio 8px), .vwone-dropdown__options (sombra 0 8 32 rgba(0,0,0,.1)) e item selecionado em negrito com ícone. O dashboard tem um segundo dropdown com outra sombra e hover #F5F5F5."
      specs={[
        ['Corpo', 'igual ao campo de texto', 'medido'],
        ['Seta', 'chevron-down 20px, gira 180° aberto', 'medido'],
        ['Menu', 'fundo branco, raio 8px, --vwp-shadow-lg', 'medido'],
        ['Opção', 'body.sm 14px, padding 12 × 16', 'medido'],
        ['Opção hover', 'fundo #F3F4F5', 'consolidado'],
        ['Opção selecionada', 'negrito + ícone de confirmação', 'medido'],
      ]}
      diffs={[
        ['Implementações', '2 dropdowns diferentes (lista e dashboard)', 'Um select'],
        ['Hover da opção', '#F5F5F5 (fora da paleta)', '#F3F4F5 · surface-hover'],
      ]}
      a11y={['Abre com Enter ou clique, fecha com Esc ou ao sair do campo.', 'role="listbox" e aria-selected na opção escolhida.']}
      code={`<Select label="Ordenar por" options={['Mais recentes', 'Mais antigos']} />`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <div className="grid gap-4 md:grid-cols-2">
        <Select label="Ordenar por" options={opts} value={undefined} />
        <Select label="Selecione o DN" options={['DN 473', 'DN 518', 'DN 602']} />
      </div>
      <SubTitle>Estados</SubTitle>
      <States
        wide
        items={[
          { label: 'Vazio', el: <Select label="Ordenar por" options={opts} />, origin: 'medido' },
          { label: 'Preenchido', el: <Select label="Ordenar por" options={opts} value="Mais recentes" />, origin: 'medido' },
          { label: 'Foco', el: <Select label="Ordenar por" options={opts} value="Mais recentes" state="is-focus" />, origin: 'proposto' },
          { label: 'Erro', el: <Select label="Filtrar por" options={opts} error="Escolha um filtro" />, origin: 'proposto' },
          { label: 'Desabilitado', el: <Select label="Ordenar por" options={opts} value="Mais recentes" disabled />, origin: 'proposto' },
        ]}
      />
      <SubTitle>Menu aberto</SubTitle>
      <div className="max-w-sm pb-4">
        <Select label="Ordenar por" options={opts} value="Mais recentes" openByDefault />
      </div>
    </AtomPage>
  )
}

/* ─── Checkbox e rádio ─────────────────────────────────── */

export function AtomCheckbox() {
  return (
    <AtomPage
      title="Checkbox"
      description="Seleção de uma ou várias opções independentes, como os DNs no filtro da lista de veículos."
      source="Ícones unchecked-dn (quadrado com borda #001E50) e checked-dn (preenchido #0040C5 com marca branca) no filtro de Veículos para entrega e no dashboard."
      specs={[
        ['Caixa', '20 × 20px, borda 1,5px #001E50, raio 2px', 'consolidado'],
        ['Marcado', 'fundo #0040C5, marca branca', 'medido'],
        ['Hover', 'halo #F3F4F5 de 6px', 'proposto'],
        ['Foco', 'anel de foco padrão', 'proposto'],
        ['Erro', 'borda #E3000F', 'proposto'],
        ['Rótulo', 'body 16px, gap 12px', 'medido'],
      ]}
      a11y={['Usa <input type="checkbox"> de verdade, escondido visualmente: funciona com teclado e leitor de tela.', 'A área clicável inclui o rótulo.']}
      code={`<label class="vwp-choice">
  <input type="checkbox" />
  <span class="vwp-choice__box"></span>
  DN 473
</label>`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <Stage>
        <Choice label="DN 473" defaultChecked />
        <Choice label="DN 518" />
        <Choice label="DN 602" />
      </Stage>
      <SubTitle>Estados</SubTitle>
      <States
        items={[
          { label: 'Vazio', el: <Choice label="DN 473" />, origin: 'medido' },
          { label: 'Marcado', el: <Choice label="DN 473" state="is-checked" />, origin: 'medido' },
          { label: 'Hover', el: <Choice label="DN 473" state="is-hover" />, origin: 'proposto' },
          { label: 'Foco', el: <Choice label="DN 473" state="is-focus is-checked" />, origin: 'proposto' },
          { label: 'Erro', el: <Choice label="Aceito" error />, origin: 'proposto' },
          { label: 'Desabilitado', el: <Choice label="DN 473" disabled state="is-checked" />, origin: 'proposto' },
        ]}
      />
    </AtomPage>
  )
}

export function AtomRadio() {
  return (
    <AtomPage
      title="Rádio"
      description="Escolha de uma única opção entre poucas visíveis, como o tipo de arquivo no DEF."
      source=".vwone-def__custom-radio-span (21px, borda 1,33px #001E50; marcado com fundo #0040C5 e ponto branco de 12px). O checklist usa outro rádio, com borda de 6px."
      specs={[
        ['Círculo', '21px, borda 1,5px #001E50', 'medido'],
        ['Marcado', 'fundo #0040C5, ponto branco', 'medido'],
        ['Transição', '0,3s em fundo e borda', 'medido'],
        ['Hover / foco / erro', 'iguais ao checkbox', 'proposto'],
        ['Rótulo', 'body 16px, gap 12px', 'medido'],
      ]}
      diffs={[['Implementações', '2 rádios diferentes (DEF e checklist)', 'Um rádio']]}
      a11y={['Rádios do mesmo grupo compartilham name e ficam num <fieldset> com <legend>.', 'Setas do teclado mudam a opção, como no rádio nativo.']}
      code={`<label class="vwp-choice vwp-choice--radio">
  <input type="radio" name="formato" />
  <span class="vwp-choice__box"></span>
  Excel
</label>`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <Stage>
        <fieldset className="m-0 flex flex-wrap gap-6 border-0 p-0">
          <legend className="mb-3 p-0" style={{ font: 'var(--vwp-type-body-sm)', fontWeight: 700 }}>
            Formato do arquivo
          </legend>
          <Choice type="radio" name="fmt" label="Excel" defaultChecked />
          <Choice type="radio" name="fmt" label="PDF" />
          <Choice type="radio" name="fmt" label="CSV" />
        </fieldset>
      </Stage>
      <SubTitle>Estados</SubTitle>
      <States
        items={[
          { label: 'Vazio', el: <Choice type="radio" label="PDF" />, origin: 'medido' },
          { label: 'Marcado', el: <Choice type="radio" label="PDF" state="is-checked" />, origin: 'medido' },
          { label: 'Hover', el: <Choice type="radio" label="PDF" state="is-hover" />, origin: 'proposto' },
          { label: 'Foco', el: <Choice type="radio" label="PDF" state="is-focus is-checked" />, origin: 'proposto' },
          { label: 'Erro', el: <Choice type="radio" label="PDF" error />, origin: 'proposto' },
          { label: 'Desabilitado', el: <Choice type="radio" label="PDF" disabled />, origin: 'proposto' },
        ]}
      />
    </AtomPage>
  )
}

/* ─── Chips, badge ─────────────────────────────────────── */

export function AtomChipStatus() {
  return (
    <AtomPage
      title="Chip de status"
      description="Mostra em que etapa está uma entrega ou negociação. Retângulo de raio 2 px com ícone de relógio e texto de 14 px. A cor diz o tipo de status."
      source=".vehicle-delivery__status com as variantes aguardando, preenchimento e agendamento, além de .status-badge--em-andamento e .cancelled. Estas cores não apareciam nas telas do inventário."
      specs={[
        ['Padding', '4px 8px 4px 4px', 'medido'],
        ['Raio', '2px · --vwp-radius-xs', 'medido'],
        ['Texto', 'body.sm 14px · VWText sempre', 'consolidado'],
        ['Ícone', 'relógio 12px, gap 4px', 'medido'],
        ['Neutro', '#DFE4E8 / #001E50', 'medido'],
        ['Atenção', '#FFD100 / #001E50', 'medido'],
        ['Agendado', '#5B08A4 / branco', 'medido'],
        ['Em andamento', '#005CB9 / branco', 'medido'],
        ['Concluído', '#0B7A3B / branco', 'proposto'],
        ['Cancelado', '#E3000F / branco', 'medido'],
      ]}
      diffs={[['Fonte', 'VWText na Home e VWHead na lista', 'VWText (body.sm) sempre']]}
      a11y={['Contrastes: neutro 12,6:1, atenção 11,0:1, agendado 10,4:1, em andamento 6,5:1, cancelado 4,9:1.', 'O texto do status sempre aparece: a cor nunca é a única pista.']}
      code={`<span class="vwp-status vwp-status--attention">…ícone… Aguardando preenchimento</span>

<StatusChip tone="scheduled">Agendamento confirmado</StatusChip>`}
    >
      <SubTitle>Variantes</SubTitle>
      <Stage>
        <StatusChip>Aguardando preenchimento</StatusChip>
        <StatusChip tone="attention">Preenchimento pendente</StatusChip>
        <StatusChip tone="scheduled">Agendamento confirmado</StatusChip>
        <StatusChip tone="progress">Em andamento</StatusChip>
        <StatusChip tone="done">Entregue</StatusChip>
        <StatusChip tone="cancelled">Cancelado</StatusChip>
      </Stage>
      <SubTitle>Sem ícone</SubTitle>
      <Stage>
        <StatusChip icon={false}>Aguardando preenchimento</StatusChip>
        <StatusChip tone="progress" icon={false}>
          Em andamento
        </StatusChip>
      </Stage>
    </AtomPage>
  )
}

export function AtomChipCode() {
  return (
    <AtomPage
      title="Chip de código"
      description='Identificador curto, como o DN da concessionária ("DN 473"). Não é clicável.'
      source=".vehicle-delivery__code: fundo #DFE4E8, texto #96A3A8, padding 4 × 8, raio 2px."
      specs={[
        ['Padding', '4px 8px', 'medido'],
        ['Raio', '2px', 'medido'],
        ['Fundo', '#DFE4E8 · surface-subtle', 'medido'],
        ['Texto', '#3C484D · text-strong-muted, body.sm', 'proposto'],
      ]}
      diffs={[['Contraste', '#96A3A8 sobre #DFE4E8 = 2,0:1 (falha)', '#3C484D sobre #DFE4E8 = 7,4:1']]}
      a11y={['A troca da cor do texto corrige a pior falha de contraste do portal.']}
      code={`<span class="vwp-code">DN 473</span>`}
    >
      <SubTitle>Antes e depois</SubTitle>
      <Stage>
        <span className="vwp-code" style={{ color: 'var(--vwp-grey-400)' }}>
          DN 473
        </span>
        <span style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-secondary)' }}>hoje (2,0:1)</span>
        <Icon name="arrow-right" size={20} />
        <CodeChip>DN 473</CodeChip>
        <span style={{ font: 'var(--vwp-type-caption)', color: 'var(--vwp-color-text-secondary)' }}>no sistema (7,4:1)</span>
      </Stage>
      <SubTitle>Junto ao chip de status</SubTitle>
      <Stage>
        <StatusChip>Aguardando preenchimento</StatusChip>
        <CodeChip>DN 473</CodeChip>
      </Stage>
    </AtomPage>
  )
}

export function AtomBadge() {
  return (
    <AtomPage
      title="Badge"
      description="Informação de apoio curta, em formato de pílula de 24 px. Ex.: prazo de entrega no Sign&Drive, ou contador de filtros."
      source='Badge "Entrega em 14 dias" do Sign&Drive (24px, padding 0 × 8, raio 9999px, fundo #C2CACF), que vinha da biblioteca VWFS.'
      specs={[
        ['Altura', '24px', 'medido'],
        ['Padding', '0 8px', 'medido'],
        ['Raio', '9999px', 'medido'],
        ['Texto', 'caption 12px', 'consolidado'],
        ['Padrão', 'fundo #C2CACF, texto #000E26', 'medido'],
        ['Marca', 'fundo #001E50, texto branco', 'proposto'],
        ['Contador', 'fundo #0040C5, negrito, mínimo 24px', 'proposto'],
      ]}
      diffs={[['Origem', 'Biblioteca VWFS, só no Sign&Drive', 'Átomo comum a todos os módulos']]}
      a11y={['O contador vem acompanhado de texto ou aria-label ("3 filtros ativos").']}
      code={`<span class="vwp-badge">Entrega em 14 dias</span>
<span class="vwp-badge vwp-badge--count" aria-label="3 filtros ativos">3</span>`}
    >
      <SubTitle>Variantes</SubTitle>
      <Stage>
        <Badge icon="car">Entrega em 14 dias</Badge>
        <Badge>Seminovo</Badge>
        <Badge tone="brand">Novo</Badge>
        <span className="inline-flex items-center gap-2" style={{ font: 'var(--vwp-type-body)' }}>
          Filtros <Badge tone="count">3</Badge>
        </span>
      </Stage>
    </AtomPage>
  )
}

/* ─── Aba e divisor ────────────────────────────────────── */

export function AtomTab() {
  const [tab, setTab] = useState(0)
  const tabs = ['Em andamento', 'Agendados', 'Entregues']
  return (
    <AtomPage
      title="Item de aba"
      description="Um item de um grupo de abas. O ativo fica em negrito com um sublinhado de 2 px na cor da marca. O grupo completo é a molécula Grupo de abas."
      source="Abas de Veículos para entrega e DEF: texto 16px #001E50, ativa em Bold com sublinhado de 1,6px (2px no CSS). No DEF as abas estavam em Arial."
      specs={[
        ['Texto', 'body 16px, #001E50', 'medido'],
        ['Ativa', 'Bold 700 + sublinhado 2px #001E50', 'medido'],
        ['Hover', 'sublinhado 2px #C2CACF', 'proposto'],
        ['Foco', 'anel de foco padrão', 'proposto'],
        ['Espaço entre abas', '32px · --vwp-space-8', 'proposto'],
        ['Linha de base do grupo', '1px #DFE4E8', 'medido'],
      ]}
      diffs={[['Fonte', 'Arial no DEF', 'VWText']]}
      a11y={['role="tab" com aria-selected; o grupo usa role="tablist".', 'O estado ativo não depende só da cor: tem negrito e sublinhado.']}
      code={`<div class="vwp-tablist" role="tablist">
  <button class="vwp-tab" role="tab" aria-selected="true">Em andamento</button>
  <button class="vwp-tab" role="tab" aria-selected="false">Agendados</button>
</div>`}
    >
      <SubTitle>Exemplo (interativo)</SubTitle>
      <Stage column>
        <div className="vwp-tablist" role="tablist">
          {tabs.map((t, i) => (
            <Tab key={t} selected={tab === i} onClick={() => setTab(i)}>
              {t}
            </Tab>
          ))}
        </div>
      </Stage>
      <SubTitle>Estados</SubTitle>
      <States
        items={[
          { label: 'Padrão', el: <Tab>Agendados</Tab>, origin: 'medido' },
          { label: 'Hover', el: <Tab state="is-hover">Agendados</Tab>, origin: 'proposto' },
          { label: 'Ativa', el: <Tab selected>Agendados</Tab>, origin: 'medido' },
          { label: 'Foco', el: <Tab state="is-focus">Agendados</Tab>, origin: 'proposto' },
          { label: 'Desabilitada', el: <Tab disabled>Agendados</Tab>, origin: 'proposto' },
        ]}
      />
    </AtomPage>
  )
}

export function AtomDivider() {
  return (
    <AtomPage
      title="Divisor"
      description="Linha de 1 px que separa itens de lista ou grupos de conteúdo. Use espaço antes de usar linha: o divisor é para listas densas."
      source="Divisores e bordas de itens de lista em #DFE4E8; rodapé do modal em #C2CACF."
      specs={[
        ['Espessura', '1px', 'medido'],
        ['Sutil (padrão)', '#DFE4E8 · border-subtle', 'medido'],
        ['Forte', '#C2CACF · border-default', 'medido'],
        ['Vertical', 'mesma linha, altura do contêiner', 'proposto'],
      ]}
      a11y={['<hr> é lido como separação; divisores puramente decorativos podem usar aria-hidden.']}
      code={`<hr class="vwp-divider" />
<hr class="vwp-divider vwp-divider--strong" />`}
    >
      <SubTitle>Variantes</SubTitle>
      <Stage column>
        <p className="m-0" style={{ font: 'var(--vwp-type-body-sm)' }}>T-Cross · 9BWBH6BFXV4047807</p>
        <Divider />
        <p className="m-0" style={{ font: 'var(--vwp-type-body-sm)' }}>Novo Nivus · 9BWCH6CH5VP018427</p>
        <Divider strong />
        <div className="flex h-10 items-center gap-4" style={{ font: 'var(--vwp-type-body-sm)' }}>
          <span>Faturado em 04/12/2026</span>
          <Divider vertical />
          <span>DN 473</span>
        </div>
      </Stage>
    </AtomPage>
  )
}

export { Code }
