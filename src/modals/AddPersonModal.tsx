import { useId, useRef, useState } from 'react'
import type { Pessoa, RelacaoNova, Sexo, Uniao } from '../types'
import { buscarPessoa, parceiroDe, unioesDe } from '../data/util'
import Dialog from '../components/Dialog'
import OptionGroup from '../components/OptionGroup'
import CamposPessoa, { type DadosPessoa } from './CamposPessoa'

type PaisEmComum = 'ambos' | 'pai' | 'mae'

interface Props {
  origem: Pessoa
  relacao: RelacaoNova
  pessoas: Pessoa[]
  unioes: Uniao[]
  onFechar: () => void
  onSalvar: (mensagem: string) => void
}

const nomeRelacao: Record<RelacaoNova, string> = { pai: 'pai', mae: 'mãe', filho: 'filho(a)', irmao: 'irmão(ã)' }

/** T3 – Formulário de pessoa (adicionar parente). */
export default function AddPersonModal({ origem, relacao, pessoas, unioes, onFechar, onSalvar }: Props) {
  const idBase = useId()
  const sexoInicial: Sexo = relacao === 'mae' ? 'feminino' : 'masculino'
  const [dados, setDados] = useState<DadosPessoa>({ nome: '', sexo: sexoInicial, faixa: 'adulto', falecido: false })
  const [erro, setErro] = useState(false)
  const [paisEmComum, setPaisEmComum] = useState<PaisEmComum>('ambos')
  const [outro, setOutro] = useState('nao-informado')
  const nomeRef = useRef<HTMLInputElement>(null)

  // Pergunta sobre o outro pai/mãe (RF02, critério 5)
  let pergunta: { rotulo: string; opcoes: Pessoa[]; nenhum: string } | null = null
  if (relacao === 'filho') {
    const conjuges = unioesDe(origem.id, unioes)
      .map((u) => buscarPessoa(pessoas, parceiroDe(u, origem.id)))
      .filter((p): p is Pessoa => Boolean(p))
    if (conjuges.length > 0) pergunta = { rotulo: 'O outro pai/mãe é', opcoes: conjuges, nenhum: 'Não informado' }
  } else if (relacao === 'irmao' && paisEmComum !== 'ambos') {
    const comumId = paisEmComum === 'pai' ? origem.paiId : origem.maeId
    const excluirId = paisEmComum === 'pai' ? origem.maeId : origem.paiId
    if (comumId) {
      const candidatos = unioesDe(comumId, unioes)
        .map((u) => parceiroDe(u, comumId))
        .filter((id) => id !== excluirId)
        .map((id) => buscarPessoa(pessoas, id))
        .filter((p): p is Pessoa => Boolean(p))
      if (candidatos.length > 0) {
        pergunta =
          paisEmComum === 'pai'
            ? { rotulo: 'Quem é a mãe dele(a)?', opcoes: candidatos, nenhum: 'Não informada' }
            : { rotulo: 'Quem é o pai dele(a)?', opcoes: candidatos, nenhum: 'Não informado' }
      }
    }
  }

  function previaParentesco(): string {
    if (!origem.eu) return 'Será calculado automaticamente na versão final.'
    const f = dados.sexo === 'feminino'
    if (relacao === 'pai') return 'Pai'
    if (relacao === 'mae') return 'Mãe'
    if (relacao === 'filho') return f ? 'Filha' : 'Filho'
    if (paisEmComum === 'ambos') return f ? 'Irmã' : 'Irmão'
    return f ? 'Meia-irmã' : 'Meio-irmão'
  }

  function salvar() {
    if (!dados.nome.trim()) {
      setErro(true)
      nomeRef.current?.focus()
      return
    }
    onSalvar(`Protótipo: ${dados.nome.trim()} não foi adicionado(a) de verdade. Isso será feito no desenvolvimento.`)
  }

  return (
    <Dialog
      titulo={`Adicionar ${nomeRelacao[relacao]} de ${origem.nome} (${origem.parentesco})`}
      onFechar={onFechar}
      rodape={
        <>
          <button type="button" className="btn btn-secundario" onClick={onFechar}>Cancelar</button>
          <button type="button" className="btn btn-primario" onClick={salvar}>Salvar</button>
        </>
      }
    >
      <CamposPessoa
        idBase={idBase}
        dados={dados}
        onMudar={(d) => {
          setDados(d)
          if (d.nome.trim()) setErro(false)
        }}
        erroNome={erro}
        nomeRef={nomeRef}
        sexoTravado={relacao === 'pai' || relacao === 'mae'}
      />

      {relacao === 'irmao' && (
        <OptionGroup<PaisEmComum>
          legenda="Pais em comum"
          valor={paisEmComum}
          onMudar={(v) => {
            setPaisEmComum(v)
            setOutro('nao-informado')
          }}
          opcoes={[
            { valor: 'ambos', rotulo: 'Mesmos pais' },
            { valor: 'pai', rotulo: 'Só o mesmo pai' },
            { valor: 'mae', rotulo: 'Só a mesma mãe' },
          ]}
          dica={paisEmComum === 'ambos' ? undefined : 'Esta opção cria um meio-irmão ou meia-irmã.'}
        />
      )}

      {pergunta && (
        <div className="campo">
          <label className="campo-rotulo" htmlFor={`${idBase}-outro`}>{pergunta.rotulo}</label>
          <select id={`${idBase}-outro`} className="entrada" value={outro} onChange={(e) => setOutro(e.target.value)}>
            {pergunta.opcoes.map((p) => (
              <option key={p.id} value={p.id}>{p.nome} ({p.parentesco})</option>
            ))}
            <option value="nao-informado">{pergunta.nenhum}</option>
          </select>
        </div>
      )}

      <div className="previa previa-parentesco">
        <p className="previa-titulo">Esta pessoa será:</p>
        {origem.eu ? <span className="etiqueta">{previaParentesco()}</span> : <p className="campo-dica">{previaParentesco()}</p>}
      </div>
    </Dialog>
  )
}
