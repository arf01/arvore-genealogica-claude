import type { Pessoa, Uniao } from '../types'

/**
 * Família fictícia do protótipo (5 gerações).
 * - Casal separado com filho: Carlos e Sônia (pais do "Eu").
 * - Meio-irmão: Pedro, filho de Carlos com Vera.
 * - Falecidos: Antônio (avô, caveirinha) e Miguel (irmão que morreu bebê, anjinho).
 * - Parente distante: Roberto, primo da Sônia ("primo da sua mãe").
 * Os parentescos estão escritos à mão: o cálculo automático fica para o desenvolvimento.
 */
export const pessoasIniciais: Pessoa[] = [
  {
    id: 'antonio', nome: 'Antônio', sexo: 'masculino', faixa: 'idoso', falecido: true,
    parentesco: 'Avô', geracao: 0,
    sobre: 'Nasceu em Ouro Preto em 1931. Foi ferroviário a vida inteira e adorava contar histórias de trem para os netos.\nTocava viola nas festas de junho.',
  },
  {
    id: 'lourdes', nome: 'Lourdes', sexo: 'feminino', faixa: 'idoso', falecido: false,
    parentesco: 'Avó', geracao: 0,
    sobre: 'Faz o melhor doce de leite da cidade. Até hoje recebe a família para o almoço de domingo.',
  },
  {
    id: 'sonia', nome: 'Sônia', sexo: 'feminino', faixa: 'idoso', falecido: false,
    parentesco: 'Mãe', geracao: 1, sobre: '',
  },
  {
    id: 'carlos', nome: 'Carlos', sexo: 'masculino', faixa: 'idoso', falecido: false,
    parentesco: 'Pai', geracao: 1, paiId: 'antonio', maeId: 'lourdes',
    sobre: 'Engenheiro aposentado. Ensinou todos os filhos a andar de bicicleta na praça da igreja.',
  },
  {
    id: 'vera', nome: 'Vera', sexo: 'feminino', faixa: 'adulto', falecido: false,
    parentesco: 'Madrasta', geracao: 1, sobre: '',
  },
  {
    id: 'rita', nome: 'Rita', sexo: 'feminino', faixa: 'adulto', falecido: false,
    parentesco: 'Tia', geracao: 1, paiId: 'antonio', maeId: 'lourdes', sobre: '',
  },
  {
    id: 'jorge', nome: 'Jorge', sexo: 'masculino', faixa: 'adulto', falecido: false,
    parentesco: 'Tio por afinidade', geracao: 1, sobre: '',
  },
  {
    id: 'joao', nome: 'João', sexo: 'masculino', faixa: 'adulto', falecido: false,
    parentesco: 'Cônjuge', geracao: 2, sobre: '',
  },
  {
    id: 'eu', nome: 'Eu', sexo: 'feminino', faixa: 'adulto', falecido: false,
    parentesco: 'Eu', geracao: 2, paiId: 'carlos', maeId: 'sonia', eu: true, sobre: '',
  },
  {
    id: 'pedro', nome: 'Pedro', sexo: 'masculino', faixa: 'jovem', falecido: false,
    parentesco: 'Meio-irmão', geracao: 2, paiId: 'carlos', maeId: 'vera', sobre: '',
  },
  {
    id: 'lucas', nome: 'Lucas', sexo: 'masculino', faixa: 'jovem', falecido: false,
    parentesco: 'Primo de 1º grau', geracao: 2, paiId: 'jorge', maeId: 'rita', sobre: '',
  },
  {
    id: 'ana', nome: 'Ana', sexo: 'feminino', faixa: 'adulto', falecido: false,
    parentesco: 'Filha', geracao: 3, paiId: 'joao', maeId: 'eu', sobre: '',
  },
  {
    id: 'bia', nome: 'Bia', sexo: 'feminino', faixa: 'crianca', falecido: false,
    parentesco: 'Neta', geracao: 4, maeId: 'ana',
    sobre: 'Adora ouvir a história do trisavô ferroviário.',
  },
  {
    id: 'roberto', nome: 'Roberto', sexo: 'masculino', faixa: 'idoso', falecido: false,
    parentesco: 'Parente distante', caminho: 'primo da sua mãe', geracao: 1, sobre: '',
  },
  {
    id: 'miguel', nome: 'Miguel', sexo: 'masculino', faixa: 'bebe', falecido: true,
    parentesco: 'Irmão', geracao: 2, paiId: 'carlos', maeId: 'sonia', sobre: '',
  },
]

export const unioesIniciais: Uniao[] = [
  { id: 'u-antonio-lourdes', aId: 'antonio', bId: 'lourdes', status: 'casados' },
  { id: 'u-sonia-carlos', aId: 'sonia', bId: 'carlos', status: 'separados' },
  { id: 'u-carlos-vera', aId: 'carlos', bId: 'vera', status: 'casados' },
  { id: 'u-rita-jorge', aId: 'rita', bId: 'jorge', status: 'casados' },
  { id: 'u-joao-eu', aId: 'joao', bId: 'eu', status: 'casados' },
]

export const nomesGeracao: Record<number, string> = {
  0: 'Avós',
  1: 'Pais e tios',
  2: 'Minha geração',
  3: 'Filhos',
  4: 'Netos',
}
