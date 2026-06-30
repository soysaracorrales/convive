/* PaginaError.jsx: Página de error, se muestra cuando el usuario accede a una ruta que no existe */
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BarraNavegacionLegal } from '../../componentes/legal/BarraNavegacionLegal.jsx'
import { PiePagina } from '../../componentes/landingpage/PiePagina.jsx'

export function PaginaError() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Página no encontrada - Convive'
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-(--fondo-principal)">

      {/* Menú de navegación */}
      <BarraNavegacionLegal />

      {/* Contenido principal */}
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-sm">

          {/* Icono */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-(--fondo-secundario) flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="text-(--texto-terciario)">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
                <path d="M11 8v3" />
                <path d="M11 14h.01" />
              </svg>
            </div>
          </div>

          {/* Título y descripción */}
          <h1 className="font-gelica font-light text-3xl max-lg:text-2xl text-(--texto-base) mb-3">
            Ups, esta página no existe
          </h1>
          <p className="text-sm leading-relaxed text-(--texto-secundario) mb-10">
            La dirección que has introducido no existe o ha sido movida. Comprueba que la URL es correcta o vuelve al inicio.
          </p>

          {/* Botones de acción */}
          <div className="flex items-center justify-center gap-6 text-sm">
            <Link to="/" className="px-5 py-2.5 bg-(--marca-principal) text-(--texto-inverso) rounded-lg hover:opacity-80 transition-opacity duration-150">
              Ir al inicio
            </Link>
            <Link to="/acceso" className="text-(--texto-secundario) hover:opacity-60 transition-opacity duration-150">
              Iniciar sesión
            </Link>
          </div>

        </div>
      </main>

      {/* Pie de página */}
      <PiePagina />

    </div>
  )
}
