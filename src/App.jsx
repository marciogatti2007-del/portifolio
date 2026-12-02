import Cabecalho from './components/Cabecalho'
import Apresentacao from './components/Apresentacao'
import Habilidades from './components/Habilidades'
import SobreMim from './components/SobreMim'
import Projetos from './components/Projetos'
import Contato from './components/Contato'
import Rodape from './components/Rodape'
import { pessoa, habilidades, sobreMim, projetos } from './dados'

function App() {
  return (
    <div>
      <Cabecalho nome={pessoa.nome} />

      <main>
        <Apresentacao
          nome={pessoa.nome}
          titulo={pessoa.titulo}
          descricao={pessoa.descricao}
          foto={pessoa.foto}
        />
        <Habilidades habilidades={habilidades} />
        <SobreMim textos={sobreMim} />
        <Projetos projetos={projetos} />
        <Contato email={pessoa.email} />
      </main>

      <Rodape nome={pessoa.nome} />
    </div>
  )
}

export default App
