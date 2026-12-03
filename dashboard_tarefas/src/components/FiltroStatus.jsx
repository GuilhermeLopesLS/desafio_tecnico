import { useTarefas } from '../contexto/contextoTarefas'
import { STATUS } from '../constantes'

// "filtro" (o selecionado agora) e "aoMudar" (função para trocar o filtro)
function FiltroStatus({ filtro, aoMudar }) {
  const { tarefas } = useTarefas()

  // "Todas" + os três status
  const opcoes = [{ valor: 'todas', rotulo: 'Todas' }, ...STATUS]

  // Conta as tarefas para cada opção (aparece ao lado do nome)
  function contar(valor) {
    if (valor === 'todas') return tarefas.length
    return tarefas.filter((tarefa) => tarefa.status === valor).length
  }

  return (
    <div className="filtros">
      {opcoes.map((opcao) => (
        // O botão do filtro selecionado ganha a classe "ativo" (fica verde)
        <button key={opcao.valor} className={`filtro ${filtro === opcao.valor ? 'ativo' : ''}`} onClick={() => aoMudar(opcao.valor)}>
          {opcao.rotulo} ({contar(opcao.valor)})
        </button>
      ))}
    </div>
  )
}

export default FiltroStatus