import { useId, useRef, useState } from 'react'
import type { Pessoa, Uniao } from '../types'
import { buscarPessoa, parceiroDe, unioesDe } from '../data/util'
import Avatar from '../components/Avatar'
import Dialog from '../components/Dialog'
import { IconHeart, IconHeartBroken } from '../components/Icons'
import CamposPessoa, { type DadosPessoa } from './CamposPessoa'

interface Props {
  pessoa: Pessoa
  pessoas: Pessoa[]
  unioes: Uniao[]
  onFechar: () => void
  onSalvar: (dados: DadosPessoa) => void
  onAlternarUniao: (uniaoId: string) => void
  onAdicionarConjuge: () => void
}

/** T5 – Formulário de edição, com a seção de cônjuges e ex-cônjuges. */
export default function EditPersonModal({ pessoa, pessoas, unioes, onFechar, onSalvar, onAlternarUniao, onAdicionarConjuge }: Props) {
  const idBase = useId()
  const [dados, setDados] = useState<DadosPessoa>({ nome: pessoa.nome, sexo: pessoa.sexo, faixa: pessoa.faixa, falecido: pessoa.falecido })
  const [erro, setErro] = useState(false)
  const nomeRef = useRef<HTMLInputElement>(null)
  const vinculos = unioesDe(pessoa.id, unioes)

  function salvar() {
    if (!dados.nome.trim()) {
      setErro(true)
      nomeRef.current?.focus()
      return
    }
    onSalvar({ ...dados, nome: dados.nome.trim() })
  }

  return (
    <Dialog
      titulo={`Editar ${pessoa.nome} (${pessoa.parentesco})`}
      onFechar={onFechar}
      rodape={
        <>
          <button type="button" className="btn btn-secundario" onClick={onFechar}>Cancelar</button>
          <button type="button" className="btn btn-primario" onClick={salvar}>Salvar</button>
        </>
      }
    >
      {pessoa.eu && <p className="aviso">Você é sempre o “Eu” da árvore.</p>}

      <CamposPessoa
        idBase={idBase}
        dados={dados}
        onMudar={(d) => {
          setDados(d)
          if (d.nome.trim()) setErro(false)
        }}
        erroNome={erro}
        nomeRef={nomeRef}
        semFalecido={pessoa.eu}
      />

      <section className="secao-conjuges" aria-labelledby={`${idBase}-conjuges`}>
        <h3 id={`${idBase}-conjuges`} className="secao-titulo">Cônjuges e ex-cônjuges</h3>
        {vinculos.length === 0 && <p className="campo-dica">Nenhum cônjuge cadastrado.</p>}
        <ul className="lista-conjuges">
          {vinculos.map((u) => {
            const parceiro = buscarPessoa(pessoas, parceiroDe(u, pessoa.id))
            if (!parceiro) return null
            const casados = u.status === 'casados'
            return (
              <li key={u.id} className="conjuge-item">
                <Avatar sexo={parceiro.sexo} faixa={parceiro.faixa} falecido={parceiro.falecido} tamanho={40} decorativo />
                <span className="conjuge-nome">{parceiro.nome}</span>
                <button
                  type="button"
                  aria-describedby={`${idBase}-troca`}
                  className={`interruptor ${casados ? 'interruptor-ligado' : ''}`}
                  onClick={() => onAlternarUniao(u.id)}
                >
                  <span className="interruptor-trilho" aria-hidden="true">
                    <span className="interruptor-botao">
                      {casados ? <IconHeart size={14} /> : <IconHeartBroken size={14} />}
                    </span>
                  </span>
                  <span className="interruptor-texto">{casados ? 'Casados' : 'Separados'}</span>
                  <span className="sr-only"> com {parceiro.nome}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <p id={`${idBase}-troca`} className="campo-dica">
          Aperte o botão para trocar entre casados e separados. A troca vale na hora. “Cancelar” não desfaz essa troca.
        </p>
        <button type="button" className="btn btn-secundario" onClick={onAdicionarConjuge}>Adicionar cônjuge</button>
      </section>
    </Dialog>
  )
}
