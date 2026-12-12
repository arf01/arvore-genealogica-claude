import { useId, type ReactNode } from 'react'
import { IconCheck } from './Icons'

interface Opcao<T extends string> {
  valor: T
  rotulo: string
  icone?: ReactNode
}

interface Props<T extends string> {
  legenda: string
  opcoes: Opcao<T>[]
  valor: T
  onMudar: (valor: T) => void
  desabilitado?: boolean
  dica?: string
  /** Quando verdadeiro, a opção marcada recebe o foco ao abrir a janela (data-autofocus). */
  focoInicial?: boolean
}

/** Grupo de "pílulas" (botões de opção). A selecionada tem cor e ✓, para não depender só da cor. */
export default function OptionGroup<T extends string>({ legenda, opcoes, valor, onMudar, desabilitado, dica, focoInicial }: Props<T>) {
  const nome = useId()
  return (
    <fieldset className="campo">
      <legend className="campo-rotulo">{legenda}</legend>
      <div className="pilulas">
        {opcoes.map((o) => (
          <label key={o.valor} className={`pilula ${o.valor === valor ? 'pilula-ativa' : ''} ${desabilitado ? 'pilula-travada' : ''}`}>
            <input
              type="radio"
              name={nome}
              value={o.valor}
              checked={o.valor === valor}
              data-autofocus={focoInicial && o.valor === valor ? true : undefined}
              disabled={desabilitado && o.valor !== valor}
              onChange={() => onMudar(o.valor)}
            />
            {o.valor === valor && <IconCheck size={16} />}
            {o.icone}
            <span>{o.rotulo}</span>
          </label>
        ))}
      </div>
      {dica && <p className="campo-dica">{dica}</p>}
    </fieldset>
  )
}
