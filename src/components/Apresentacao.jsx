function Apresentacao(props) {
  return (
    <section className="apresentacao">
      <img className="foto" src={props.foto} alt={'Foto de ' + props.nome} />
      <div>
        <p className="ola">Olá, eu sou</p>
        <h1>{props.nome}</h1>
        <h2>{props.titulo}</h2>
        <p>{props.descricao}</p>
      </div>
    </section>
  )
}

export default Apresentacao
