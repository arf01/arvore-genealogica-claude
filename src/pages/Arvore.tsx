import { useRef, useState } from 'react'
import type { Pessoa, Tema, Uniao } from '../types'
import { CARD_A, CARD_L, caixaDe, linhasDaArvore, posicoes, tamanhoArvore } from '../data/layout'
import { buscarPessoa, textoFalecido } from '../data/util'
import { guardarZoom, lerZoom } from '../data/armazenamento'
import Avatar from '../components/Avatar'
import { Etiqueta, SeloFalecido } from '../components/Etiqueta'
import ThemeToggle from '../components/ThemeToggle'
import { IconArrowLeft, IconExpand, IconHeart, IconHeartBroken, IconMinus, IconPlus, IconTarget } from '../components/Icons'

interface Props {
  tema: Tema
  onAlternarTema: () => void
  pessoas: Pessoa[]
  unioes: Uniao[]
  onVoltar: () => void
  onAbrirPessoa: (pessoaId: string) => void
}

const ZOOM_MIN = 0.2
const ZOOM_MAX = 1.4

/** T8 – Página da árvore (/arvore). */
export default function Arvore({ tema, onAlternarTema, pessoas, unioes, onVoltar, onAbrirPessoa }: Props) {
  // O zoom fica guardado no navegador e continua igual depois de recarregar a página.
  const [zoom, setZoom] = useState(() => lerZoom(ZOOM_MIN, ZOOM_MAX) ?? 1)

  function aplicarZoom(novo: number) {
    setZoom(novo)
    guardarZoom(novo)
  }
  const areaRef = useRef<HTMLDivElement>(null)
  const { largura, altura } = tamanhoArvore()
  const { casais, filhos } = linhasDaArvore(pessoas, unioes)

  // Ordem do Tab igual à ordem visual: de cima para baixo e da esquerda para a direita.
  const naOrdemVisual = pessoas
    .filter((p) => posicoes[p.id])
    .sort((a, b) => posicoes[a.id].linha - posicoes[b.id].linha || posicoes[a.id].col - posicoes[b.id].col)

  function nomeDoCasal(uniaoId: string): string {
    const u = unioes.find((x) => x.id === uniaoId)
    if (!u) return ''
    return `${buscarPessoa(pessoas, u.aId)?.nome ?? ''} e ${buscarPessoa(pessoas, u.bId)?.nome ?? ''}`
  }

  function rotuloDoCartao(p: Pessoa): string {
    const partes = [p.nome, p.parentesco]
    if (p.caminho) partes.push(p.caminho)
    if (p.falecido) partes.push(textoFalecido(p.sexo).toLowerCase())
    return `${partes.join(', ')}. Ver detalhes`
  }

  function centralizarNoEu() {
    const area = areaRef.current
    const eu = caixaDe('eu')
    if (!area || !eu) return
    const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    area.scrollTo({
      left: (eu.x + CARD_L / 2) * zoom - area.clientWidth / 2,
      top: (eu.y + CARD_A / 2) * zoom - area.clientHeight / 2,
      behavior: semAnimacao ? 'auto' : 'smooth',
    })
  }

  /** "Ver árvore inteira": ajusta o zoom para a árvore caber na área visível (entre 20 % e 100 %). */
  function verArvoreInteira() {
    const area = areaRef.current
    if (!area) return
    const cabe = Math.min(area.clientWidth / largura, area.clientHeight / altura, 1)
    aplicarZoom(Math.max(ZOOM_MIN, Math.floor(cabe * 100) / 100))
    area.scrollTo({ left: 0, top: 0 })
  }

  function mudarZoom(passo: number) {
    aplicarZoom(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round((zoom + passo) * 10) / 10)))
  }

  return (
    <div className="pagina pagina-arvore">
      <header className="cabecalho">
        <button type="button" className="btn btn-texto-icone" onClick={onVoltar}>
          <IconArrowLeft size={24} /> Voltar para editar
        </button>
        <h1 id="titulo-principal" tabIndex={-1} className="titulo-arvore">Árvore da família</h1>
        <div className="cabecalho-acoes">
          <ThemeToggle tema={tema} onAlternar={onAlternarTema} />
        </div>
      </header>

      <div className="controles-arvore" role="group" aria-label="Controles de visualização">
        <button type="button" className="btn-icone btn-controle" onClick={() => mudarZoom(0.2)} disabled={zoom >= ZOOM_MAX} aria-label="Aproximar">
          <IconPlus size={24} />
        </button>
        <button type="button" className="btn-icone btn-controle" onClick={() => mudarZoom(-0.2)} disabled={zoom <= ZOOM_MIN} aria-label="Afastar">
          <IconMinus size={24} />
        </button>
        <span className="zoom-nivel" aria-live="polite">
          <span className="sr-only">Zoom: </span>
          {Math.round(zoom * 100)}%
        </span>
        <button type="button" className="btn btn-secundario" onClick={verArvoreInteira}>
          <IconExpand size={20} /> Ver árvore inteira
        </button>
        <button type="button" className="btn btn-secundario" onClick={centralizarNoEu}>
          <IconTarget size={20} /> Centralizar no “Eu”
        </button>
        <ul className="legenda-arvore" aria-label="Legenda das linhas">
          <li>
            <AmostraLinha /> <span className="legenda-icone coracao-legenda"><IconHeart size={14} /></span> Linha cheia: casados
          </li>
          <li>
            <AmostraLinha tracejada /> <span className="legenda-icone coracao-legenda coracao-partido"><IconHeartBroken size={14} /></span> Linha tracejada: separados
          </li>
          <li>As linhas descem do casal até os filhos.</li>
        </ul>
      </div>

      <main className="area-arvore" ref={areaRef} tabIndex={-1}>
        <FundoArvore />
        {pessoas.length <= 1 ? (
          <p className="arvore-vazia">
            Sua árvore ainda tem só você.{' '}
            <button type="button" className="btn-link" onClick={onVoltar}>Volte para o editor</button> e adicione seus parentes.
          </p>
        ) : (
          <div className="arvore-escala" style={{ width: largura * zoom, height: altura * zoom }}>
            <div className="arvore-tela" style={{ width: largura, height: altura, transform: `scale(${zoom})` }}>
              <svg className="arvore-linhas" width={largura} height={altura} aria-hidden="true">
                {casais.map((c) => (
                  <line
                    key={c.id}
                    x1={c.x1}
                    x2={c.x2}
                    y1={c.y}
                    y2={c.y}
                    className="linha"
                    strokeDasharray={c.status === 'separados' ? '6 4' : undefined}
                  />
                ))}
                {filhos.map((f) => (
                  <path key={f.id} d={f.d} className="linha" fill="none" />
                ))}
              </svg>

              {casais.map((c) => (
                <span
                  key={`coracao-${c.id}`}
                  className={`coracao ${c.status === 'separados' ? 'coracao-partido' : ''}`}
                  style={{ left: (c.x1 + c.x2) / 2 - 14, top: c.y - 14 }}
                >
                  {c.status === 'casados' ? (
                    <IconHeart size={16} label={`${nomeDoCasal(c.id)}: casados`} />
                  ) : (
                    <IconHeartBroken size={16} label={`${nomeDoCasal(c.id)}: separados`} />
                  )}
                </span>
              ))}

              {naOrdemVisual.map((p) => {
                const caixa = caixaDe(p.id)
                if (!caixa) return null
                return (
                  <button
                    key={p.id}
                    id={`arvore-${p.id}`}
                    type="button"
                    className={`card-arvore ${p.eu ? 'card-eu' : ''}`}
                    style={{ left: caixa.x, top: caixa.y, width: CARD_L, height: CARD_A }}
                    onClick={() => onAbrirPessoa(p.id)}
                    aria-label={rotuloDoCartao(p)}
                  >
                    <Avatar sexo={p.sexo} faixa={p.faixa} falecido={p.falecido} tamanho={48} />
                    <span className="card-arvore-nome">{p.nome}</span>
                    <Etiqueta pessoa={p} />
                    <SeloFalecido pessoa={p} />
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

/** Pedacinho de linha da legenda, com a mesma cor, espessura e tracejado das linhas da árvore. */
function AmostraLinha({ tracejada = false }: { tracejada?: boolean }) {
  return (
    <svg className="amostra-linha" width="32" height="8" viewBox="0 0 32 8" aria-hidden="true" focusable="false">
      <line x1="0" x2="32" y1="4" y2="4" className="linha" strokeDasharray={tracejada ? '6 4' : undefined} />
    </svg>
  )
}

/** Ilustração decorativa de árvore no fundo (12 % de opacidade). */
function FundoArvore() {
  return (
    <svg className="fundo-arvore" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M185 400 L190 250 Q170 230 140 225 L145 215 Q175 218 192 235 L195 180 L205 180 L208 235 Q225 218 255 215 L260 225 Q230 230 210 250 L215 400 Z" />
        <circle cx="200" cy="130" r="90" />
        <circle cx="120" cy="180" r="60" />
        <circle cx="280" cy="180" r="60" />
        <circle cx="150" cy="90" r="55" />
        <circle cx="250" cy="90" r="55" />
      </g>
    </svg>
  )
}
