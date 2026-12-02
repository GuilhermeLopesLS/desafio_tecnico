import { useState, useRef } from 'react'

const TAMANHO_MAXIMO_MB = 10

function prepararImagem(arquivo, larguraMaxima = 1200) {
  return new Promise((resolver, rejeitar) => {
    // FileReader lê o conteúdo do arquivo escolhido pelo usuário
    const leitor = new FileReader()
    leitor.onerror = () => rejeitar(new Error('Não foi possível ler o arquivo.'))

    leitor.onload = () => {
      const imagem = new Image()
      imagem.onerror = () => rejeitar(new Error('O arquivo não é uma imagem válida.'))

      // quando a imagem termina de carregar, desenha ela reduzida num canvas
      imagem.onload = () => {
        // Math.min(1, ...) garante que imagens pequenas NÃO sejam ampliadas
        const escala = Math.min(1, larguraMaxima / imagem.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(imagem.width * escala)
        canvas.height = Math.round(imagem.height * escala)

        const contexto = canvas.getContext('2d')
        contexto.fillStyle = '#ffffff'
        contexto.fillRect(0, 0, canvas.width, canvas.height)
        contexto.drawImage(imagem, 0, 0, canvas.width, canvas.height)

        // entrega do resultado
        resolver({
          url: canvas.toDataURL('image/jpeg', 0.8),
          largura: imagem.width,
          altura: imagem.height,
        })
      }

      imagem.src = leitor.result
    }

    leitor.readAsDataURL(arquivo)
  })
}

// Form para adicionar a imagem
function FormularioImagem({ adicionar }) {
  const [titulo, setTitulo] = useState('')
  const [erro, setErro] = useState('')
  const [processando, setProcessando] = useState(false)
  const campoArquivo = useRef(null)

  async function enviar(evento) {
    evento.preventDefault()

    const arquivo = campoArquivo.current.files[0]

    if (!arquivo) {
      setErro('Escolha uma imagem.')
      return
    }
    if (!arquivo.type.startsWith('image/')) {
      setErro('O arquivo escolhido não é uma imagem.')
      return
    }
    if (arquivo.size > TAMANHO_MAXIMO_MB * 1024 * 1024) {
      setErro(`A imagem deve ter no máximo ${TAMANHO_MAXIMO_MB} MB.`)
      return
    }

    setProcessando(true)
    setErro('')
    try {
      const { url, largura, altura } = await prepararImagem(arquivo)

      const tituloFinal = titulo.trim() || arquivo.name.replace(/\.[^.]+$/, '')

      const salvou = adicionar(tituloFinal, url, largura, altura)
      if (!salvou) {
        setErro('Sem espaço no navegador para salvar mais imagens. Remova alguma e tente de novo.')
        return
      }

      setTitulo('')
      campoArquivo.current.value = ''
    } catch (e) {
        setErro(e.message)
    } finally {
        setProcessando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <div className="campos">
        <input type="text" placeholder="Título (opcional)" value={titulo} onChange={(evento) => setTitulo(evento.target.value)}/>
        <input type="file" accept="image/png, image/jpeg, image/webp" ref={campoArquivo}/>
        <button type="submit" disabled={processando}>
          {processando ? 'Adicionando...' : 'Adicionar'}
        </button>
      </div>
      {erro && <p className="mensagem erro">{erro}</p>}
    </form>
  )
}

export default FormularioImagem