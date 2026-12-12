import type { RefObject } from 'react'
import type { Faixa, Sexo } from '../types'
import { nomesFaixa } from '../data/util'
import Avatar from '../components/Avatar'
import OptionGroup from '../components/OptionGroup'
import { IconAlert } from '../components/Icons'

export interface DadosPessoa {
  nome: string
  sexo: Sexo
  faixa: Faixa
  falecido: boolean
}

interface Props {
  idBase: string
  dados: DadosPessoa
  onMudar: (dados: DadosPessoa) => void
  erroNome: boolean
  nomeRef: RefObject<HTMLInputElement | null>
  sexoTravado?: boolean
  semFalecido?: boolean
  /** Na T7 o foco inicial vai para a primeira pergunta da janela, e não para o nome. */
  semFocoInicial?: boolean
}

const faixas = (Object.keys(nomesFaixa) as Faixa[]).map((f) => ({ valor: f, rotulo: nomesFaixa[f] }))

/** Campos comuns aos formulários de pessoa (T3, T5 e T7): nome, sexo, faixa etária, falecido e prévia do avatar. */
export default function CamposPessoa({ idBase, dados, onMudar, erroNome, nomeRef, sexoTravado, semFalecido, semFocoInicial }: Props) {
  const idNome = `${idBase}-nome`
  return (
    <>
      <div className="campo">
        <label className="campo-rotulo" htmlFor={idNome}>Nome (obrigatório)</label>
        <input
          ref={nomeRef}
          id={idNome}
          data-autofocus={semFocoInicial ? undefined : true}
          className={`entrada ${erroNome ? 'entrada-erro' : ''}`}
          value={dados.nome}
          onChange={(e) => onMudar({ ...dados, nome: e.target.value })}
          aria-invalid={erroNome}
          aria-describedby={erroNome ? `${idNome}-erro` : undefined}
        />
        {erroNome && (
          <p id={`${idNome}-erro`} className="campo-erro"><IconAlert size={16} /> Digite o nome da pessoa</p>
        )}
      </div>

      <OptionGroup<Sexo>
        legenda="Sexo"
        valor={dados.sexo}
        onMudar={(sexo) => onMudar({ ...dados, sexo })}
        desabilitado={sexoTravado}
        dica={sexoTravado ? 'Definido pela relação escolhida.' : undefined}
        opcoes={[{ valor: 'feminino', rotulo: 'Feminino' }, { valor: 'masculino', rotulo: 'Masculino' }]}
      />

      <OptionGroup<Faixa> legenda="Faixa etária" valor={dados.faixa} onMudar={(faixa) => onMudar({ ...dados, faixa })} opcoes={faixas} />

      {!semFalecido && (
        <div className="campo">
          <label className="caixa-marcar">
            <input type="checkbox" checked={dados.falecido} onChange={(e) => onMudar({ ...dados, falecido: e.target.checked })} />
            <span>{dados.sexo === 'feminino' ? 'Falecida' : 'Falecido'}</span>
          </label>
        </div>
      )}

      <div className="previa">
        <Avatar sexo={dados.sexo} faixa={dados.faixa} falecido={!semFalecido && dados.falecido} tamanho={64} />
        <div>
          <p className="previa-titulo">Prévia do avatar</p>
          <p className="campo-dica">Muda conforme sexo, faixa etária e falecimento.</p>
        </div>
      </div>
    </>
  )
}
