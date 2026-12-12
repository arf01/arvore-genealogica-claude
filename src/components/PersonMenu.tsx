import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { Pessoa } from '../types'
import { IconBook, IconChevron, IconHeart, IconPencil, IconUserPlus } from './Icons'

export type AcaoMenu = 'editar' | 'sobre' | 'pai' | 'mae' | 'filho' | 'irmao' | 'conjuge'

interface Item {
  acao: AcaoMenu
  rotulo: string
  icone: ReactNode
  desabilitado?: boolean
  separadorAntes?: boolean
}

interface Props {
  pessoa: Pessoa
  onEscolher: (acao: AcaoMenu) => void
}

/** Menu da setinha (T4): Editar, Sobre a pessoa e as ações de adicionar parentes. */
export default function PersonMenu({ pessoa, onEscolher }: Props) {
  const [aberto, setAberto] = useState(false)
  const raizRef = useRef<HTMLDivElement>(null)
  const botaoRef = useRef<HTMLButtonElement>(null)
  const itensRef = useRef<(HTMLButtonElement | null)[]>([])
  const menuId = useId()

  const itens: Item[] = [
    { acao: 'editar', rotulo: 'Editar', icone: <IconPencil /> },
    { acao: 'sobre', rotulo: 'Sobre a pessoa', icone: <IconBook /> },
    { acao: 'pai', rotulo: 'Adicionar pai', icone: <IconUserPlus />, desabilitado: Boolean(pessoa.paiId), separadorAntes: true },
    { acao: 'mae', rotulo: 'Adicionar mãe', icone: <IconUserPlus />, desabilitado: Boolean(pessoa.maeId) },
    { acao: 'filho', rotulo: 'Adicionar filho(a)', icone: <IconUserPlus /> },
    { acao: 'irmao', rotulo: 'Adicionar irmão(ã)', icone: <IconUserPlus /> },
    { acao: 'conjuge', rotulo: 'Adicionar cônjuge', icone: <IconHeart size={18} /> },
  ]

  useEffect(() => {
    if (!aberto) return
    itensRef.current[0]?.focus()
    const aoClicarFora = (e: MouseEvent) => {
      if (raizRef.current && !raizRef.current.contains(e.target as Node)) setAberto(false)
    }
    document.addEventListener('mousedown', aoClicarFora)
    return () => document.removeEventListener('mousedown', aoClicarFora)
  }, [aberto])

  function fechar(devolverFoco: boolean) {
    setAberto(false)
    if (devolverFoco) botaoRef.current?.focus()
  }

  function aoTeclar(e: KeyboardEvent<HTMLDivElement>) {
    const lista = itensRef.current.filter((el): el is HTMLButtonElement => Boolean(el))
    const atual = lista.indexOf(document.activeElement as HTMLButtonElement)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const passo = e.key === 'ArrowDown' ? 1 : -1
      lista[(atual + passo + lista.length) % lista.length]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      lista[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      lista[lista.length - 1]?.focus()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      fechar(true)
    } else if (e.key === 'Tab') {
      fechar(false)
    }
  }

  return (
    <div className="menu-raiz" ref={raizRef}>
      <button
        ref={botaoRef}
        id={`opcoes-${pessoa.id}`}
        type="button"
        className="btn-icone btn-setinha"
        aria-haspopup="menu"
        aria-expanded={aberto}
        aria-controls={aberto ? menuId : undefined}
        aria-label={`Opções de ${pessoa.nome} – ${pessoa.parentesco}`}
        onClick={() => setAberto((v) => !v)}
      >
        <IconChevron size={20} />
      </button>

      {aberto && (
        <div className="menu" role="menu" id={menuId} aria-label={`Opções de ${pessoa.nome}`} onKeyDown={aoTeclar}>
          {itens.map((item, i) => (
            <div key={item.acao} role="none">
              {item.separadorAntes && <div className="menu-separador" role="separator" />}
              <button
                ref={(el) => {
                  itensRef.current[i] = el
                }}
                type="button"
                role="menuitem"
                className="menu-item"
                aria-disabled={item.desabilitado || undefined}
                onClick={() => {
                  if (item.desabilitado) return
                  setAberto(false)
                  onEscolher(item.acao)
                }}
              >
                {item.icone}
                <span>{item.rotulo}</span>
                {item.desabilitado && <span className="menu-dica">Já cadastrado</span>}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
