import type { Faixa, Pessoa, Sexo, Tema, Uniao } from '../types'

export const nomesFaixa: Record<Faixa, string> = {
  bebe: 'Bebê',
  crianca: 'Criança',
  jovem: 'Jovem',
  adulto: 'Adulto',
  idoso: 'Idoso',
}

const descricaoViva: Record<Sexo, Record<Faixa, string>> = {
  feminino: { bebe: 'bebê menina', crianca: 'menina', jovem: 'moça', adulto: 'mulher adulta', idoso: 'senhora idosa' },
  masculino: { bebe: 'bebê menino', crianca: 'menino', jovem: 'rapaz', adulto: 'homem adulto', idoso: 'senhor idoso' },
}

export function ehAnjinho(faixa: Faixa, falecido: boolean): boolean {
  return falecido && (faixa === 'bebe' || faixa === 'crianca')
}

export function ehCaveirinha(faixa: Faixa, falecido: boolean): boolean {
  return falecido && !ehAnjinho(faixa, falecido)
}

/** Texto alternativo do avatar, conforme a tabela do design system (seção 7). */
export function textoAvatar(sexo: Sexo, faixa: Faixa, falecido: boolean): string {
  const base = descricaoViva[sexo][faixa]
  if (ehAnjinho(faixa, falecido)) return `Avatar de anjinho, ${base}`
  if (ehCaveirinha(faixa, falecido)) return `Avatar de caveirinha, ${base}`
  return `Avatar de ${base}`
}

export function textoFalecido(sexo: Sexo): string {
  return sexo === 'feminino' ? 'Falecida' : 'Falecido'
}

export function unioesDe(pessoaId: string, unioes: Uniao[]): Uniao[] {
  return unioes.filter((u) => u.aId === pessoaId || u.bId === pessoaId)
}

export function parceiroDe(uniao: Uniao, pessoaId: string): string {
  return uniao.aId === pessoaId ? uniao.bId : uniao.aId
}

export function buscarPessoa(pessoas: Pessoa[], id: string | undefined): Pessoa | undefined {
  return pessoas.find((p) => p.id === id)
}

export function temaInicial(): Tema {
  const atual = document.documentElement.dataset.theme
  if (atual === 'light' || atual === 'dark') return atual
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
