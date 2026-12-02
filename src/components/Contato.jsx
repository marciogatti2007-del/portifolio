function Contato(props) {
  return (
    <section id="contato">
      <h2 className="titulo-secao">Contato</h2>
      <p>Quer conversar? Me mande um e-mail:</p>
      <a className="botao-link" href={'mailto:' + props.email}>
        {props.email}
      </a>
    </section>
  )
}

export default Contato
