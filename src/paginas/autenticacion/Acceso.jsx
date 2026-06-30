/* Acceso.jsx: Página para iniciar sesión. Formulario con email y contraseña, enlaces y un vídeo a la derecha en pantallas grandes */
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FormAcceso } from '../../componentes/autenticacion/FormAcceso.jsx'
import logo from '../../recursos/iconos/logo.svg'
import video from '../../recursos/videos/video-panel.mp4'

export function Acceso() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Acceso - Convive'
  }, []);

  return (
    <div className="min-h-screen flex bg-(--fondo-principal)">

      {/* Formulario de inicio de sesión, al lado izquierdo */}
      <div className="flex-1 flex flex-col px-4 lg:px-12 pt-6">

        {/* Logo con enlace al inicio */}
        <Link to="/">
          <img src={logo} alt="Logo Convive" className="w-20 h-auto block" />
        </Link>

        <div className="flex flex-col justify-center flex-1">

        {/* Contenido principal del formulario */}
        <div className="flex flex-col max-w-100 w-full mx-auto">

          {/* Cabecera del formulario */}
          <div className="mb-8">
            <h1 className="font-gelica font-light text-3xl text-(--texto-base) leading-tight mb-2">
              ¡Bienvenido/a de nuevo!
            </h1>
            <p className="text-sm text-(--texto-secundario) font-normal leading-relaxed">
              Tu piso te espera. Entra y sigue al día con las tareas, gastos y lo que queda pendiente.
            </p>
          </div>

          {/* Formulario */}
          <FormAcceso />
        </div>

        </div>

      </div>

      {/* Video del panel, solo visible en pantallas grandes */}
      <div className="hidden lg:flex lg:w-1/2 bg-(--fondo-secundario) rounded-l-3xl my-4 items-center justify-center p-10">
        <div className="w-full rounded-2xl overflow-hidden shadow-lg shadow-black/20">
          <video src={video} autoPlay muted loop playsInline className="w-full h-auto block" />
        </div>
      </div>

    </div>
  );
}
