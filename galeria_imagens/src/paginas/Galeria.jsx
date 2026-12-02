import CardImagem from '../components/CardImagem'
import FormularioImagem from '../components/FormularioImagem'

// busca ignora "José" vs "jose".
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function Galeria({ imagens, carregando, erro, busca, mudarBusca, adicionar }) {
  const imagensFiltradas = imagens.filter((imagem) =>
    normalizar(`${imagem.titulo} ${imagem.autor}`).includes(normalizar(busca.trim()))
  )

  return (
    <>
      <h1>Galeria de Imagens</h1>

      {/* adicionar nova imagem */}
      <FormularioImagem adicionar={adicionar} />

      {/* Campo de busca */}
      <input type="text" className="busca" placeholder="Buscar por título ou autor..." value={busca}
        onChange={(evento) => mudarBusca(evento.target.value)}
      />

      {carregando ? (
        <p className="mensagem">Carregando imagens...</p>
      ) : erro ? (
        <p className="mensagem erro">{erro}</p>
      ) : imagensFiltradas.length === 0 ? (
        <p className="mensagem">Nenhuma imagem encontrada.</p>
      ) : (
        <div className="grade">
          {imagensFiltradas.map((imagem) => (
            <CardImagem key={imagem.id} imagem={imagem} />
          ))}
        </div>
      )}
    </>
  )
}

export default Galeria