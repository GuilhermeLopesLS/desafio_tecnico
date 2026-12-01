import { useState } from 'react'

function ItemTarefa({ tarefa, alternar, editar, remover }) {
    
  const [editando, setEditando] = useState(false)

  // armazenar o texto durante a edição, para não alterar o título original até que o usuário salve.
  const [rascunho, setRascunho] = useState(tarefa.titulo)

  // salva a edição
  function salvar() {
    const titulo = rascunho.trim()

    if (!titulo) return

    editar(tarefa.id, titulo)
    setEditando(false)
  }

  // cancela a edição
  function cancelar() {
    setRascunho(tarefa.titulo)
    setEditando(false)
  }

  return (
    // se a tarefa estiver concluída, a li ganha a classe "concluida" (que risca o texto no CSS).
    <li className={`tarefa ${tarefa.concluida ? 'concluida' : ''}`}>

      <input type="checkbox" checked={tarefa.concluida} onChange={() => alternar(tarefa.id)}/>

      {editando ? (
        <>
          <input className="campo-edicao" value={rascunho} autoFocus onChange={(event) => setRascunho(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') salvar()
              if (event.key === 'Escape') cancelar()
            }}
          />
          <button className="verde" onClick={salvar}>Salvar</button>
          <button className="cinza" onClick={cancelar}>Cancelar</button>
        </>
      ) : (
        <>
          <span className="titulo">{tarefa.titulo}</span>
          <button onClick={() => setEditando(true)}>Editar</button>
          <button className="vermelho" onClick={() => remover(tarefa.id)}>Remover</button>
        </>
      )}
    </li>
  )
}

export default ItemTarefa