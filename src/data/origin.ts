/**
 * De onde veio cada valor do sistema. Mostrado como selo em toda a documentação,
 * para separar o que é retrato do portal do que é decisão de design.
 */
export type Origin = 'medido' | 'consolidado' | 'proposto'

export const ORIGIN_INFO: Record<Origin, { label: string; description: string }> = {
  medido: {
    label: 'Medido',
    description: 'Lido do portal como está, nos estilos computados das telas.',
  },
  consolidado: {
    label: 'Consolidado',
    description: 'Escolhido entre valores quase iguais encontrados no portal; os originais ficam listados.',
  },
  proposto: {
    label: 'Proposto',
    description: 'Não existe no portal. Definido para o sistema e pendente de validação com a marca.',
  },
}
