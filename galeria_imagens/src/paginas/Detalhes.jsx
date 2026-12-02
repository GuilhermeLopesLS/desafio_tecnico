import { useParams, Link, useNavigate } from 'react-router-dom'

function Detalhes({ imagens, carregando, aoRemover }) {
  const { id } = useParams()
  const navegar = useNavigate()

  const imagem = imagens.find((item) => item.id === id)

  if (carregando && !imagem) {
    return <p className="mensagem">Carregando...</p>
  }

  if (!imagem) {
    return (
      <div className="mensagem">
        <p>Imagem não encontrada.</p>
        <Link to="/" className="botao-link">← Voltar para a galeria</Link>
      </div>
    )
  }

  function remover() {
    aoRemover(imagem.id)
    navegar('/')
  }

  return (
    <>
      <Link to="/" className="botao-link">← Voltar para a galeria</Link>

      <h1>{imagem.titulo}</h1>

      <img className="imagem-grande" src={imagem.url} alt={imagem.titulo} />

      <ul className="informacoes">
        <li><strong>Autor:</strong> {imagem.autor}</li>

        {/* só mostra o tamanho quando existe (imagens do usuário não têm) */}
        {imagem.largura && (
          <li>
            <strong>Tamanho original:</strong> {imagem.largura} x {imagem.altura} px
          </li>
        )}

        {/* só imagens da API têm uma página original para abrir */}
        {!imagem.local && (
          <li>
            <a href={imagem.origem} target="_blank" rel="noreferrer">
              Ver imagem original
            </a>
          </li>
        )}
      </ul>

      {/* botão de remover só aparece para imagens adicionadas pelo usuário */}
      {imagem.local && (
        <button className="vermelho" onClick={remover}>
          Remover imagem
        </button>
      )}
    </>
  )
}

export default Detalhes