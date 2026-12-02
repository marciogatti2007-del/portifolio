function Cabecalho(props) {
  return (
    <header className="cabecalho">
      <span className="logo">{props.nome}</span>
      <nav>
        <a href="#habilidades">Habilidades</a>
        <a href="#sobre">Sobre mim</a>
        <a href="#projetos">Projetos</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  )
}

export default Cabecalho
