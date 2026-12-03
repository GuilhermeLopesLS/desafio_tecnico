import { useState } from 'react'
import { useTarefas } from '../contexto/contextoTarefas'
import { STATUS } from '../constantes'

function FormularioTarefa() {
  // Pega só a função de que precisa, direto do contexto
  const { adicionarTarefa } = useTarefas()

  const [titulo, setTitulo] = useState('')
  const [status, setStatus] = useState('pendente')

  function enviar(evento) {
    evento.preventDefault() 
    const tituloLimpo = titulo.trim()
    if (!tituloLimpo) return

    adicionarTarefa(tituloLimpo, status)
    setTitulo('') 
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <input type="text" placeholder="Nova tarefa..." value={titulo} onChange={(evento) => setTitulo(evento.target.value)}/>
      <select value={status} onChange={(evento) => setStatus(evento.target.value)} aria-label="Estado inicial da tarefa">
        {STATUS.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.rotulo}
          </option>
        ))}
      </select>
      <button type="submit">Adicionar</button>
    </form>
  )
}

export default FormularioTarefa