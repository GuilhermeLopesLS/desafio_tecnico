import ItemTarefa from './ItemTarefa'

function ListaTarefas({ tarefas }) {
  if (tarefas.length === 0) {
    return <p className="vazio">Nenhuma tarefa por aqui.</p>
  }

  return (
    <ul className="lista">
      {tarefas.map((tarefa) => (
        <ItemTarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  )
}

export default ListaTarefas