import { useState } from 'react'
import type { Pessoa, Tema, Uniao } from '../types'
import { nomesGeracao } from '../data/familia'
import PersonCard from '../components/PersonCard'
import type { AcaoMenu } from '../components/PersonMenu'
import ThemeToggle from '../components/ThemeToggle'
import Dialog from '../components/Dialog'
import { IconTree } from '../components/Icons'

interface Props {
  tema: Tema
  onAlternarTema: () => void
  pessoas: Pessoa[]
  unioes: Uniao[]
  onAcao: (pessoaId: string, acao: AcaoMenu) => void
  onVerArvore: () => void
  onRecomecar: () => void
}

/** T2 – Editor da família: cards agrupados por geração, com o "Eu" em destaque. */
export default function Editor({ tema, onAlternarTema, pessoas, unioes, onAcao, onVerArvore, onRecomecar }: Props) {
  const [confirmando, setConfirmando] = useState(false)
  const geracoes = [...new Set(pessoas.map((p) => p.geracao))].sort((a, b) => a - b)

  return (
    <div className="pagina">
      <header className="cabecalho">
        <span className="marca">Árvore da Família</span>
        <div className="cabecalho-acoes">
          <button type="button" className="btn btn-primario" onClick={onVerArvore}>
            <IconTree size={20} /> Ver árvore
          </button>
          <ThemeToggle tema={tema} onAlternar={onAlternarTema} />
        </div>
      </header>

      <main className="conteudo">
        <h1 id="titulo-principal" tabIndex={-1} className="titulo-pagina">Minha família</h1>
        <p className="texto-apoio">Use a setinha de cada pessoa para adicionar parentes, editar ou contar a história dela.</p>

        {geracoes.map((g) => {
          const daGeracao = pessoas
            .filter((p) => p.geracao === g)
            .sort((a, b) => Number(Boolean(b.eu)) - Number(Boolean(a.eu)))
          return (
            <section key={g} className="geracao" aria-labelledby={`geracao-${g}`}>
              <h2 id={`geracao-${g}`} className="geracao-titulo">{nomesGeracao[g] ?? `Geração ${g + 1}`}</h2>
              <div className="grade-cards">
                {daGeracao.map((p) => (
                  <PersonCard key={p.id} pessoa={p} pessoas={pessoas} unioes={unioes} onAcao={(acao) => onAcao(p.id, acao)} />
                ))}
              </div>
            </section>
          )
        })}
      </main>

      <footer className="rodape">
        <p>Protótipo navegável: os dados são fictícios e os parentescos estão escritos à mão. Suas mudanças ficam salvas só neste navegador.</p>
        <button type="button" className="btn-link btn-recomecar" onClick={() => setConfirmando(true)}>
          Recomeçar
        </button>
      </footer>

      {confirmando && (
        <Dialog
          titulo="Recomeçar o protótipo?"
          onFechar={() => setConfirmando(false)}
          rodape={
            <>
              <button type="button" className="btn btn-secundario" data-autofocus onClick={() => setConfirmando(false)}>
                Cancelar
              </button>
              <button type="button" className="btn btn-primario" onClick={onRecomecar}>
                Sim, recomeçar
              </button>
            </>
          }
        >
          <p>
            Os dados do protótipo vão voltar ao início: o seu cadastro e as mudanças que você fez serão apagados deste
            navegador, e a família fictícia original volta. Você vai para a tela inicial.
          </p>
        </Dialog>
      )}
    </div>
  )
}
