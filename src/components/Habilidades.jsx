import { useState } from 'react'

function Habilidades(props) {
  // guarda qual aba está aberta no momento
  const [abaAtual, setAbaAtual] = useState('Linguagens')

  // pega os nomes das abas: Linguagens, Web e Ferramentas
  const nomesAbas = Object.keys(props.habilidades)

  return (
    <section id="habilidades">
      <h2 className="titulo-secao">Habilidades</h2>

      <div className="abas">
        {nomesAbas.map((nome) => (
          <button
            key={nome}
            className={nome === abaAtual ? 'aba ativa' : 'aba'}
            onClick={() => setAbaAtual(nome)}
          >
            {nome}
          </button>
        ))}
      </div>

      <ul className="lista-habilidades">
        {props.habilidades[abaAtual].map((item) => (
          <li key={item.nome}>
            <strong>{item.nome}</strong>
            <span>{item.nivel}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Habilidades
