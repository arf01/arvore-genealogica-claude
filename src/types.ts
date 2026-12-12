export type Sexo = 'feminino' | 'masculino'
export type Faixa = 'bebe' | 'crianca' | 'jovem' | 'adulto' | 'idoso'
export type StatusUniao = 'casados' | 'separados'
export type Tema = 'light' | 'dark'

export interface Pessoa {
  id: string
  nome: string
  sexo: Sexo
  faixa: Faixa
  falecido: boolean
  /** No protótipo, o parentesco é fixo (ainda não é calculado). */
  parentesco: string
  /** Caminho por extenso, só para "Parente distante". */
  caminho?: string
  geracao: number
  paiId?: string
  maeId?: string
  sobre: string
  eu?: boolean
}

export interface Uniao {
  id: string
  aId: string
  bId: string
  status: StatusUniao
}

export type RelacaoNova = 'pai' | 'mae' | 'filho' | 'irmao'

export type Modal =
  | { tipo: 'adicionar'; pessoaId: string; relacao: RelacaoNova }
  | { tipo: 'editar'; pessoaId: string }
  | { tipo: 'sobre'; pessoaId: string }
  | { tipo: 'conjuge'; pessoaId: string }
  | { tipo: 'detalhe'; pessoaId: string }
