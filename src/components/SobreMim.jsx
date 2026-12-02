function SobreMim(props) {
  return (
    <section id="sobre">
      <h2 className="titulo-secao">Sobre mim</h2>
      <ul className="lista-sobre">
        {props.textos.map((texto) => (
          <li key={texto}>{texto}</li>
        ))}
      </ul>
    </section>
  )
}

export default SobreMim
