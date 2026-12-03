# Lista de Tarefas

Aplicação simples de lista de tarefas feita em React, como parte do desafio técnico de Desenvolvimento Front-end (React) da Cotefácil.

## Funcionalidades

- Adicionar tarefas
- Editar tarefas (Enter salva, Esc cancela)
- Marcar e desmarcar tarefas como concluídas
- Remover tarefas
- Persistência: as tarefas continuam salvas mesmo depois de fechar ou recarregar a página

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 20.19 ou superior)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/GuilhermeLopesLS/desafio_tecnico.git

# 2. Entre na pasta do projeto
cd desafio_tecnico/todo_list

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Visão técnica

**Tecnologias:** React, Vite, JavaScript e CSS puro.

**Estrutura:**

```
src/
  components/
    ItemTarefa.jsx   # Exibe uma tarefa (checkbox, edição, remoção)
  App.jsx            # Componente principal: estado e lógica da lista
  App.css            # Estilos da aplicação
  index.css          # Estilos globais e fonte
  main.jsx           # Ponto de entrada
```

**Decisões técnicas:**

- **Componentes funcionais e hooks:** `useState` guarda a lista de tarefas e o texto digitado; `useEffect` salva a lista no `localStorage` sempre que ela muda.
- **Persistência:** as tarefas são lidas do `localStorage` na inicialização (usando uma função dentro do `useState`) e salvas com `JSON.stringify`.
- **Estado centralizado no `App`:** o `todoItem` recebe os dados e as funções por props e apenas avisa o `App` quando algo acontece. Assim há um único lugar responsável por alterar a lista.
- **Atualizações imutáveis:** a lista nunca é alterada diretamente; uso `map`, `filter` e spread (`...`) para criar uma nova lista a cada mudança.
- **Estilização:** CSS puro com variáveis (`:root`) para as cores, layout com Flexbox, fonte Poppins e ajuste responsivo para celular.