import { useState } from 'react'

function ProjetoCard(props) {
  // false = detalhes escondidos, true = detalhes aparecendo
  const [aberto, setAberto] = useState(false)

  const projeto = props.projeto

  return (
    <article className="card">
      <h3>{projeto.titulo}</h3>
      <p>{projeto.resumo}</p>

      {aberto && (
        <div className="detalhes">
          <p>{projeto.detalhes}</p>
          <p>
            <strong>Tecnologias:</strong> {projeto.tecnologias}
          </p>
        </div>
      )}

      <button className="botao" onClick={() => setAberto(!aberto)}>
        {aberto ? 'Esconder detalhes' : 'Ver detalhes'}
      </button>
    </article>
  )
}

export default ProjetoCard
