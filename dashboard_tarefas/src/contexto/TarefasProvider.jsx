import { useState, useEffect } from 'react'
import { ContextoTarefas } from './contextoTarefas'

// Tarefas de exemplo para a primeira vez que a aplicação abre
const TAREFAS_INICIAIS = [
  { id: 1, titulo: 'Ler o desafio técnico', status: 'concluida' },
  { id: 2, titulo: 'Fazer a lista de tarefas', status: 'concluida' },
  { id: 3, titulo: 'Fazer a galeria de imagens', status: 'concluida' },
  { id: 4, titulo: 'Fazer o dashboard de tarefas', status: 'em_progresso' },
  { id: 5, titulo: 'Escrever os READMEs', status: 'pendente' },
  { id: 6, titulo: 'Enviar o link do GitHub por e-mail', status: 'pendente' },
]

export function TarefasProvider({ children }) {
  // exemplos não são trazidos de volta.
  const [tarefas, setTarefas] = useState(() => {
    const salvas = localStorage.getItem('tarefasDashboard')
    return salvas !== null ? JSON.parse(salvas) : TAREFAS_INICIAIS
  })

  useEffect(() => {
    localStorage.setItem('tarefasDashboard', JSON.stringify(tarefas))
  }, [tarefas])

  function adicionarTarefa(titulo, status) {
    setTarefas([...tarefas, { id: Date.now(), titulo, status }])
  }

  function alterarStatus(id, novoStatus) {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, status: novoStatus } : tarefa
      )
    )
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id))
  }

  return (
    // value: tudo que fica disponível para quem chamar useTarefas()
    <ContextoTarefas.Provider value={{ tarefas, adicionarTarefa, alterarStatus, removerTarefa }}>
      {children}
    </ContextoTarefas.Provider>
  )
}