import type { Tema } from '../types'
import { IconMoon, IconSun } from './Icons'

interface Props {
  tema: Tema
  onAlternar: () => void
}

/** Botão de tema (RF10): mostra o ícone do tema que vai ser ativado. */
export default function ThemeToggle({ tema, onAlternar }: Props) {
  const proximo = tema === 'light' ? 'escuro' : 'claro'
  return (
    <button type="button" className="btn-icone" onClick={onAlternar} aria-label={`Ativar tema ${proximo}`} title={`Ativar tema ${proximo}`}>
      {tema === 'light' ? <IconMoon size={24} /> : <IconSun size={24} />}
    </button>
  )
}
