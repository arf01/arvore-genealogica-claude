import type { Faixa, Sexo } from '../types'
import { ehAnjinho, ehCaveirinha, textoAvatar } from '../data/util'

interface Props {
  sexo: Sexo
  faixa: Faixa
  falecido: boolean
  tamanho?: number
  /** Quando o nome da pessoa já está escrito ao lado, o avatar é escondido do leitor de tela. */
  decorativo?: boolean
}

const PELE = '#E9B98F'
const OSSO = '#F4EFE6'
const TRACO = '#2B2118'
const CABELO = '#6B4423'
const GRISALHO = '#C9C3B8'
const ROUPA: Record<Sexo, string> = { feminino: '#B5677D', masculino: '#4F7CAC' }

/** Avatar ilustrado: muda conforme sexo, faixa etária e falecimento (RF05). */
export default function Avatar({ sexo, faixa, falecido, tamanho = 64, decorativo = false }: Props) {
  const anjinho = ehAnjinho(faixa, falecido)
  const caveirinha = ehCaveirinha(faixa, falecido)
  const pequeno = faixa === 'bebe' || faixa === 'crianca'
  const raio = faixa === 'bebe' ? 13 : pequeno ? 12.5 : 12
  const cy = pequeno ? 31 : 29
  const cabelo = faixa === 'idoso' ? GRISALHO : CABELO
  const fem = sexo === 'feminino'

  return (
    <svg
      className="avatar"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 64 64"
      role={decorativo ? undefined : 'img'}
      aria-label={decorativo ? undefined : textoAvatar(sexo, faixa, falecido)}
      aria-hidden={decorativo || undefined}
      focusable="false"
    >
      <circle cx="32" cy="32" r="32" fill="var(--color-avatarBg)" />

      {anjinho && (
        <g fill="#FFFFFF" stroke={TRACO} strokeWidth="1.2">
          <ellipse cx="16" cy="40" rx="9" ry="6" transform="rotate(-25 16 40)" />
          <ellipse cx="48" cy="40" rx="9" ry="6" transform="rotate(25 48 40)" />
        </g>
      )}

      {/* Cabelo comprido atrás da cabeça */}
      {fem && (faixa === 'jovem' || faixa === 'adulto') && (
        <path
          d={faixa === 'jovem' ? 'M19 30 Q18 50 24 52 L40 52 Q46 50 45 30 Z' : 'M19 30 Q19 43 23 44 L41 44 Q45 43 45 30 Z'}
          fill={cabelo}
        />
      )}

      {/* Ombros */}
      <path d={`M14 64 Q16 ${pequeno ? 47 : 45} 32 ${pequeno ? 46 : 44} Q48 ${pequeno ? 47 : 45} 50 64 Z`} fill={ROUPA[sexo]} />

      {/* Cabeça */}
      <circle cx="32" cy={cy} r={raio} fill={caveirinha ? OSSO : PELE} stroke={TRACO} strokeWidth="1.2" />

      {/* Rosto */}
      {caveirinha ? (
        <g fill={TRACO}>
          <ellipse cx="27.5" cy={cy - 1} rx="3" ry="3.4" />
          <ellipse cx="36.5" cy={cy - 1} rx="3" ry="3.4" />
          <path d={`M32 ${cy + 2.5} l-1.5 2.5 h3 z`} />
          <path
            d={`M27 ${cy + 7} h10 M29 ${cy + 6} v2 M32 ${cy + 6} v2 M35 ${cy + 6} v2`}
            stroke={TRACO}
            strokeWidth="1"
            fill="none"
          />
        </g>
      ) : (
        <g>
          <circle cx="27.5" cy={cy - 1} r="1.4" fill={TRACO} />
          <circle cx="36.5" cy={cy - 1} r="1.4" fill={TRACO} />
          <path d={`M28 ${cy + 4} Q32 ${cy + 7} 36 ${cy + 4}`} stroke={TRACO} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        </g>
      )}

      <Detalhes sexo={sexo} faixa={faixa} cy={cy} raio={raio} cabelo={cabelo} caveirinha={caveirinha} />

      {anjinho && (
        <ellipse cx="32" cy={cy - raio - 5} rx="9" ry="2.6" fill="none" stroke="#E0A526" strokeWidth="2.2" />
      )}
    </svg>
  )
}

interface DetalhesProps {
  sexo: Sexo
  faixa: Faixa
  cy: number
  raio: number
  cabelo: string
  caveirinha: boolean
}

/** Cabelo e acessórios que identificam sexo e idade, mantidos no anjinho e na caveirinha. */
function Detalhes({ sexo, faixa, cy, raio, cabelo, caveirinha }: DetalhesProps) {
  const topo = cy - raio
  const fem = sexo === 'feminino'

  if (faixa === 'bebe') {
    const touca = fem ? '#E8A0B4' : '#8DB3D9'
    return (
      <g>
        <path d={`M${32 - raio} ${cy - 2} A${raio} ${raio} 0 0 1 ${32 + raio} ${cy - 2} Z`} fill={touca} stroke={TRACO} strokeWidth="1" />
        {fem ? (
          <path d={`M38 ${topo + 1} l5 -3 v6 z M38 ${topo + 1} l-5 -3 v6 z`} fill="#C2456A" />
        ) : (
          !caveirinha && <circle cx="32" cy={cy + 6} r="2.2" fill="#8DB3D9" stroke={TRACO} strokeWidth="0.8" />
        )}
      </g>
    )
  }

  if (faixa === 'crianca') {
    return fem ? (
      <g fill={cabelo}>
        <path d={`M${32 - raio} ${cy - 1} A${raio} ${raio} 0 0 1 ${32 + raio} ${cy - 1} Q32 ${cy - 7} ${32 - raio} ${cy - 1} Z`} />
        <circle cx={32 - raio - 2} cy={cy} r="4" />
        <circle cx={32 + raio + 2} cy={cy} r="4" />
      </g>
    ) : (
      <g>
        <path d={`M${32 - raio} ${cy - 3} A${raio} ${raio} 0 0 1 ${32 + raio} ${cy - 3} Z`} fill="#4F7CAC" stroke={TRACO} strokeWidth="1" />
        <path d={`M${32 + raio - 2} ${cy - 3} h8`} stroke="#4F7CAC" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    )
  }

  if (faixa === 'jovem') {
    return fem ? (
      <path d={`M${32 - raio} ${cy} A${raio} ${raio} 0 0 1 ${32 + raio} ${cy} Q34 ${cy - 8} ${32 - raio} ${cy} Z`} fill={cabelo} />
    ) : (
      <path d={`M${32 - raio} ${cy - 2} A${raio} ${raio} 0 0 1 ${32 + raio} ${cy - 2} Q36 ${topo - 4} 30 ${topo + 2} Q26 ${cy - 6} ${32 - raio} ${cy - 2} Z`} fill={cabelo} />
    )
  }

  if (faixa === 'adulto') {
    return fem ? (
      <path d={`M${32 - raio} ${cy} A${raio} ${raio} 0 0 1 ${32 + raio} ${cy} Q30 ${cy - 7} ${32 - raio} ${cy} Z`} fill={cabelo} />
    ) : (
      <g fill={cabelo}>
        <path d={`M${32 - raio} ${cy - 3} A${raio} ${raio} 0 0 1 ${32 + raio} ${cy - 3} Q32 ${cy - 8} ${32 - raio} ${cy - 3} Z`} />
        <path d={`M${32 - raio + 2} ${cy + 3} Q32 ${cy + raio + 6} ${32 + raio - 2} ${cy + 3} Q32 ${cy + 9} ${32 - raio + 2} ${cy + 3} Z`} />
      </g>
    )
  }

  // Idoso: óculos + coque (senhora) ou laterais grisalhas e bigode (senhor)
  return (
    <g>
      {fem ? (
        <g fill={cabelo}>
          <path d={`M${32 - raio} ${cy - 1} A${raio} ${raio} 0 0 1 ${32 + raio} ${cy - 1} Q32 ${cy - 6} ${32 - raio} ${cy - 1} Z`} />
          <circle cx="32" cy={topo - 2} r="5" />
        </g>
      ) : (
        <g fill={cabelo}>
          <path d={`M${32 - raio} ${cy + 2} Q${32 - raio - 1} ${cy - 6} ${32 - raio + 4} ${cy - 7} L${32 - raio + 4} ${cy + 1} Z`} />
          <path d={`M${32 + raio} ${cy + 2} Q${32 + raio + 1} ${cy - 6} ${32 + raio - 4} ${cy - 7} L${32 + raio - 4} ${cy + 1} Z`} />
          <path d={`M27 ${cy + 4} Q32 ${cy + 1} 37 ${cy + 4} Q32 ${cy + 5.5} 27 ${cy + 4} Z`} />
        </g>
      )}
      <g fill="none" stroke={TRACO} strokeWidth="1.2">
        <circle cx="27.5" cy={cy - 1} r="3.6" />
        <circle cx="36.5" cy={cy - 1} r="3.6" />
        <path d={`M31.1 ${cy - 1} h1.8`} />
      </g>
    </g>
  )
}
