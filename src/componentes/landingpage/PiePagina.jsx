/* PiePagina.jsx: Pie de página con logo, enlaces a páginas legales y redes sociales,
y texto de copyright */
import { Link } from 'react-router-dom'
import logo from '../../recursos/iconos/logo.svg'

export function PiePagina() {
  {/* Pie de página */}
  return (
    <footer className="w-full bg-(--fondo-secundario) border-t border-(--borde-base)">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">

          {/* Logo y descripción, al lado izquierdo */}
          <div className="flex flex-col gap-3 sm:items-start items-center">
            <Link to="/">
              <img src={logo} alt="Logo Convive" className="h-10 w-auto block opacity-80" />
            </Link>
            <p className="text-sm text-(--texto-secundario) font-normal max-w-xs leading-relaxed text-center sm:text-left">
              Compartir piso nunca fue tan fácil.
            </p>
          </div>

          {/* Enlaces a las páginas legales, en el centro */}
          <nav className="flex flex-col sm:flex-row items-center gap-x-8 gap-y-2">
            <Link to="/aviso-legal" className="text-(--texto-secundario) text-sm font-normal hover:text-(--texto-base) transition-colors duration-150">
              Aviso legal
            </Link>
            <Link to="/politica-de-cookies" className="text-(--texto-secundario) text-sm font-normal hover:text-(--texto-base) transition-colors duration-150">
              Política de cookies
            </Link>
            <Link to="/politica-de-privacidad" className="text-(--texto-secundario) text-sm font-normal hover:text-(--texto-base) transition-colors duration-150">
              Política de privacidad
            </Link>
            <Link to="/terminos-y-condiciones" className="text-(--texto-secundario) text-sm font-normal hover:text-(--texto-base) transition-colors duration-150">
              Términos y condiciones
            </Link>
          </nav>

          {/* Enlaces a redes sociales, al lado derecho */}
          <div className="flex items-center gap-4">

            {/* Instagram */}
            <a href="https://www.instagram.com/app.convive/" target="_blank" rel="noopener noreferrer"
              className="text-(--texto-terciario) hover:text-(--marca-principal) transition-colors duration-150">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>

            {/* TikTok */}
            <a href="https://www.tiktok.com/@app.convive" target="_blank" rel="noopener noreferrer"
              className="text-(--texto-terciario) hover:text-(--marca-principal) transition-colors duration-150">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
              </svg>
            </a>
            
            {/* Twitter */}
            <a href="https://www.x.com/appconvive" target="_blank" rel="noopener noreferrer"
              className="text-(--texto-terciario) hover:text-(--marca-principal) transition-colors duration-150">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Texto de copyright y créditos, debajo de todo */}
        <div className="border-t border-(--borde-base) mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-(--texto-sutil) text-xs">
            © 2026 Convive. Todos los derechos reservados.
          </span>
          <span className="text-(--texto-sutil) text-xs">
            Hecho con cariño por Sara C.
          </span>
        </div>

      </div>
    </footer>
  )
}
