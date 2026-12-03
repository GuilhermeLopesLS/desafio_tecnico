import { createContext, useContext } from 'react'

export const ContextoTarefas = createContext(null)

export function useTarefas() {
  const contexto = useContext(ContextoTarefas)
  if (!contexto) {
    throw new Error('useTarefas precisa ser usado dentro de um TarefasProvider')
  }
  return contexto
}