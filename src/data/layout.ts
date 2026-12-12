import type { Pessoa, Uniao } from '../types'

/**
 * Posições fixas da árvore no protótipo (coluna e linha).
 * O posicionamento automático fica para o desenvolvimento.
 */
export const posicoes: Record<string, { col: number; linha: number }> = {
  antonio: { col: 3, linha: 0 },
  lourdes: { col: 4, linha: 0 },
  roberto: { col: 0, linha: 1 },
  sonia: { col: 1, linha: 1 },
  carlos: { col: 2, linha: 1 },
  vera: { col: 3, linha: 1 },
  rita: { col: 4, linha: 1 },
  jorge: { col: 5, linha: 1 },
  joao: { col: 0, linha: 2 },
  eu: { col: 1, linha: 2 },
  miguel: { col: 2, linha: 2 },
  pedro: { col: 3, linha: 2 },
  lucas: { col: 4.5, linha: 2 },
  ana: { col: 0.5, linha: 3 },
  bia: { col: 0.5, linha: 4 },
}

export const CARD_L = 168
export const CARD_A = 184
const COL = 230
const LINHA = CARD_A + 96
const MARGEM = 48

export interface Caixa {
  x: number
  y: number
}

export function caixaDe(id: string): Caixa | undefined {
  const p = posicoes[id]
  if (!p) return undefined
  return { x: MARGEM + p.col * COL, y: MARGEM + p.linha * LINHA }
}

export function tamanhoArvore(): { largura: number; altura: number } {
  const valores = Object.values(posicoes)
  const maxCol = Math.max(...valores.map((p) => p.col))
  const maxLinha = Math.max(...valores.map((p) => p.linha))
  return {
    largura: MARGEM * 2 + maxCol * COL + CARD_L,
    altura: MARGEM * 2 + maxLinha * LINHA + CARD_A,
  }
}

export interface LinhaCasal {
  id: string
  x1: number
  x2: number
  y: number
  status: Uniao['status']
}

export interface LinhaFilhos {
  id: string
  d: string
}

/** Calcula as linhas de casal e as linhas até os filhos a partir das posições. */
export function linhasDaArvore(pessoas: Pessoa[], unioes: Uniao[]) {
  const casais: LinhaCasal[] = []
  const filhos: LinhaFilhos[] = []

  for (const u of unioes) {
    const a = caixaDe(u.aId)
    const b = caixaDe(u.bId)
    if (!a || !b) continue
    const [esq, dir] = a.x < b.x ? [a, b] : [b, a]
    const y = esq.y + CARD_A / 2
    const x1 = esq.x + CARD_L
    const x2 = dir.x
    casais.push({ id: u.id, x1, x2, y, status: u.status })

    const meioX = (x1 + x2) / 2
    const ids = new Set([u.aId, u.bId])
    const criancas = pessoas.filter(
      (p) => p.paiId && p.maeId && ids.has(p.paiId) && ids.has(p.maeId),
    )
    const caminho = rotaFilhos(meioX, y, esq.y + CARD_A, criancas)
    if (caminho) filhos.push({ id: `f-${u.id}`, d: caminho })
  }

  // Filhos com só um dos pais cadastrado: a linha sai da base do card desse pai ou mãe.
  for (const p of pessoas) {
    const unico = p.paiId && !p.maeId ? p.paiId : !p.paiId && p.maeId ? p.maeId : undefined
    if (!unico) continue
    const pai = caixaDe(unico)
    if (!pai) continue
    const caminho = rotaFilhos(pai.x + CARD_L / 2, pai.y + CARD_A, pai.y + CARD_A, [p])
    if (caminho) filhos.push({ id: `f-unico-${p.id}`, d: caminho })
  }

  return { casais, filhos }
}

/** Desce do ponto de origem até o meio do vão entre gerações e se divide até o topo de cada filho. */
function rotaFilhos(origemX: number, origemY: number, baseCards: number, criancas: Pessoa[]): string | null {
  const alvos = criancas
    .map((c) => caixaDe(c.id))
    .filter((c): c is Caixa => Boolean(c))
    .map((c) => ({ x: c.x + CARD_L / 2, y: c.y }))
  if (alvos.length === 0) return null

  const barraY = baseCards + (LINHA - CARD_A) / 2
  const xs = [origemX, ...alvos.map((a) => a.x)]
  const partes = [`M ${origemX} ${origemY} V ${barraY}`, `M ${Math.min(...xs)} ${barraY} H ${Math.max(...xs)}`]
  for (const a of alvos) partes.push(`M ${a.x} ${barraY} V ${a.y}`)
  return partes.join(' ')
}
