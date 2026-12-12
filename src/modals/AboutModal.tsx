import { useId, useState } from 'react'
import type { Pessoa } from '../types'
import Avatar from '../components/Avatar'
import Dialog from '../components/Dialog'

interface Props {
  pessoa: Pessoa
  onFechar: () => void
  onSalvar: (texto: string) => void
}

/** T6 – Sobre a pessoa: texto livre com a história e as lembranças. */
export default function AboutModal({ pessoa, onFechar, onSalvar }: Props) {
  const id = useId()
  const [texto, setTexto] = useState(pessoa.sobre)

  function cancelar() {
    if (texto !== pessoa.sobre && !window.confirm('Descartar o que você escreveu?')) return
    onFechar()
  }

  return (
    <Dialog
      largura="larga"
      titulo={
        <span className="titulo-com-avatar">
          <Avatar sexo={pessoa.sexo} faixa={pessoa.faixa} falecido={pessoa.falecido} tamanho={40} decorativo />
          Sobre {pessoa.nome} · {pessoa.parentesco}
        </span>
      }
      onFechar={cancelar}
      rodape={
        <>
          <button type="button" className="btn btn-secundario" onClick={cancelar}>Cancelar</button>
          <button type="button" className="btn btn-primario" onClick={() => onSalvar(texto)}>Salvar</button>
        </>
      }
    >
      <div className="campo">
        <label className="campo-rotulo" htmlFor={id}>Conte a história e as lembranças desta pessoa</label>
        <textarea
          id={id}
          data-autofocus
          className="entrada area-texto"
          rows={8}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Onde nasceu, do que gostava, uma lembrança especial…"
          aria-describedby={`${id}-dica`}
        />
        <p id={`${id}-dica`} className="campo-dica">Opcional. Pode escrever quanto quiser.</p>
      </div>
    </Dialog>
  )
}
