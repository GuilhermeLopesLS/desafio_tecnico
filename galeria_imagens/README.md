# Galeria de Imagens

Galeria de imagens feita em React, como parte do desafio técnico de Estágio em Desenvolvimento Front-end (React) da Cotefácil.

## Funcionalidades

- Listagem de imagens buscadas em uma API pública
- Página de detalhes de cada imagem, com navegação entre galeria e detalhes
- Busca para filtrar imagens por título ou autor
- Adição de novas imagens enviando um arquivo do computador
- Remoção das imagens adicionadas pelo usuário
- As imagens adicionadas continuam salvas após recarregar a página
- Estados de carregamento e de erro, e layout responsivo

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19 ou superior
- Conexão com a internet (as imagens vêm de uma API pública e a fonte vem do Google Fonts)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/GuilhermeLopesLS/desafio_tecnico.git

# 2. Entre na pasta do projeto
cd desafio_tecnico/galeria_imagens

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Não é necessário criar conta nem chave de API.

## Visão técnica

**Tecnologias:** React, Vite, React Router (`react-router-dom`), JavaScript e CSS puro.

**API:** [Picsum Photos](https://picsum.photos/), uma API pública e gratuita que não exige chave de acesso, o que permite rodar o projeto sem nenhuma configuração. Ela retorna id, autor, dimensões e link de cada foto, mas não tem título nem categoria. Por isso, a busca filtra pelo autor e pelo título (as imagens adicionadas pelo usuário têm título próprio).

**Estrutura:**

```
src/
  components/
    CardImagem.jsx         # Card de uma imagem na grade (link para os detalhes)
    FormularioImagem.jsx   # Formulário de upload (título + arquivo)
  paginas/
    Galeria.jsx            # Página principal: formulário, busca e grade
    Detalhes.jsx           # Página de detalhes de uma imagem
  App.jsx                  # Estado global, chamada à API e definição das rotas
  App.css                  # Estilos da aplicação
  index.css                # Estilos globais e fonte
  main.jsx                 # Ponto de entrada (BrowserRouter)
```

**Decisões técnicas:**

- **Roteamento:** `React Router` com duas rotas principais, `/` (galeria) e `/imagem/:id` (detalhes), mais uma rota para páginas inexistentes. A página de detalhes lê o `:id` com `useParams` e funciona também ao recarregar a página direto nela.
- **Consumo da API:** `fetch` com `async/await` dentro de um `useEffect`, com tratamento de erro e estados de carregamento (`carregando` e `erro`). Os dados da API são convertidos para o mesmo formato das imagens adicionadas pelo usuário, o que permite tratar as duas da mesma forma.
- **Estado centralizado no `App`:** as duas páginas precisam das mesmas imagens, então a lista e o texto da busca ficam no componente pai e são passados por props. O texto da busca ficar no `App` faz com que ele não se perca ao abrir uma imagem e voltar.
- **Busca:** a lista filtrada não é um estado: é calculada a cada renderização a partir da lista de imagens e do texto buscado. O texto é normalizado (sem acentos e sem diferenciar maiúsculas e minúsculas).
- **Upload de imagens:** o arquivo é lido com `FileReader`, redimensionado para no máximo 1200 px de largura num `canvas`, convertido para JPEG e salvo como *data URL* no `localStorage`. Sem o redimensionamento, uma única foto de celular poderia ocupar boa parte do limite de ~5 MB do `localStorage`.
- **Limite de armazenamento:** se o `localStorage` ficar sem espaço, o app avisa o usuário em vez de falhar silenciosamente.
- **Persistência:** as imagens adicionadas são lidas do `localStorage` na inicialização e salvas com um `useEffect` sempre que a lista muda. As imagens da API não são salvas, pois são buscadas a cada abertura.
- **Estilização:** CSS puro com variáveis (`:root`) para as cores, grade responsiva com CSS Grid (`auto-fill` + `minmax`) e fonte Poppins.

## Limitações conhecidas

- Como a API não tem títulos nem categorias, a busca nas imagens da API é feita pelo nome do autor.
- Apenas 30 imagens da API são carregadas (sem paginação).
- As imagens adicionadas ficam salvas só no navegador em uso, não há servidor.