import { useState } from 'react'
import { Link } from 'react-router-dom'

// Clicar nele leva para a página de detalhes.
function CardImagem({ imagem }) {
  // se a imagem não carregou, então true
  const [falhou, setFalhou] = useState(false)

  return (
    
    <Link to={`/imagem/${imagem.id}`} className="card">
      {falhou ? (
        <div className="imagem-indisponivel">Imagem indisponível</div>
      ) : (
        <img src={imagem.miniatura} alt={imagem.titulo} loading="lazy" onError={() => setFalhou(true)}/>
      )}
      <div className="card-texto">
        <strong>{imagem.titulo}</strong>
        <span>{imagem.autor}</span>
      </div>
    </Link>
  )
}

export default CardImagem