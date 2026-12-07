import { useState, type ReactNode } from 'react'
import { Button } from '../atoms/Atoms'
import { Breadcrumb } from '../patterns/Patterns'
import { Callout, Card, CopyButton, Meta, SectionTitle, SubTitle, Table } from '../ui/Doc'

/* Diretrizes para construção de telas — conteúdo fechado com o time de UX em 07/12/2026.
   Passo a passo linear em 3 camadas: jornada (1–4), tela (5–8) e qualidade (9–10). */

type Step = {
  n: number
  title: string
  question: string
  delivers: string
  rules: ReactNode[]
  example?: ReactNode
}

function StepCard({ step }: { step: Step }) {
  return (
    <Card className="p-6">
      <div className="flex items-start gap-4">
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center"
          style={{
            borderRadius: 'var(--vwp-radius-full)',
            backgroundColor: 'var(--vwp-color-surface-brand)',
            color: 'var(--vwp-color-text-inverse)',
            font: 'var(--vwp-type-title)',
            fontSize: 18,
          }}
        >
          {step.n}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="m-0" style={{ font: 'var(--vwp-type-title)', color: 'var(--vwp-color-text-primary)' }}>
            Passo {step.n} · {step.title}
          </h3>
          <dl className="mt-3 mb-0 grid gap-x-6 gap-y-1 md:grid-cols-[140px_1fr]" style={{ font: 'var(--vwp-type-body-sm)' }}>
            <dt style={{ fontWeight: 700, color: 'var(--vwp-color-text-strong-muted)' }}>Pergunta</dt>
            <dd className="m-0">{step.question}</dd>
            <dt style={{ fontWeight: 700, color: 'var(--vwp-color-text-strong-muted)' }}>Entrega</dt>
            <dd className="m-0">{step.delivers}</dd>
          </dl>
          <ul className="mt-4 mb-0 list-disc space-y-1.5 pl-5" style={{ font: 'var(--vwp-type-body)' }}>
            {step.rules.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
          {step.example && (
            <p
              className="mt-4 mb-0 px-3 py-2"
              style={{
                font: 'var(--vwp-type-body-sm)',
                backgroundColor: 'var(--vwp-color-surface-muted)',
                borderRadius: 'var(--vwp-radius-xs)',
                color: 'var(--vwp-color-text-strong-muted)',
              }}
            >
              <strong>No protótipo: </strong>
              {step.example}
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}

function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="m-0 list-none space-y-4 p-0">
      {steps.map((s) => (
        <li key={s.n}>
          <StepCard step={s} />
        </li>
      ))}
    </ol>
  )
}

/** Mapa dos 10 passos; destaca a camada da página atual. */
function Roadmap({ current }: { current: 'journey' | 'screen' }) {
  const layers = [
    { id: 'journey', label: 'Jornada', steps: '1 a 4', href: '#guide-journeys' },
    { id: 'screen', label: 'Tela', steps: '5 a 8', href: '#guide-screens' },
    { id: 'screen', label: 'Qualidade', steps: '9 e 10', href: '#guide-screens' },
  ]
  return (
    <ol className="mb-10 grid list-none gap-2 p-0 md:grid-cols-3">
      {layers.map((l) => {
        const on = l.id === current
        return (
          <li key={l.label}>
            <a
              href={l.href}
              className="block px-4 py-3 no-underline"
              style={{
                borderRadius: 'var(--vwp-radius-md)',
                backgroundColor: on ? 'var(--vwp-color-surface-brand)' : 'var(--vwp-color-surface-default)',
                color: on ? 'var(--vwp-color-text-inverse)' : 'var(--vwp-color-text-primary)',
                border: on ? 'var(--vwp-border-strong)' : 'var(--vwp-border-subtle)',
              }}
            >
              <span className="block font-mono text-[11px] opacity-70">Passos {l.steps}</span>
              <span style={{ font: 'var(--vwp-type-title)', fontSize: 18 }}>{l.label}</span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}

/* ─── Definição de jornadas ───────────────────────────────── */

const JOURNEY_STEPS: Step[] = [
  {
    n: 1,
    title: 'Objetivo e ponto de chegada',
    question: 'O que o usuário quer ter conseguido quando terminar?',
    delivers: 'Uma frase de objetivo e o critério de "pronto".',
    rules: [
      'Escreva o objetivo do ponto de vista do usuário, não do sistema.',
      'Defina como se sabe que a jornada terminou: é isso que vai dizer qual é a ação principal de cada tela.',
    ],
    example: 'na entrega de veículo, "pronto" é a entrega finalizada e o cliente avisado.',
  },
  {
    n: 2,
    title: 'Jornada inteira',
    question: 'Por onde ele passa, do gatilho até o fim, e onde trava?',
    delivers: 'Um journey map no padrão da Nielsen Norman Group, com as fricções e dúvidas marcadas.',
    rules: [
      <>
        O mapa tem: <strong>ator</strong>, <strong>cenário e expectativas</strong>, <strong>fases</strong>,{' '}
        <strong>ações, pensamentos e emoções</strong> em cada fase e <strong>oportunidades</strong>.
      </>,
      'Desenhe a jornada toda antes de pensar em qualquer tela.',
      'Use os dados que já existem: cliques, tempo e atritos medidos no mapeamento do portal.',
      'Erros, cancelamentos e saídas não entram aqui: ficam no passo 9 (estados da tela).',
    ],
  },
  {
    n: 3,
    title: 'Dividir em telas',
    question: 'Onde cada tela começa e termina?',
    delivers: 'Um user flow: a lista de telas, cada uma com uma função dita em um verbo.',
    rules: [
      'Cada tela tem uma função só: escolher, preencher, conferir ou confirmar.',
      'Uma tela nova se justifica quando muda a decisão do usuário, não quando muda só o assunto.',
      'O user flow nasce do journey map: cada tela deve resolver ao menos uma fricção marcada no passo 2.',
    ],
    example: 'Lista de veículos (escolher) → Etapas da entrega (conferir) → Checklist (preencher) → Finalizar (confirmar).',
  },
  {
    n: 4,
    title: 'Ficha da tela',
    question: 'O que entra, o que sai, de onde o usuário vem e para onde vai?',
    delivers: 'Uma ficha preenchida para cada tela, antes de desenhar.',
    rules: [
      'Use o modelo abaixo. A ficha acompanha a tela até o handoff.',
      'Se um campo da ficha não tem resposta, a tela ainda não está pronta para ser desenhada.',
    ],
  },
]

const SHEET_FIELDS: [string, string, string][] = [
  ['Tela e jornada', 'Nome da tela e a fase do journey map em que ela está.', 'Checklist · Entrega de veículo, fase "Preparar"'],
  ['Função', 'Um verbo: escolher, preencher, conferir ou confirmar.', 'Preencher'],
  ['Vem de / vai para', 'Tela anterior e próxima tela.', 'Etapas da entrega / Adicionais'],
  ['Inputs', 'O que o usuário informa.', 'Itens do checklist marcados'],
  ['Dados já prontos', 'O que o sistema já sabe e vem pré-preenchido.', 'Cliente, chassi, data de faturamento'],
  ['Outputs', 'O que o sistema devolve.', 'Percentual de preenchimento, etapa concluída'],
  ['Ações', 'A ação principal (uma) e as secundárias.', 'Próximo · Voltar, Salvar como rascunho'],
  ['Tipo de tela', 'Um dos 6 tipos (passo 5).', 'Formulário em etapas'],
  ['Fricções resolvidas', 'Quais pontos do journey map esta tela resolve.', 'Itens soltos sem ordem; não sabe quanto falta'],
]

const SHEET_MD = ['# Ficha da tela', '', ...SHEET_FIELDS.map(([f, d]) => `- **${f}** (${d.replace(/\.$/, '')}): `)].join('\n')

export function GuideJourneys() {
  return (
    <div>
      <SectionTitle
        title="Definição de jornadas"
        description="Antes de desenhar qualquer tela, entenda a jornada inteira. Os quatro primeiros passos levam do objetivo do usuário até a ficha de cada tela."
        meta={<Meta>passos 1 a 4</Meta>}
      />
      <Roadmap current="journey" />
      <Callout>
        A ordem importa: cada passo responde a uma pergunta que o anterior deixou aberta. Pular a jornada é o que gera telas com
        duas ações principais, campos que o sistema já sabia e caminhos sem saída.
      </Callout>

      <Steps steps={JOURNEY_STEPS} />

      <SubTitle>Modelo da ficha da tela</SubTitle>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <CopyButton text={SHEET_MD} label="Copiar modelo em Markdown" />
        <span style={{ font: 'var(--vwp-type-body-sm)', color: 'var(--vwp-color-text-strong-muted)' }}>
          Exemplo preenchido com a tela de checklist (dados fictícios).
        </span>
      </div>
      <Table
        head={['Campo', 'O que responder', 'Exemplo']}
        rows={SHEET_FIELDS.map(([f, d, e]) => [<strong key="f">{f}</strong>, d, e])}
      />

      <p className="mt-10 max-w-3xl" style={{ font: 'var(--vwp-type-body)' }}>
        Com a ficha pronta, siga para a <a href="#guide-screens">construção de telas</a>.
      </p>
    </div>
  )
}

/* ─── Construção de telas ─────────────────────────────────── */

const SCREEN_TYPES: [string, string, string, string][] = [
  ['Painel', 'Começar o dia, ver o que pede atenção', 'Header, cards de acesso rápido, card do dashboard, notícias', 'Home'],
  ['Lista com filtros', 'Escolher um item entre muitos', 'Busca, abas com contador, selects, lista de veículos', 'Veículos para entrega'],
  ['Catálogo', 'Escolher comparando visualmente', 'Filtro lateral, grade de cards, ação por card', 'Sign&Drive'],
  ['Detalhe', 'Conferir um item e o que falta nele', 'Card de veículo, cards de resumo, etapas com status', 'Etapas da entrega'],
  ['Formulário', 'Preencher, em uma ou várias etapas', 'Campos, abas de etapa, resumo lateral, barra de ações', 'DEF, Checklist, Contratação'],
  ['Seleção visual', 'Escolher modelo ou versão pela imagem', 'Carrossel, imagem grande, ação Selecionar', 'Mercado de Troca'],
]

const SCREEN_STEPS: Step[] = [
  {
    n: 5,
    title: 'Tipo de tela',
    question: 'Qual dos 6 tipos atende a função da ficha?',
    delivers: 'O tipo de tela escolhido e anotado na ficha.',
    rules: [
      'A função indica o tipo: escolher pede lista, catálogo ou seleção visual; preencher pede formulário; conferir pede detalhe.',
      'Se nenhum tipo serve, revise a função: talvez a tela esteja fazendo duas coisas.',
      'O login é um caso único e fica fora da lista.',
    ],
  },
  {
    n: 6,
    title: 'Ações',
    question: 'Qual é o passo que leva a jornada adiante?',
    delivers: 'Uma ação principal e as secundárias necessárias.',
    rules: [
      <>
        <strong>Uma única ação principal</strong> por tela: o botão azul que segue a jornada.
      </>,
      'Pode haver mais de uma ação secundária (botão branco), para funções adicionais.',
      'Principal e secundárias ficam em lados opostos sempre que possível: secundárias à esquerda, principal à direita.',
      'Voltar existe nas duas formas: botão secundário no fim da tela e breadcrumb no topo, para quem quer voltar logo no começo.',
      'O texto do botão é um verbo que diz o resultado: "Gerar arquivo", não "OK".',
    ],
    example: 'no checklist, "Salvar como rascunho" é secundária; só "Próximo" é principal.',
  },
  {
    n: 7,
    title: 'Esforço',
    question: 'O que dá para não pedir?',
    delivers: 'Campos reduzidos ao mínimo e pré-preenchidos.',
    rules: [
      <>
        <strong>Não peça o que o sistema já sabe</strong>: DN, nome do usuário, data atual, último valor usado.
      </>,
      'Até umas 4 decisões diferentes por tela. Passou disso, quebre em mais telas ou em etapas.',
      'Agrupe os campos que têm relação entre si.',
      'Mostre o resumo do que o usuário já decidiu.',
    ],
    example: 'o card lateral da contratação do Sign&Drive resume versão, prazo e valor enquanto o usuário preenche.',
  },
  {
    n: 8,
    title: 'Hierarquia',
    question: 'Em que ordem o usuário lê a tela?',
    delivers: 'A tela montada na ordem padrão.',
    rules: [
      'A ordem é sempre a mesma: header, breadcrumb, título, navegação local (abas), conteúdo e ações no rodapé.',
      'Um título por tela, que diz onde o usuário está.',
    ],
  },
  {
    n: 9,
    title: 'Estados da tela',
    question: 'Como a tela se comporta quando algo não sai como o esperado?',
    delivers: 'Os 5 estados descritos na ficha.',
    rules: ['Veja a tabela de estados abaixo. Aqui entram cancelar, voltar e falhar, que ficaram fora do journey map.'],
  },
  {
    n: 10,
    title: 'Revisão',
    question: 'A tela está pronta para o desenvolvimento?',
    delivers: 'O checklist de revisão respondido com "sim" em todos os itens.',
    rules: ['Use o checklist no fim desta página antes do handoff.'],
  },
]

const STATES: [string, string, string][] = [
  ['Vazio', 'Explicar o motivo e oferecer uma saída.', '"Nenhum veículo disponível. Ajuste os filtros."'],
  ['Carregando', 'Mostrar o esqueleto da tela no lugar do conteúdo, nunca uma tela em branco.', 'Linhas da lista em cinza enquanto carrega'],
  ['Erro', 'Dizer o que aconteceu e como resolver, junto ao campo quando o erro é de um campo.', '"CPF ou senha inválidos. Confira e tente de novo."'],
  ['Sucesso', 'Confirmar o que foi feito e apontar o próximo passo da jornada.', '"Checklist salvo. Agora libere a entrega."'],
  ['Bloqueado', 'Explicar o que falta para liberar.', '"Complete a etapa anterior."'],
]

const CHECKLIST = [
  'A tela tem a ficha preenchida?',
  'Tem uma única ação principal?',
  'O que o sistema já sabe vem pré-preenchido?',
  'São até umas 4 decisões?',
  'A hierarquia segue a ordem padrão?',
  'Os 5 estados foram pensados?',
  'Usa só componentes e tokens do design system?',
]

/** Esqueleto da tela na ordem padrão (passo 8), com a barra de ações do passo 6. */
function Anatomy() {
  const block = (label: string, h: number, tone: 'brand' | 'muted' | 'default' = 'muted') => (
    <div
      className="flex items-center px-4 font-mono text-[11px]"
      style={{
        height: h,
        borderRadius: 'var(--vwp-radius-xs)',
        backgroundColor:
          tone === 'brand' ? 'var(--vwp-color-surface-brand)' : tone === 'muted' ? 'var(--vwp-color-surface-muted)' : 'var(--vwp-color-surface-default)',
        color: tone === 'brand' ? 'var(--vwp-color-text-inverse)' : 'var(--vwp-color-text-strong-muted)',
        border: tone === 'default' ? 'var(--vwp-border-subtle)' : undefined,
      }}
    >
      {label}
    </div>
  )
  return (
    <Card className="p-4">
      <div className="space-y-2">
        {block('1 · Header global', 44, 'brand')}
        <div className="px-1 pt-2">
          <Breadcrumb items={[{ label: 'Início', href: '#overview' }, { label: 'Veículos para entrega', href: '#tpl-list' }, { label: 'Checklist' }]} />
        </div>
        <p className="m-0 px-1" style={{ font: 'var(--vwp-type-heading-md)', color: 'var(--vwp-color-text-primary)' }}>
          3 · Título da página
        </p>
        {block('4 · Navegação local (abas ou etapas)', 36)}
        {block('5 · Conteúdo', 140, 'default')}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex gap-3">
            <Button variant="secondary">Voltar</Button>
            <Button variant="secondary">Salvar como rascunho</Button>
          </div>
          <Button>Próximo</Button>
        </div>
        <p className="m-0 px-1 font-mono text-[11px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
          2 · Breadcrumb (acima) · 6 · Ações: secundárias à esquerda, a principal à direita
        </p>
      </div>
    </Card>
  )
}

function ReviewChecklist() {
  const [done, setDone] = useState<boolean[]>(() => CHECKLIST.map(() => false))
  const total = done.filter(Boolean).length
  return (
    <Card className="p-6">
      <p className="mt-0 mb-4 font-mono text-[12px]" style={{ color: 'var(--vwp-color-text-secondary)' }}>
        {total} de {CHECKLIST.length} itens confirmados
      </p>
      <ul className="m-0 list-none space-y-3 p-0">
        {CHECKLIST.map((q, i) => (
          <li key={q}>
            <label className="flex cursor-pointer items-center gap-3" style={{ font: 'var(--vwp-type-body)' }}>
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={done[i]}
                onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
              />
              {q}
            </label>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function GuideScreens() {
  return (
    <div>
      <SectionTitle
        title="Construção de telas"
        description="Com a jornada definida e a ficha de cada tela preenchida, estes passos levam do tipo de tela até a revisão antes do handoff."
        meta={<Meta>passos 5 a 10</Meta>}
      />
      <Roadmap current="screen" />
      <Callout>
        Começou por aqui? Volte para a <a href="#guide-journeys">definição de jornadas</a>: os passos 5 a 10 dependem da ficha da tela
        feita no passo 4.
      </Callout>

      <Steps steps={SCREEN_STEPS.slice(0, 1)} />
      <SubTitle>Os 6 tipos de tela</SubTitle>
      <Table
        head={['Tipo', 'Quando usar', 'Estrutura e componentes', 'Exemplo no protótipo']}
        rows={SCREEN_TYPES.map(([t, w, s, e]) => [<strong key="t">{t}</strong>, w, s, e])}
      />

      <div className="mt-10">
        <Steps steps={SCREEN_STEPS.slice(1, 4)} />
      </div>
      <SubTitle>Anatomia da tela</SubTitle>
      <Anatomy />

      <div className="mt-10">
        <Steps steps={SCREEN_STEPS.slice(4, 5)} />
      </div>
      <SubTitle>Os 5 estados</SubTitle>
      <Table head={['Estado', 'Regra', 'Exemplo']} rows={STATES.map(([s, r, e]) => [<strong key="s">{s}</strong>, r, e])} />

      <div className="mt-10">
        <Steps steps={SCREEN_STEPS.slice(5)} />
      </div>
      <SubTitle>Checklist de revisão</SubTitle>
      <ReviewChecklist />

      <div className="mt-10">
        <Callout tone="warning">
          Fora desta versão: comportamento responsivo de cada tipo de tela (4, 8 e 12 colunas) e acessibilidade (foco visível,
          contraste AA). Entram numa próxima etapa do design system.
        </Callout>
      </div>
    </div>
  )
}
