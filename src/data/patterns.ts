import type { StatusTone } from '../components/atoms/Atoms'

/** Dados fictícios usados nos exemplos de moléculas e organismos. */

export type Vehicle = {
  model: string
  owner: string
  chassis: string
  invoiced: string
  delivery: string
  dn: string
  status: string
  tone: StatusTone
  step: 'agendamento' | 'entrega' | 'finalizar'
}

export const MENU_LINKS = ['Veículos para entrega', 'VW Sign&Drive', 'DEF', 'Mercado de Troca']

export const DASH_COLORS = ['var(--vwp-color-status-neutral-bg)', 'var(--vwp-color-status-progress-bg)', 'var(--vwp-color-status-done-bg)']

export const SAMPLE_VEHICLES: Vehicle[] = [
  { model: 'T-Cross', owner: 'Ana Beatriz Moura', chassis: '9BWZZZ00000000001', invoiced: '04/12/2026', delivery: 'Não agendada', dn: '473', status: 'Aguardando preenchimento', tone: 'neutral', step: 'agendamento' },
  { model: 'Novo Nivus', owner: 'Carlos Eduardo Lima', chassis: '9BWZZZ00000000002', invoiced: '02/12/2026', delivery: 'Não agendada', dn: '473', status: 'Preenchimento pendente', tone: 'attention', step: 'agendamento' },
  { model: 'Novo Tiguan', owner: 'Exemplo Comércio Ltda', chassis: '3VVZZZ00000000003', invoiced: '02/12/2026', delivery: '10/12/2026', dn: '518', status: 'Agendamento confirmado', tone: 'scheduled', step: 'entrega' },
  { model: 'Tera', owner: 'Daniela Souza Prado', chassis: '9BWZZZ00000000004', invoiced: '30/11/2026', delivery: '08/12/2026', dn: '518', status: 'Em andamento', tone: 'progress', step: 'finalizar' },
  { model: 'Polo Track', owner: 'Fernando Alves Costa', chassis: '9BWZZZ00000000005', invoiced: '30/11/2026', delivery: 'Não agendada', dn: '602', status: 'Aguardando preenchimento', tone: 'neutral', step: 'agendamento' },
  { model: 'Virtus', owner: 'Gabriela Nunes Rocha', chassis: '9BWZZZ00000000006', invoiced: '29/11/2026', delivery: '05/12/2026', dn: '473', status: 'Entregue', tone: 'done', step: 'finalizar' },
  { model: 'Taos', owner: 'Henrique Martins Silva', chassis: '3VVZZZ00000000007', invoiced: '28/11/2026', delivery: 'Não agendada', dn: '602', status: 'Cancelado', tone: 'cancelled', step: 'agendamento' },
  { model: 'Saveiro', owner: 'Isabela Freitas Gomes', chassis: '9BWZZZ00000000008', invoiced: '27/11/2026', delivery: 'Não agendada', dn: '473', status: 'Aguardando preenchimento', tone: 'neutral', step: 'agendamento' },
  { model: 'Amarok', owner: 'João Pedro Ramos', chassis: 'WV1ZZZ00000000009', invoiced: '26/11/2026', delivery: '12/12/2026', dn: '518', status: 'Agendamento confirmado', tone: 'scheduled', step: 'entrega' },
  { model: 'T-Cross', owner: 'Larissa Teixeira Pinto', chassis: '9BWZZZ00000000010', invoiced: '25/11/2026', delivery: 'Não agendada', dn: '473', status: 'Preenchimento pendente', tone: 'attention', step: 'agendamento' },
]

/** Categorias de exemplo do Menu global (no Figma são "Categoria 1…35"). */
export const GLOBAL_CATEGORIES = Array.from({ length: 35 }, (_, i) => `Categoria ${i + 1}`)
