import { useEffect, useRef, useState } from 'react'
import type { Faixa, Modal, Pessoa, Sexo, Tema, Uniao } from './types'
import { pessoasIniciais, unioesIniciais } from './data/familia'
import { buscarPessoa, temaInicial } from './data/util'
import { apagarEstado, guardarEstado, guardarTema, lerEstado, lerTema } from './data/armazenamento'
import type { AcaoMenu } from './components/PersonMenu'
import Cadastro from './pages/Cadastro'
import Editor from './pages/Editor'
import Arvore from './pages/Arvore'
import AddPersonModal from './modals/AddPersonModal'
import EditPersonModal from './modals/EditPersonModal'
import AboutModal from './modals/AboutModal'
import SpouseModal from './modals/SpouseModal'
import PersonDetailModal from './modals/PersonDetailModal'
import type { DadosPessoa } from './modals/CamposPessoa'

function ehArvore(caminho: string): boolean {
  return caminho.replace(/\/+$/, '') === '/arvore'
}

/**
 * Protótipo navegável. Navegação entre "/" e "/arvore" com a History API do navegador
 * (sem biblioteca de rotas). O estado fica guardado no localStorage do navegador
 * (Correção P5.1): ao recarregar ou abrir de novo, os dados continuam como estavam.
 * A escolha de tema é guardada à parte, também antes do cadastro (RF10, Correção P5.2).
 */
export default function App() {
  const [guardado] = useState(lerEstado)
  const [tema, setTema] = useState<Tema>(() => lerTema() ?? temaInicial())
  const [caminho, setCaminho] = useState(() => window.location.pathname)
  const [cadastrado, setCadastrado] = useState(() => guardado !== null)
  const [pessoas, setPessoas] = useState<Pessoa[]>(() => guardado?.pessoas ?? pessoasIniciais)
  const [unioes, setUnioes] = useState<Uniao[]>(() => guardado?.unioes ?? unioesIniciais)
  const [modais, setModais] = useState<Modal[]>([])
  const [aviso, setAviso] = useState('')
  const timerAviso = useRef<number | undefined>(undefined)

  useEffect(() => {
    document.documentElement.dataset.theme = tema
  }, [tema])

  // Cada página tem um título próprio na aba do navegador.
  const tituloAba = !cadastrado ? 'Cadastro' : ehArvore(caminho) ? 'Árvore da família' : 'Minha família'
  useEffect(() => {
    document.title = `${tituloAba} – Árvore da Família`
  }, [tituloAba])

  // Guarda o estado no navegador a cada mudança. Antes do cadastro do "Eu", não há nada guardado.
  useEffect(() => {
    if (!cadastrado) {
      apagarEstado()
      return
    }
    guardarEstado({ pessoas, unioes })
  }, [cadastrado, pessoas, unioes])

  useEffect(() => {
    const aoVoltar = () => setCaminho(window.location.pathname)
    window.addEventListener('popstate', aoVoltar)
    return () => window.removeEventListener('popstate', aoVoltar)
  }, [])

  function navegar(destino: string) {
    if (window.location.pathname !== destino) window.history.pushState(null, '', destino)
    setCaminho(destino)
    setModais([])
    window.scrollTo(0, 0)
    // Leva o foco ao título da nova página, para o teclado e o leitor de tela não ficarem perdidos.
    window.requestAnimationFrame(() => document.getElementById('titulo-principal')?.focus())
  }

  function mostrarAviso(texto: string) {
    window.clearTimeout(timerAviso.current)
    setAviso(texto)
    timerAviso.current = window.setTimeout(() => setAviso(''), 5000)
  }

  /** Alterna o tema e guarda a escolha no navegador (vale também antes do cadastro do "Eu"). */
  function alternarTema() {
    const novo: Tema = tema === 'light' ? 'dark' : 'light'
    setTema(novo)
    guardarTema(novo)
  }

  function abrir(modal: Modal) {
    setModais((pilha) => [...pilha, modal])
  }

  /** Fecha a janela do topo. Se era a última, devolve o foco à setinha da pessoa (editor) ou ao cartão dela (árvore). */
  function fecharTopo() {
    const topo = modais[modais.length - 1]
    setModais((pilha) => pilha.slice(0, -1))
    if (modais.length === 1 && topo) {
      const destino = topo.tipo === 'detalhe' ? `arvore-${topo.pessoaId}` : `opcoes-${topo.pessoaId}`
      window.requestAnimationFrame(() => document.getElementById(destino)?.focus())
    }
  }

  function aoEscolherNoMenu(pessoaId: string, acao: AcaoMenu) {
    if (acao === 'editar') abrir({ tipo: 'editar', pessoaId })
    else if (acao === 'sobre') abrir({ tipo: 'sobre', pessoaId })
    else if (acao === 'conjuge') abrir({ tipo: 'conjuge', pessoaId })
    else abrir({ tipo: 'adicionar', pessoaId, relacao: acao })
  }

  function atualizarPessoa(id: string, mudancas: Partial<Pessoa>) {
    setPessoas((lista) => lista.map((p) => (p.id === id ? { ...p, ...mudancas } : p)))
  }

  /** "Recomeçar" (T2): apaga o que estava guardado e volta para a T1 com a família fictícia original. */
  function recomecar() {
    apagarEstado()
    setPessoas(pessoasIniciais)
    setUnioes(unioesIniciais)
    setCadastrado(false)
    navegar('/')
  }

  function comecar(dados: { nome: string; sexo: Sexo; faixa: Faixa }) {
    atualizarPessoa('eu', dados)
    setCadastrado(true)
    navegar('/')
  }

  function renderizarModal(modal: Modal) {
    const pessoa = buscarPessoa(pessoas, modal.pessoaId)
    if (!pessoa) return null
    const chave = `${modal.tipo}-${modal.pessoaId}`

    switch (modal.tipo) {
      case 'adicionar':
        return (
          <AddPersonModal
            key={chave}
            origem={pessoa}
            relacao={modal.relacao}
            pessoas={pessoas}
            unioes={unioes}
            onFechar={fecharTopo}
            onSalvar={(mensagem) => {
              fecharTopo()
              mostrarAviso(mensagem)
            }}
          />
        )
      case 'editar':
        return (
          <EditPersonModal
            key={chave}
            pessoa={pessoa}
            pessoas={pessoas}
            unioes={unioes}
            onFechar={fecharTopo}
            onSalvar={(dados: DadosPessoa) => {
              atualizarPessoa(pessoa.id, pessoa.eu ? { ...dados, falecido: false } : dados)
              fecharTopo()
              mostrarAviso('Alterações salvas neste navegador.')
            }}
            onAlternarUniao={(uniaoId) =>
              setUnioes((lista) =>
                lista.map((u) => (u.id === uniaoId ? { ...u, status: u.status === 'casados' ? 'separados' : 'casados' } : u)),
              )
            }
            onAdicionarConjuge={() => abrir({ tipo: 'conjuge', pessoaId: pessoa.id })}
          />
        )
      case 'sobre':
        return (
          <AboutModal
            key={chave}
            pessoa={pessoa}
            onFechar={fecharTopo}
            onSalvar={(texto) => {
              atualizarPessoa(pessoa.id, { sobre: texto })
              fecharTopo()
              mostrarAviso('Texto salvo neste navegador.')
            }}
          />
        )
      case 'conjuge':
        return (
          <SpouseModal
            key={chave}
            pessoa={pessoa}
            pessoas={pessoas}
            unioes={unioes}
            onFechar={fecharTopo}
            onSalvar={(mensagem) => {
              fecharTopo()
              mostrarAviso(mensagem)
            }}
          />
        )
      case 'detalhe':
        return <PersonDetailModal key={chave} pessoa={pessoa} onFechar={fecharTopo} />
    }
  }

  let pagina
  if (!cadastrado) {
    // Antes do cadastro do "Eu", qualquer endereço (inclusive /arvore) mostra a T1.
    pagina = <Cadastro tema={tema} onAlternarTema={alternarTema} onComecar={comecar} />
  } else if (ehArvore(caminho)) {
    pagina = (
      <Arvore
        tema={tema}
        onAlternarTema={alternarTema}
        pessoas={pessoas}
        unioes={unioes}
        onVoltar={() => navegar('/')}
        onAbrirPessoa={(pessoaId) => abrir({ tipo: 'detalhe', pessoaId })}
      />
    )
  } else {
    pagina = (
      <Editor
        tema={tema}
        onAlternarTema={alternarTema}
        pessoas={pessoas}
        unioes={unioes}
        onAcao={aoEscolherNoMenu}
        onVerArvore={() => navegar('/arvore')}
        onRecomecar={recomecar}
      />
    )
  }

  return (
    <>
      {pagina}
      {modais.map(renderizarModal)}
      <div className={`aviso-flutuante ${aviso ? 'aviso-visivel' : ''}`} role="status" aria-live="polite">
        {aviso}
      </div>
    </>
  )
}
