# Desafio Técnico: Estágio Front-end (React) | Cotefácil

Repositório com as soluções do desafio técnico para a vaga de Estágio em Desenvolvimento Front-end (React) da Cotefácil.

## Projetos

| # | Projeto | Descrição | Destaques técnicos |
|---|---------|-----------|--------------------|
| 1 | [Lista de Tarefas](./todo_list) | Adicionar, editar, concluir e remover tarefas | `useState`, `useEffect`, `localStorage` |
| 2 | [Galeria de Imagens](./galeria_imagens) | Galeria com detalhes, busca e upload de imagens | API pública, React Router, `FileReader` |
| 3 | [Dashboard de Tarefas](./dashboard_tarefas) | Tarefas por estado, filtros e gráficos | Context API, gráficos em CSS |

Cada projeto é independente e tem seu próprio `README.md` com a visão técnica detalhada.

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 20.19 ou superior.

```bash
# 1. Clone o repositório
git clone https://github.com/GuilhermeLopesLS/desafio_tecnico.git
cd desafio_tecnico

# 2. Entre na pasta do projeto que quiser executar
cd todo_list      # ou: cd galeria    # ou: cd dashboard

# 3. Instale as dependências e inicie
npm install
npm run dev
```

Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

Se for executar mais de um projeto ao mesmo tempo, o Vite escolhe automaticamente outra porta para o segundo (por exemplo, `5174`).

## Tecnologias

React, Vite, JavaScript, CSS puro e React Router. A galeria usa a API pública [Picsum Photos](https://picsum.photos/), que não exige chave de acesso.

## Autor

Guilherme Lopes de Lima Souza