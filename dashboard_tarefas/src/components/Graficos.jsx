import { useTarefas } from '../contexto/contextoTarefas'
import { STATUS } from '../constantes'

function Graficos() {
  const { tarefas } = useTarefas()
  const total = tarefas.length


  const dados = STATUS.map((status) => {
    const quantidade = tarefas.filter((tarefa) => tarefa.status === status.valor).length
    const percentual = total === 0 ? 0 : (quantidade / total) * 100

    return { ...status, quantidade, percentual }
  })

  let acumulado = 0
  const trechos = dados.map((dado) => {
    const inicio = acumulado
    acumulado += dado.percentual
    return `${dado.cor} ${inicio}% ${acumulado}%`
  })

  const fundoRosca = total === 0 ? '#e5e7eb' : `conic-gradient(${trechos.join(', ')})`

  return (
    <section className="graficos">
      {/* Gráfico 1: rosca com % */}
      <div className="painel">
        <h2>Distribuição</h2>
        <div className="rosca-area">

          <div className="rosca" style={{ background: fundoRosca }} role="img" aria-label="Gráfico de rosca com a distribuição das tarefas por estado">
            {/* círculo branco no meio, que "fura" o círculo e vira uma rosca */}
            <div className="rosca-centro">
              <strong>{total}</strong>
              <span>{total === 1 ? 'tarefa' : 'tarefas'}</span>
            </div>
          </div>

          <ul className="legenda">
            {dados.map((dado) => (
              
              <li key={dado.valor}>
                <span className="bolinha" style={{ background: dado.cor }} />
                {dado.rotulo}: {Math.round(dado.percentual)}%
              </li>

            ))}
          </ul>

        </div>
      </div>

      {/* Gráfico 2: barras (tarefas por estado) */}
      <div className="painel">
        <h2>Tarefas por estado</h2>
        <div className="barras">
          {dados.map((dado) => (
            <div key={dado.valor}>
                
              <div className="barra-topo">
                <span>{dado.rotulo}</span>
                <strong>{dado.quantidade}</strong>
              </div>
              
              <div className="barra-fundo">
                {/* largura da barra é o percentual do total */}
                <div className="barra-preenchimento" style={{ width: `${dado.percentual}%`, background: dado.cor }}/>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Graficos