import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TarefasProvider } from './contexto/TarefasProvider'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TarefasProvider>
      <App />
    </TarefasProvider>
  </StrictMode>,
)
