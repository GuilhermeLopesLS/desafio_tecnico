import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Galeria from './paginas/Galeria'
import Detalhes from './paginas/Detalhes'
import './App.css'

function App() {
  const [imagensApi, setImagensApi] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')

  // imagens que o usuário adicionou, lidas do localStorage ao iniciar
  const [imagensAdicionadas, setImagensAdicionadas] = useState(() => {
    const salvas = localStorage.getItem('imagensAdicionadas')
    return salvas ? JSON.parse(salvas) : []
  })

  // Busca a lista de imagens na API.
  useEffect(() => {
    async function buscarImagens() {
      try {
        const resposta = await fetch('https://picsum.photos/v2/list?page=1&limit=30')
        if (!resposta.ok) throw new Error('Falha ao buscar imagens')
        const dados = await resposta.json()

        const imagens = dados.map((item) => ({
          id: `api-${item.id}`, 
          titulo: `Foto de ${item.author}`,
          autor: item.author,
          miniatura: `https://picsum.photos/id/${item.id}/400/300`, // versão pequena
          url: `https://picsum.photos/id/${item.id}/1200/800`, // versão grande
          largura: item.width,
          altura: item.height,
          origem: item.url, // página original da foto
          local: false, // false = veio da API
        }))
        setImagensApi(imagens)
      } catch {
        setErro('Não foi possível carregar as imagens. Tente novamente mais tarde.')
      } finally {
        setCarregando(false)
      }
    }
    buscarImagens()
  }, [])

  useEffect(() => {
    localStorage.setItem('imagensAdicionadas', JSON.stringify(imagensAdicionadas))
  }, [imagensAdicionadas])

  function adicionarImagem(titulo, url, largura, altura) {
    const nova = {
      id: `local-${Date.now()}`,
      titulo,
      autor: 'Adicionada por você',
      miniatura: url,
      url,
      largura,
      altura,
      origem: '', // não existe página original para um arquivo enviado
      local: true, // true = adicionada pelo usuário (pode ser removida)
    }
    const novaLista = [nova, ...imagensAdicionadas]

    try {
      localStorage.setItem('imagensAdicionadas', JSON.stringify(novaLista))
    } catch {
      return false
    }

    setImagensAdicionadas(novaLista)
    return true
  }

  // imagens adicionadas pelo usuário podem ser removidas
  function removerImagem(id) {
    setImagensAdicionadas(imagensAdicionadas.filter((imagem) => imagem.id !== id))
  }

  const todasImagens = [...imagensAdicionadas, ...imagensApi]

  return (
    <main className="app">
      <Routes>
        <Route path="/"
          element={
            <Galeria
              imagens={todasImagens}
              carregando={carregando}
              erro={erro}
              busca={busca}
              mudarBusca={setBusca}
              adicionar={adicionarImagem}
            />
          }
        />

        {/* "/imagem/algum-id" -> página de detalhes.*/}
        <Route path="/imagem/:id"
          element={
            <Detalhes
              imagens={todasImagens}
              carregando={carregando}
              aoRemover={removerImagem}
            />
          }
        />

        {/* "*" pega qualquer URL que não existe */}
        <Route path="*"
          element={
            <div className="mensagem">
              <p>Página não encontrada.</p>
              <Link to="/" className="botao-link">← Voltar para a galeria</Link>
            </div>
          }
        />
      </Routes>
    </main>
  )
}

export default App