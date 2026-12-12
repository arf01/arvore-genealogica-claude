import { useRef, useState, type FormEvent } from 'react'
import type { Faixa, Sexo, Tema } from '../types'
import { nomesFaixa } from '../data/util'
import Avatar from '../components/Avatar'
import OptionGroup from '../components/OptionGroup'
import ThemeToggle from '../components/ThemeToggle'
import { IconAlert } from '../components/Icons'

interface Props {
  tema: Tema
  onAlternarTema: () => void
  onComecar: (dados: { nome: string; sexo: Sexo; faixa: Faixa }) => void
}

const faixas = (Object.keys(nomesFaixa) as Faixa[]).map((f) => ({ valor: f, rotulo: nomesFaixa[f] }))

/** T1 – Tela inicial: cadastro do "Eu". */
export default function Cadastro({ tema, onAlternarTema, onComecar }: Props) {
  const [nome, setNome] = useState('Eu')
  const [sexo, setSexo] = useState<Sexo>('feminino')
  const [faixa, setFaixa] = useState<Faixa>('adulto')
  const [erro, setErro] = useState(false)
  const nomeRef = useRef<HTMLInputElement>(null)

  function enviar(e: FormEvent) {
    e.preventDefault()
    if (!nome.trim()) {
      setErro(true)
      nomeRef.current?.focus()
      return
    }
    onComecar({ nome: nome.trim(), sexo, faixa })
  }

  return (
    <div className="pagina">
      <header className="cabecalho">
        <span className="marca">Árvore da Família</span>
        <div className="cabecalho-acoes">
          <ThemeToggle tema={tema} onAlternar={onAlternarTema} />
        </div>
      </header>

      <main className="conteudo conteudo-estreito">
        <h1 id="titulo-principal" tabIndex={-1} className="titulo-boas-vindas">Boas-vindas! Vamos começar a sua árvore pela pessoa mais importante: você.</h1>
        <p className="texto-apoio">Você será o “Eu” da árvore. Todos os parentescos serão mostrados em relação a você.</p>

        <form className="cartao-form" onSubmit={enviar} noValidate>
          <div className="campo">
            <label className="campo-rotulo" htmlFor="nome-eu">Seu nome (obrigatório)</label>
            <input
              ref={nomeRef}
              id="nome-eu"
              className={`entrada ${erro ? 'entrada-erro' : ''}`}
              value={nome}
              onChange={(e) => {
                setNome(e.target.value)
                if (e.target.value.trim()) setErro(false)
              }}
              aria-invalid={erro}
              aria-describedby={erro ? 'erro-nome-eu' : 'dica-nome-eu'}
              autoComplete="given-name"
            />
            {erro ? (
              <p id="erro-nome-eu" className="campo-erro"><IconAlert size={16} /> Digite o seu nome</p>
            ) : (
              <p id="dica-nome-eu" className="campo-dica">Pode trocar “Eu” pelo seu nome. Você continua sendo a referência da árvore.</p>
            )}
          </div>

          <OptionGroup<Sexo>
            legenda="Sexo"
            valor={sexo}
            onMudar={setSexo}
            opcoes={[{ valor: 'feminino', rotulo: 'Feminino' }, { valor: 'masculino', rotulo: 'Masculino' }]}
          />
          <OptionGroup<Faixa> legenda="Faixa etária" valor={faixa} onMudar={setFaixa} opcoes={faixas} />

          <div className="previa">
            <Avatar sexo={sexo} faixa={faixa} falecido={false} tamanho={64} />
            <div>
              <p className="previa-titulo">Prévia do seu avatar</p>
              <p className="campo-dica">Ele muda conforme as suas escolhas.</p>
            </div>
          </div>

          <button type="submit" className="btn btn-primario btn-grande">Começar minha árvore</button>
        </form>
      </main>
    </div>
  )
}
