/* BarraSuperior.jsx: Barra superior del panel de usuario, muestra el título de la sección actual 
y un botón para abrir el menú lateral solo visible en pantallas pequeñas */
import { useLocation } from 'react-router-dom'

// Objeto con los títulos de cada sección del panel para mostrar en la barra superior según la ruta
const TITULOS_PAGINA = {
  '/panel': 'Inicio',
  '/panel/tareas': 'Tareas',
  '/panel/gastos': 'Gastos',
  '/panel/lista-de-la-compra': 'Lista de la compra',
  '/panel/turnos-de-limpieza': 'Turnos de limpieza',
  '/panel/notas': 'Notas',
  '/panel/perfil': 'Perfil'
}

export function BarraSuperior({ alternarMenu }) {
  // Hook para obtener la ruta actual
  const { pathname } = useLocation();

  // Obtengo el título según la ruta, si no coincide, muestro "Panel"
  const titulo = TITULOS_PAGINA[pathname] ?? 'Panel';

  {/* Barra superior */}
  return (
    <header className="flex items-center px-4 md:px-6 py-4 bg-(--fondo-terciario) rounded-2xl border border-(--borde-base) mb-4 gap-3">

      {/* Botón para abrir el menú lateral, solo visible en pantallas pequeñas */}
      <button onClick={alternarMenu}
        className="md:hidden flex items-center justify-center w-8 h-8 rounded-lg text-(--texto-terciario) hover:bg-(--fondo-secundario) cursor-pointer shrink-0">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      {/* Título que cambia según la ruta actual */}
      <h1 className="text-lg font-light font-gelica text-(--texto-base)">
        {titulo}
      </h1>
    </header>
  )
}
