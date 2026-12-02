import ProjetoCard from './ProjetoCard'

function Projetos(props) {
  return (
    <section id="projetos">
      <h2 className="titulo-secao">Projetos</h2>
      <div className="grade-projetos">
        {props.projetos.map((projeto) => (
          <ProjetoCard key={projeto.id} projeto={projeto} />
        ))}
      </div>
    </section>
  )
}

export default Projetos
