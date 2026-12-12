import type { Pessoa, Tema, Uniao } from '../types'

/** Chave dos dados da família no localStorage do navegador. */
export const CHAVE_ARMAZENAMENTO = 'arvore-da-familia-prototipo'

/**
 * Chave da escolha de tema (RF10). Fica separada dos dados: é guardada também antes do cadastro
 * do "Eu" e o "Recomeçar" não a apaga. O mesmo nome é lido pelo script de tema do index.html.
 */
export const CHAVE_TEMA = 'arvore-da-familia-tema'

/** Chave do zoom da árvore (T8). O "Recomeçar" apaga junto com os dados. */
export const CHAVE_ZOOM = 'arvore-da-familia-zoom'

export interface EstadoGuardado {
  pessoas: Pessoa[]
  unioes: Uniao[]
}

/** Lê os dados guardados. Se não houver nada, ou se estiver inválido, devolve null (o protótipo começa na T1). */
export function lerEstado(): EstadoGuardado | null {
  try {
    const texto = window.localStorage.getItem(CHAVE_ARMAZENAMENTO)
    if (!texto) return null
    const dados = JSON.parse(texto) as Partial<EstadoGuardado>
    if (!Array.isArray(dados.pessoas) || !Array.isArray(dados.unioes)) return null
    if (!dados.pessoas.some((p) => p.eu)) return null
    return { pessoas: dados.pessoas, unioes: dados.unioes }
  } catch {
    return null
  }
}

export function guardarEstado(estado: EstadoGuardado): void {
  try {
    window.localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(estado))
  } catch {
    // Navegador sem espaço ou com armazenamento bloqueado: o protótipo continua funcionando, só não guarda.
  }
}

/** Apaga os dados da família e o zoom da árvore. A escolha de tema continua guardada. */
export function apagarEstado(): void {
  try {
    window.localStorage.removeItem(CHAVE_ARMAZENAMENTO)
    window.localStorage.removeItem(CHAVE_ZOOM)
  } catch {
    // Nada a fazer.
  }
}

export function lerTema(): Tema | null {
  try {
    const tema = window.localStorage.getItem(CHAVE_TEMA)
    return tema === 'light' || tema === 'dark' ? tema : null
  } catch {
    return null
  }
}

export function guardarTema(tema: Tema): void {
  try {
    window.localStorage.setItem(CHAVE_TEMA, tema)
  } catch {
    // Nada a fazer.
  }
}

/** Lê o zoom guardado, se estiver dentro dos limites informados. */
export function lerZoom(minimo: number, maximo: number): number | null {
  try {
    const zoom = Number(window.localStorage.getItem(CHAVE_ZOOM))
    return Number.isFinite(zoom) && zoom >= minimo && zoom <= maximo ? zoom : null
  } catch {
    return null
  }
}

export function guardarZoom(zoom: number): void {
  try {
    window.localStorage.setItem(CHAVE_ZOOM, String(zoom))
  } catch {
    // Nada a fazer.
  }
}
