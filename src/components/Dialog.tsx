import { useEffect, useId, useRef, type ReactNode } from 'react'
import { IconClose } from './Icons'

interface Props {
  titulo: ReactNode
  onFechar: () => void
  children: ReactNode
  rodape?: ReactNode
  largura?: 'normal' | 'larga'
  /** Só a T9 (somente leitura) fecha com clique fora; nas janelas com formulário isso apagaria o que foi digitado. */
  fecharClicandoFora?: boolean
}

/**
 * Janela (modal) baseada no <dialog> nativo: escurece o fundo, prende o foco e
 * fecha com Esc ou com o botão ×. Ao abrir, o foco vai para o primeiro campo
 * marcado com data-autofocus (se houver).
 */
export default function Dialog({ titulo, onFechar, children, rodape, largura = 'normal', fecharClicandoFora = false }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const tituloId = useId()

  useEffect(() => {
    const dialogo = ref.current
    if (dialogo && !dialogo.open) {
      dialogo.showModal()
      dialogo.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    }
    return () => {
      if (dialogo?.open) dialogo.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={`dialogo dialogo-${largura}`}
      aria-labelledby={tituloId}
      onCancel={(e) => {
        e.preventDefault()
        onFechar()
      }}
      onClick={(e) => {
        if (fecharClicandoFora && e.target === ref.current) onFechar()
      }}
    >
      <div className="dialogo-conteudo">
        <header className="dialogo-cabecalho">
          <h2 id={tituloId} className="dialogo-titulo">{titulo}</h2>
          <button type="button" className="btn-icone" onClick={onFechar} aria-label="Fechar janela" title="Fechar janela">
            <IconClose size={24} />
          </button>
        </header>
        <div className="dialogo-corpo">{children}</div>
        {rodape && <footer className="dialogo-rodape">{rodape}</footer>}
      </div>
    </dialog>
  )
}
