# Dashboard de Tarefas

Dashboard de tarefas feito em React, como parte do desafio técnico de Desenvolvimento Front-end (React) da Cotefácil.

## Funcionalidades

- Cadastro de tarefas com escolha do estado inicial (pendente, em progresso ou concluída)
- Alteração do estado de cada tarefa e remoção de tarefas
- Filtros para visualizar as tarefas por estado, com a contagem de cada um
- Gráfico de rosca com a distribuição percentual das tarefas
- Gráfico de barras com a quantidade de tarefas por estado
- Gráficos, contagens e lista atualizados em tempo real a cada mudança
- Dados salvos no navegador e layout responsivo

Na primeira abertura, o dashboard já vem com algumas tarefas de exemplo para que os gráficos possam ser vistos sem cadastrar nada.

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19 ou superior
- Conexão com a internet para carregar a fonte (Google Fonts)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/GuilhermeLopesLS/desafio_tecnico.git

# 2. Entre na pasta do projeto
cd desafio_tecnico/dashboard_tarefas

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Visão técnica

**Tecnologias:** React, Vite, JavaScript e CSS puro. Não usa bibliotecas externas além do React.

**Estrutura:**

```
src/
  contexto/
    contextoTarefas.js     # Cria o contexto e o hook useTarefas
    TarefasProvider.jsx    # Guarda o estado das tarefas e as ações (adicionar, alterar status, remover)
  components/
    Graficos.jsx           # Gráficos de rosca e de barras
    FormularioTarefa.jsx   # Formulário de nova tarefa
    FiltroStatus.jsx       # Botões de filtro com contagem
    ListaTarefas.jsx       # Lista (ou mensagem de lista vazia)
    ItemTarefa.jsx         # Uma tarefa (troca de estado e remoção)
  constantes.js            # Estados possíveis, com rótulo e cor
  App.jsx                  # Montagem da tela e estado do filtro
  App.css                  # Estilos da aplicação
  index.css                # Estilos globais e fonte
  main.jsx                 # Ponto de entrada (envolve o App com o Provider)
```

**Decisões técnicas:**

- **Gerenciamento de estado com Context API:** a lista de tarefas e as ações ficam em um `TarefasProvider`, e os componentes acessam tudo pelo hook `useTarefas`. Assim, gráficos, filtros, formulário e itens usam a mesma fonte de dados sem passar props por vários níveis, e tudo se atualiza junto quando uma tarefa muda. Para o tamanho da aplicação, a Context API atende bem e dispensa dependências extras (como o Redux).
- **Estado global x local:** a lista de tarefas é global (contexto), enquanto o filtro selecionado fica em um `useState` no `App`, porque só interessa à tela principal.
- **Filtros:** a lista exibida é calculada a cada renderização a partir das tarefas e do filtro atual, sem estado duplicado.
- **Gráficos sem biblioteca:** o gráfico de rosca usa `conic-gradient` do CSS e o de barras usa larguras proporcionais ao percentual. Os valores são sempre calculados a partir da lista de tarefas, então os gráficos acompanham qualquer alteração. Por serem gráficos simples, evitei adicionar uma biblioteca; se o projeto crescer, é fácil trocá-los por uma, como o Recharts.
- **Persistência:** as tarefas são lidas do `localStorage` na inicialização e salvas com um `useEffect` sempre que a lista muda. A chave usada (`tarefasDashboard`) é diferente da dos outros projetos do repositório, porque projetos rodando no mesmo endereço (`localhost`) compartilham o `localStorage`.
- **Estados centralizados:** os estados possíveis (valor, rótulo e cor) ficam em `constantes.js`, e são usados por formulário, filtros, lista e gráficos. Para mudar uma cor ou incluir um estado, basta alterar um lugar.
- **Acessibilidade básica:** o gráfico de rosca tem descrição para leitores de tela e os campos de seleção têm rótulos.
- **Estilização:** CSS puro com variáveis (`:root`) para as cores da identidade visual, Flexbox, CSS Grid e fonte Poppins.

## Limitações conhecidas

- Não é possível editar o título de uma tarefa depois de criada (apenas o estado e a remoção).
- Os dados ficam salvos só no navegador em uso, não há servidor.
- Os percentuais da legenda são arredondados, então a soma pode ficar em 99% ou 101%.