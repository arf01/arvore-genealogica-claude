import type { Pessoa, Uniao } from '../types'
import { buscarPessoa, parceiroDe, unioesDe } from '../data/util'
import Avatar from './Avatar'
import { Etiqueta, SeloFalecido } from './Etiqueta'
import { IconHeart, IconHeartBroken } from './Icons'
import PersonMenu, { type AcaoMenu } from './PersonMenu'

interface Props {
  pessoa: Pessoa
  pessoas: Pessoa[]
  unioes: Uniao[]
  onAcao: (acao: AcaoMenu) => void
}

/** Card de pessoa do editor (T2). */
export default function PersonCard({ pessoa, pessoas, unioes, onAcao }: Props) {
  const fem = pessoa.sexo === 'feminino'
  const vinculos = unioesDe(pessoa.id, unioes)

  return (
    <article className={`card-pessoa ${pessoa.eu ? 'card-eu' : ''}`} aria-label={`${pessoa.nome} – ${pessoa.parentesco}`}>
      <div className="card-topo">
        <Avatar sexo={pessoa.sexo} faixa={pessoa.faixa} falecido={pessoa.falecido} tamanho={64} />
        <PersonMenu pessoa={pessoa} onEscolher={onAcao} />
      </div>
      <h3 className="card-nome" title={pessoa.nome}>{pessoa.nome}</h3>
      <Etiqueta pessoa={pessoa} />
      <SeloFalecido pessoa={pessoa} />
      {vinculos.length > 0 && (
        <ul className="card-conjuges">
          {vinculos.map((u) => {
            const parceiro = buscarPessoa(pessoas, parceiroDe(u, pessoa.id))
            if (!parceiro) return null
            const casados = u.status === 'casados'
            return (
              <li key={u.id}>
                {casados ? (
                  <IconHeart size={16} className="icone-coracao" />
                ) : (
                  <IconHeartBroken size={16} className="icone-partido" />
                )}
                {casados ? (fem ? 'casada com ' : 'casado com ') : fem ? 'separada de ' : 'separado de '}
                {parceiro.nome}
              </li>
            )
          })}
        </ul>
      )}
    </article>
  )
}
