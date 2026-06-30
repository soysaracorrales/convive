/* BarraLateral.jsx: Menú lateral de navegación en el panel de usuario, contiene enlaces a las secciones principales, información del usuario y botón de cierre de sesión.
También incluye un menú deslizable para pantallas pequeñas */
import { NavLink, useNavigate } from 'react-router-dom'
import logo from '../../recursos/iconos/logo.svg'
import { useContext } from 'react'
import { UsuarioContext } from '../../contexto/ContextoUsuario.jsx'
import { supabase } from '../../libreria/supabase.js'

// Array con los enlaces del menú, cada uno con su etiqueta, ruta y un icono
const enlacesMenu = [
  {
    etiqueta: 'Inicio',
    ruta: '/panel',
    exacto: true,
    icono: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    etiqueta: 'Tareas',
    ruta: '/panel/tareas',
    icono: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    ),
  },
  {
    etiqueta: 'Gastos',
    ruta: '/panel/gastos',
    icono: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12V22H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16v4"/>
        <path d="M22 12a2 2 0 0 0-2-2h-4a2 2 0 0 0 0 4h4a2 2 0 0 0 2-2z"/>
      </svg>
    ),
  },
  {
    etiqueta: 'Lista de la compra',
    ruta: '/panel/lista-de-la-compra',
    icono: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    ),
  },
  {
    etiqueta: 'Turnos de limpieza',
    ruta: '/panel/turnos-de-limpieza',
    icono: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10"/>
        <polyline points="1 20 1 14 7 14"/>
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
      </svg>
    ),
  },
  {
    etiqueta: 'Notas',
    ruta: '/panel/notas',
    icono: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
      </svg>
    ),
  },
  {
    etiqueta: 'Perfil',
    ruta: '/panel/perfil',
    icono: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
]

export function BarraLateral({ estaAbierto, cerrarMenu }) {
  // Hook para redirigir a otra página
  const navegar = useNavigate();

  // Obtengo del contexto UsuarioContext toda la información y funciones necesarias
  const { nombre, email, nombrePiso, ubicacionPiso } = useContext(UsuarioContext);

  // Función para cerrar sesión, llamo a la función de supabase para cerrar sesión y luego redirijo a la página de acceso
  async function cerrarSesion() {
    await supabase.auth.signOut();
    navegar('/acceso');
  }

  {/* Barra lateral */}
  return (
    <>
      {/* Si el menú lateral está abierto en pantallas pequeñas, muestro un fondo semitransparente */}
      {estaAbierto && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={cerrarMenu} />
      )}

      {/* Menú lateral, uso un array de clases que cambian según el estado para mostrarlo o ocultarlo en pantallas pequeñas. En pantallas más grandes, siempre lo muestro */}
      <aside className={[ 'flex flex-col bg-(--fondo-terciario) border border-(--borde-base) overflow-hidden w-60 shrink-0', 'fixed top-0 left-0 z-50 h-screen rounded-none',
        'md:static md:z-auto md:h-full md:rounded-2xl', 'transition-transform duration-300',
        /* Si el menú está abierto, lo muestro, si no, lo oculto. En pantallas más grandes, siempre lo muestro */
        estaAbierto ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
      ].join(' ')}>

      {/* Cabecera del menú con el logo y botón de cierre en pantallas pequeñas */}
      <div className="px-6 pt-6 pb-5 flex items-center">
        {/* Logo */}
        <img src={logo} alt="Convive" className="h-8 w-auto" />

        {/* Botón de cierre del menú, solo visible en pantallas pequeñas */}
        <button onClick={cerrarMenu} className="md:hidden ml-auto flex items-center justify-center w-8 h-8 rounded-full bg-(--fondo-secundario) text-(--texto-terciario) hover:bg-(--borde-base) cursor-pointer -mr-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      {/* Divisor */}
      <div className="mb-4 border-t border-(--borde-base)" />

      {/* Información del piso */}
      {(nombrePiso || ubicacionPiso) && (
        <div className="px-3 mb-3">
          <div className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl bg-(--fondo-principal)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-(--marca-principal) shrink-0 mt-0.5">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            {/* Nombre del piso y ubicación */}
            <div className="min-w-0">
              {nombrePiso && <p className="text-sm font-semibold font-montserrat truncate text-(--texto-base)">{nombrePiso}</p>}
              {ubicacionPiso && <p className="text-[11px] font-montserrat truncate text-(--texto-terciario)">{ubicacionPiso}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Sección menú */}
      <div className="px-3 mb-1.5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] font-montserrat px-2 text-(--texto-terciario)">
          Menú
        </p>
      </div>

      {/* Enlaces del menú */}
      <nav className="flex flex-col gap-0.5 flex-1 px-3 overflow-y-auto">
        {/* Recorro el array de enlaces y genero un enlace para cada uno */}
        {enlacesMenu.map((enlace) => (
          <NavLink key={enlace.ruta} to={enlace.ruta} end={enlace.exacto} onClick={cerrarMenu}
            /* Si el enlace está activo, aplico unos estilos, si no, dejo los estilos normales */
            className={({ isActive }) =>
              // Estilos generales de todos los enlaces
              [ 'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-montserrat transition-all duration-200',
                // Si está activo, aplico unos estilos, si no, otros
                isActive ? 'bg-(--fondo-secundario) text-(--texto-base) font-semibold' : 'text-(--texto-terciario) font-medium hover:bg-(--fondo-secundario) hover:text-(--texto-base)',
              ].join(' ')
            }>
            {/* Para el icono, si el enlace está activo, cambio el color del icono, si no, dejo el color normal */}
            {({ isActive }) => (
              <>
                {/* Si está activo, cambio el color del icono */}
                <span className={isActive ? 'text-(--marca-principal)' : ''}>
                  {enlace.icono}
                </span>
                {/* Texto del enlace */}
                <span className="truncate">{enlace.etiqueta}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-(--borde-base)">

        {/* Información del usuario */}
        <div className="flex items-center gap-3 px-3 py-2 mb-2.5 rounded-xl bg-(--fondo-principal)">
          {/* Avatar con la inicial del nombre o email del usuario */}
          <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-(--marca-principal)">
            <span className="text-white font-bold text-xs font-montserrat">{(nombre || email).charAt(0).toUpperCase()}</span>
          </div>

          {/* Nombre y email del usuario, si el nombre no está disponible, muestro solo el email */}
          <div className="min-w-0">
            {nombre && <p className="text-sm font-semibold font-montserrat truncate text-(--texto-base)">{nombre}</p>}
            <p className="text-[11px] font-montserrat truncate text-(--texto-terciario)">{email}</p>
          </div>
        </div>

        {/* Botón para cerrar sesión */}
        <button onClick={cerrarSesion} className="flex items-center justify-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-medium font-montserrat transition-all duration-200 cursor-pointer bg-(--marca-principal) text-(--texto-inverso) hover:opacity-85">
          {/* Icono */}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Cerrar sesión
        </button>

      </div>
    </aside>
    </>
  )
}
