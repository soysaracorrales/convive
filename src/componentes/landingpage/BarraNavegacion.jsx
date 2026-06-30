/* BarraNavegacion.jsx: Menú de navegación, contiene el logo, enlaces a las diferentes secciones y botones de registro e inicio de sesión.
Tambien incluye un menú hamburguesa para pantallas pequeñas */
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../recursos/iconos/logo.svg'

export function BarraNavegacion() {
  // Estado para controlar si el menú hamburguesa está abierto o cerrado en pantallas pequeñas
  const [menuAbierto, setMenuAbierto] = useState(false);
  
  // Estado para controlar si el usuario hace scroll
  const [scrollActivo, setScrollActivo] = useState(false);

  // Efecto para detectar el scroll y actualizar el estado
  useEffect(() => {
    // Función que se ejecuta cada vez que el usuario hace scroll
    function detectarScroll() {
      setScrollActivo(window.scrollY > 40);
    }
    // Evento para detectar el scroll
    window.addEventListener('scroll', detectarScroll, { passive: true });
    // Limpio el evento al no hacer scroll para evitar problemas
    return () => window.removeEventListener('scroll', detectarScroll);
  }, []);

  // Función para alternar el estado del menú hamburguesa en pantallas pequeñas (abrir o cerrar)
  function alternarMenu() {
    setMenuAbierto(!menuAbierto);
  }

  // Función para cerrar el menú hamburguesa (solo en pantallas pequeñas)
  function cerrarMenu() {
    setMenuAbierto(false);
  }

  // Función para navegar a una sección específica de la página (usada en el menú hamburguesa para pantallas pequeñas)
  function navegarA(id) {
    cerrarMenu();
    // Busca el elemento HTML con ese id y hace scroll hasta él
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  // Función para navegar a la sección de funcionalidades
  function irAFuncionalidades() {
    navegarA('funcionalidades');
  }

  // Función para navegar a la sección de cómo funciona
  function irAComoFunciona() {
    navegarA('como-funciona');
  }

  // Función para navegar a la sección de opiniones
  function irAOpiniones() {
    navegarA('opiniones');
  }

  // Función para navegar a la sección de preguntas frecuentes
  function irAFaq() {
    navegarA('faq');
  }

  {/* Barra de navegación */}
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">

      {/* Menú de navegación principal */}
      <div className="w-full flex items-center justify-center px-4 mt-4">
        <div className="w-full max-w-6xl">
          <nav className={`grid grid-cols-[1fr_auto_1fr] items-center py-2 px-4 mx-auto rounded-4xl border transition-all duration-300 ${scrollActivo ? 'bg-(--fondo-secundario)/80 border-(--borde-base)/50 backdrop-blur-sm' : 'bg-(--fondo-secundario) border-(--borde-base)'}`}>

            {/* Logo, al lado izquierdo */}
            <Link to="/">
              <img src={logo} alt="Logo Convive" className="w-20 h-auto block" />
            </Link>

            {/* Enlaces de navegación, en el centro. Solo visible en pantallas grandes */}
            <div className="hidden lg:flex items-center gap-1">
              <a href="#funcionalidades" className="font-medium text-sm px-4 py-2 rounded-full whitespace-nowrap text-(--texto-secundario) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150 cursor-pointer">
                Funcionalidades
              </a>
              <a href="#como-funciona" className="font-medium text-sm px-4 py-2 rounded-full whitespace-nowrap text-(--texto-secundario) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150 cursor-pointer">
                Cómo funciona
              </a>
              <a href="#opiniones" className="font-medium text-sm px-4 py-2 rounded-full whitespace-nowrap text-(--texto-secundario) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150 cursor-pointer">
                Opiniones
              </a>
              <a href="#faq" className="font-medium text-sm px-4 py-2 rounded-full whitespace-nowrap text-(--texto-secundario) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150 cursor-pointer">
                FAQ
              </a>
            </div>

            {/* Botones de acceso y registro, lado derecho. Solo visible en pantallas grandes */}
            <div className="hidden lg:flex items-center justify-end gap-2">
              <Link to="/acceso" className="font-medium text-sm px-4 py-2 rounded-full whitespace-nowrap text-(--texto-base) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150">
                Iniciar sesión
              </Link>
              <Link to="/registro" className="bg-(--marca-principal) font-medium text-sm px-4 py-2 rounded-full whitespace-nowrap text-(--texto-inverso) hover:opacity-[0.88] hover:-translate-y-px transition-all duration-150">
                Crear mi piso
              </Link>
            </div>

            {/* --- A partir de aquí es para tablet y móvil --- */}

            {/* Menú hamburguesa. Solo visible en pantallas pequeñas */}
            <div className="flex lg:hidden items-center justify-end gap-1.5 col-start-3">

              {/* Botón de menú hamburguesa */}
              <button onClick={alternarMenu}
                className="p-2 rounded-full text-(--texto-base) hover:bg-black/6 transition-all duration-150 cursor-pointer">

                {menuAbierto ? (
                  /* Icono de X */
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                ) : (
                  /* Icono de hamburguesa */
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="4" y1="6" x2="20" y2="6"/>
                    <line x1="4" y1="12" x2="20" y2="12"/>
                    <line x1="4" y1="18" x2="20" y2="18"/>
                  </svg>
                )}
              </button>
            </div>

          </nav>

          {/* Menú desplegable para pantallas pequeñas, solo visible al hacer clic en el menú hamburguesa */}
          {menuAbierto && (
            <div className="lg:hidden mt-2 bg-(--fondo-secundario) rounded-3xl border border-(--borde-base) overflow-hidden">

              {/* Enlaces a las secciones de la página */}
              <div className="flex flex-col p-3 gap-1">
                <button onClick={irAFuncionalidades} className="font-medium text-sm px-4 py-3 rounded-xl text-left text-(--texto-secundario) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150 cursor-pointer">
                  Funcionalidades
                </button>

                <button onClick={irAComoFunciona} className="font-medium text-sm px-4 py-3 rounded-xl text-left text-(--texto-secundario) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150 cursor-pointer">
                  Cómo funciona
                </button>

                <button onClick={irAOpiniones} className="font-medium text-sm px-4 py-3 rounded-xl text-left text-(--texto-secundario) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150 cursor-pointer">
                  Opiniones
                </button>

                <button onClick={irAFaq} className="font-medium text-sm px-4 py-3 rounded-xl text-left text-(--texto-secundario) hover:bg-(--fondo-principal) hover:text-(--texto-base) transition-all duration-150 cursor-pointer">
                  FAQ
                </button>
              </div>

              {/* Botones de acceso y registro */}
              <div className="flex flex-col gap-2 px-4 pb-4">
                <Link to="/acceso" className="font-medium text-sm px-4 py-2.5 rounded-full text-center text-(--texto-base) bg-(--fondo-terciario) border border-(--borde-base) hover:opacity-80 transition-all duration-150">
                  Iniciar sesión
                </Link>
                <Link to="/registro" className="bg-(--marca-principal) font-medium text-sm px-4 py-2.5 rounded-full text-center text-(--texto-inverso) hover:opacity-[0.88] transition-all duration-150">
                  Crear mi piso
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>

    </header>
  )
}
