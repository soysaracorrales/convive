/* main.jsx: Archivo de punto de entrada de la aplicación React. Renderiza el componente App y configura el enrutamiento */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

/* Se renderiza el componente App dentro del elemento con id 'root', 
envuelto en StrictMode para detectar problemas, y BrowserRouter para habilitar el enrutamiento con React Router */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)