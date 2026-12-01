import { useState, useEffect } from 'react'
import TodoItem from './components/todoItem'
import './App.css'

function App() {

  const [tarefas, setTarefas] = useState(() => {

    const salvas = localStorage.getItem('tarefas')

    return salvas ? JSON.parse(salvas) : []
  })

  // "nova tarefa"
  const [texto, setTexto] = useState('')

  // localStorage só guarda texto, por isso JSON.stringify converte a lista em texto.
  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
  }, [tarefas])

  // chamada quando o formulário é enviado
  function adicionarTarefa(event) {
    event.preventDefault()
    const titulo = texto.trim()
    if (!titulo) return

    // "...tarefas" copia todas as tarefas atuais e depois coloca a nova no fim.
    setTarefas([...tarefas, { id: Date.now(), titulo, concluida: false }])
    setTexto('')
  }

  // inverte o valor de "concluida" da tarefa ao marcar/desmarcar o checkbox
  function alternarTarefa(id) {
    setTarefas(
      // percorre a lista e devolve uma lista nova, do mesmo tamanho
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    )
  }

  // editar o titulo da tarefa
  function editarTarefa(id, novoTitulo) {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, titulo: novoTitulo } : tarefa
      )
    )
  }

  // remover (recria a lista sem a tarefa que tem o id passado)
  function removerTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id))
  }

  return (
    <main className="app">
      <h1>Lista de Tarefas</h1>

      <form className="formulario" onSubmit={adicionarTarefa}>

        <input type="text" placeholder="Nova tarefa..." value={texto} onChange={(event) => setTexto(event.target.value)}/>
        <button type="submit">Adicionar</button>

      </form>

      {tarefas.length === 0 ? (
        <p className="vazio">Nenhuma tarefa ainda.</p>
      ) : (
        <ul className="lista">

          {tarefas.map((tarefa) => (
            <TodoItem
              key={tarefa.id}
              tarefa={tarefa}
              alternar={alternarTarefa}
              editar={editarTarefa}
              remover={removerTarefa}
            />
          ))}
        </ul>
      )}
    </main>
  )
}

export default App