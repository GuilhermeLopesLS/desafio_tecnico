export const STATUS = [
  { valor: 'pendente', rotulo: 'Pendente', cor: '#ffb800' },
  { valor: 'em_progresso', rotulo: 'Em progresso', cor: '#8b8bd8' },
  { valor: 'concluida', rotulo: 'Concluída', cor: '#8dc63f' },
]

export function buscarStatus(valor) {
  return STATUS.find((status) => status.valor === valor) || STATUS[0]
}