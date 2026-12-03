import { useTarefas } from '../contexto/contextoTarefas'
import { STATUS, buscarStatus } from '../constantes'

function ItemTarefa({ tarefa }) {
  const { alterarStatus, removerTarefa } = useTarefas()

  const status = buscarStatus(tarefa.status)

  return (
    <li className={`tarefa ${tarefa.status === 'concluida' ? 'concluida' : ''}`}
      style={{ borderLeftColor: status.cor }}
    >
      <span className="titulo">{tarefa.titulo}</span>

      <select value={tarefa.status} onChange={(evento) => alterarStatus(tarefa.id, evento.target.value)} aria-label="Estado da tarefa">
        {STATUS.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.rotulo}
          </option>
        ))}
      </select>

      <button className="vermelho" onClick={() => removerTarefa(tarefa.id)}>
        Remover
      </button>
    </li>
  )
}

export default ItemTarefa