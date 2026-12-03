import { useState } from 'react'
import { useTarefas } from './contexto/contextoTarefas'
import Graficos from './components/Graficos'
import FormularioTarefa from './components/FormularioTarefa'
import FiltroStatus from './components/FiltroStatus'
import ListaTarefas from './components/ListaTarefas'
import './App.css'

function App() {
  const { tarefas } = useTarefas()

  // 'todas', 'pendente', 'em_progresso' ou 'concluida'
  const [filtro, setFiltro] = useState('todas')

  const tarefasFiltradas =
    filtro === 'todas'
      ? tarefas
      : tarefas.filter((tarefa) => tarefa.status === filtro)

  return (
    <main className="app">
      <h1>Dashboard de Tarefas</h1>

      <Graficos />

      <FormularioTarefa />

      <FiltroStatus filtro={filtro} aoMudar={setFiltro} />

      <ListaTarefas tarefas={tarefasFiltradas} />
    </main>
  )
}

export default App