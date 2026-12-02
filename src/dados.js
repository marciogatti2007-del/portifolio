// Todas as informações do portfólio ficam aqui.
// Para mudar um texto, é só editar neste arquivo.

export const pessoa = {
  nome: 'Marcio da Silva Gatti',
  titulo: 'Estudante de tecnologia | 4º período',
  descricao:
    'Estou no 4º período da faculdade e aprendendo a programar um pouco mais a cada dia. ' +
    'Gosto de banco de dados e de montar páginas web, e quero seguir carreira na área de tecnologia.',
  foto: '/foto.jpg', // sua foto (para trocar, coloque outra imagem na pasta public)
  email: 'Marciogatti2007@gmail.com',
}

// Habilidades separadas por aba (as chaves são os nomes das abas)
export const habilidades = {
  Linguagens: [{ nome: 'Java', nivel: 'Básico' }],
  Web: [
    { nome: 'HTML', nivel: 'Intermediário' },
    { nome: 'CSS', nivel: 'Intermediário' },
  ],
  'Banco de Dados': [
    { nome: 'SQL', nivel: 'Básico' },
    { nome: 'MySQL', nivel: 'Básico' },
  ],
}

export const sobreMim = [
  'Quero terminar a faculdade e começar a trabalhar na área de tecnologia.',
  'Quero continuar aprendendo para crescer na carreira.',
  'Gosto de banco de dados e de criar páginas web.',
]

export const projetos = [
  {
    id: 1,
    titulo: 'Árvore Rubro-Negra em C++',
    resumo: 'Trabalho de estrutura de dados com árvore rubro-negra.',
    detalhes:
      'Fiz a inserção com recolorimento e rotações e criei duas funções que ' +
      'verificam as propriedades da árvore: a regra do vermelho-vermelho e ' +
      'a altura-preta (black-height).',
    tecnologias: 'C++',
  },
  {
    id: 2,
    titulo: 'Banco de dados da empresa',
    resumo: 'Atividades de banco de dados no MySQL.',
    detalhes:
      'Pratiquei consultas com COUNT, SUM, GROUP BY, JOIN, criação de VIEW, ' +
      'transações, procedures, triggers e índices.',
    tecnologias: 'MySQL',
  },
  {
    id: 3,
    titulo: 'Este portfólio',
    resumo: 'Minha página pessoal feita com React.',
    detalhes:
      'Usei componentes, props e useState para criar as abas de habilidades ' +
      'e os detalhes dos projetos.',
    tecnologias: 'React, Vite e CSS',
  },
]
