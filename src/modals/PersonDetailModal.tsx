import type { Pessoa } from '../types'
import Avatar from '../components/Avatar'
import Dialog from '../components/Dialog'
import { Etiqueta, SeloFalecido } from '../components/Etiqueta'

interface Props {
  pessoa: Pessoa
  onFechar: () => void
}

/** T9 – Detalhe da pessoa na árvore (somente leitura). */
export default function PersonDetailModal({ pessoa, onFechar }: Props) {
  return (
    <Dialog
      titulo={pessoa.nome}
      onFechar={onFechar}
      fecharClicandoFora
      rodape={<button type="button" className="btn btn-primario" onClick={onFechar}>Fechar</button>}
    >
      <div className="detalhe-topo">
        <Avatar sexo={pessoa.sexo} faixa={pessoa.faixa} falecido={pessoa.falecido} tamanho={96} />
        <div className="detalhe-info">
          <Etiqueta pessoa={pessoa} />
          <SeloFalecido pessoa={pessoa} />
        </div>
      </div>
      <h3 className="secao-titulo">Sobre a pessoa</h3>
      {pessoa.sobre.trim() ? (
        <p className="texto-sobre">{pessoa.sobre}</p>
      ) : (
        <p className="campo-dica">Ainda não há histórias sobre esta pessoa.</p>
      )}
    </Dialog>
  )
}
