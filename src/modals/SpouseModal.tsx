import { useId, useRef, useState } from 'react'
import type { Pessoa, StatusUniao, Uniao } from '../types'
import { parceiroDe, unioesDe } from '../data/util'
import Avatar from '../components/Avatar'
import Dialog from '../components/Dialog'
import OptionGroup from '../components/OptionGroup'
import { IconAlert, IconHeart, IconHeartBroken } from '../components/Icons'
import CamposPessoa, { type DadosPessoa } from './CamposPessoa'

type Modo = 'nova' | 'existente'

interface Props {
  pessoa: Pessoa
  pessoas: Pessoa[]
  unioes: Uniao[]
  onFechar: () => void
  onSalvar: (mensagem: string) => void
}

/** T7 – Criação de cônjuge ou ex-cônjuge: pessoa nova ou alguém já cadastrado. */
export default function SpouseModal({ pessoa, pessoas, unioes, onFechar, onSalvar }: Props) {
  const idBase = useId()
  const [status, setStatus] = useState<StatusUniao>('casados')
  const [modo, setModo] = useState<Modo>('nova')
  const [dados, setDados] = useState<DadosPessoa>({
    nome: '',
    sexo: pessoa.sexo === 'feminino' ? 'masculino' : 'feminino',
    faixa: 'adulto',
    falecido: false,
  })
  const [busca, setBusca] = useState('')
  const [escolhido, setEscolhido] = useState('')
  const [erroNome, setErroNome] = useState(false)
  const [erroEscolha, setErroEscolha] = useState(false)
  const nomeRef = useRef<HTMLInputElement>(null)

  const atuais = new Set(unioesDe(pessoa.id, unioes).map((u) => parceiroDe(u, pessoa.id)))
  const candidatos = pessoas.filter(
    (p) => p.id !== pessoa.id && !atuais.has(p.id) && p.nome.toLowerCase().includes(busca.trim().toLowerCase()),
  )

  function salvar() {
    const situacao = status === 'casados' ? 'cônjuge' : 'ex-cônjuge'
    if (modo === 'nova') {
      if (!dados.nome.trim()) {
        setErroNome(true)
        nomeRef.current?.focus()
        return
      }
      onSalvar(`Protótipo: ${dados.nome.trim()} não foi adicionado(a) como ${situacao} de verdade.`)
    } else {
      const p = pessoas.find((x) => x.id === escolhido)
      if (!p) {
        setErroEscolha(true)
        return
      }
      onSalvar(`Protótipo: ${p.nome} não foi vinculado(a) como ${situacao} de verdade.`)
    }
  }

  return (
    <Dialog
      titulo={`Adicionar cônjuge de ${pessoa.nome} (${pessoa.parentesco})`}
      onFechar={onFechar}
      rodape={
        <>
          <button type="button" className="btn btn-secundario" onClick={onFechar}>Cancelar</button>
          <button type="button" className="btn btn-primario" onClick={salvar}>Salvar</button>
        </>
      }
    >
      <OptionGroup<StatusUniao>
        legenda="Situação do casal"
        focoInicial
        valor={status}
        onMudar={setStatus}
        opcoes={[
          { valor: 'casados', rotulo: 'Casados', icone: <IconHeart size={16} className="icone-coracao" /> },
          { valor: 'separados', rotulo: 'Separados', icone: <IconHeartBroken size={16} className="icone-partido" /> },
        ]}
      />

      <OptionGroup<Modo>
        legenda="Quem é o cônjuge?"
        valor={modo}
        onMudar={setModo}
        opcoes={[
          { valor: 'nova', rotulo: 'Criar pessoa nova' },
          { valor: 'existente', rotulo: 'Escolher alguém já cadastrado' },
        ]}
      />

      {modo === 'nova' ? (
        <CamposPessoa
          idBase={idBase}
          dados={dados}
          onMudar={(d) => {
            setDados(d)
            if (d.nome.trim()) setErroNome(false)
          }}
          erroNome={erroNome}
          nomeRef={nomeRef}
          semFocoInicial
        />
      ) : (
        <div className="campo">
          <label className="campo-rotulo" htmlFor={`${idBase}-busca`}>Buscar por nome</label>
          <input id={`${idBase}-busca`} className="entrada" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} />
          <fieldset className="lista-escolha">
            <legend className="sr-only">Pessoas cadastradas</legend>
            {candidatos.length === 0 && <p className="campo-dica">Ninguém encontrado.</p>}
            {candidatos.map((p) => (
              <label key={p.id} className={`escolha-item ${escolhido === p.id ? 'escolha-ativa' : ''}`}>
                <input
                  type="radio"
                  name={`${idBase}-pessoa`}
                  value={p.id}
                  checked={escolhido === p.id}
                  onChange={() => {
                    setEscolhido(p.id)
                    setErroEscolha(false)
                  }}
                />
                <Avatar sexo={p.sexo} faixa={p.faixa} falecido={p.falecido} tamanho={40} decorativo />
                <span className="escolha-nome">{p.nome}</span>
                <span className="etiqueta">{p.parentesco}</span>
              </label>
            ))}
          </fieldset>
          {erroEscolha && <p className="campo-erro" role="alert"><IconAlert size={16} /> Escolha uma pessoa da lista</p>}
        </div>
      )}

      <div className="previa previa-parentesco">
        <p className="previa-titulo">Prévia do parentesco</p>
        <p className="campo-dica">Calculada automaticamente na versão final (por exemplo, “Tia por afinidade” se casados ou “Ex-cônjuge do seu tio” se separados).</p>
      </div>
    </Dialog>
  )
}
