import type { Pessoa } from '../types'
import { textoFalecido } from '../data/util'
import { IconFlower } from './Icons'

/** Etiqueta de parentesco (design system 6.5), com o caminho por extenso para "Parente distante". */
export function Etiqueta({ pessoa }: { pessoa: Pessoa }) {
  return (
    <span className="etiqueta-bloco">
      <span className={`etiqueta ${pessoa.eu ? 'etiqueta-eu' : ''}`}>{pessoa.parentesco}</span>
      {pessoa.caminho && <span className="caminho">{pessoa.caminho}</span>}
    </span>
  )
}

export function SeloFalecido({ pessoa }: { pessoa: Pessoa }) {
  if (!pessoa.falecido) return null
  return (
    <span className="selo-falecido">
      <IconFlower size={14} />
      {textoFalecido(pessoa.sexo)}
    </span>
  )
}
