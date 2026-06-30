/* ModalCookies.jsx: Modal de cookies que aparece la primera vez que el usuario visita la web.
Permite aceptar o rechazar las cookies y guarda la elección en el localStorage */
import { useState } from 'react'
import { Link } from 'react-router-dom'

export function ModalCookies() {
  /* Estado para controlar si el banner de cookies está visible.
  Por defecto, el banner se muestra si no hay una elección guardada en el localStorage */
  const [visible, setVisible] = useState(() => !localStorage.getItem('cookies-aceptadas'));

  // Función para aceptar las cookies y ocultar el banner
  function aceptar() {
    localStorage.setItem('cookies-aceptadas', 'true');
    setVisible(false);
  }

  // Función para rechazar las cookies y ocultar el banner
  function rechazar() {
    localStorage.setItem('cookies-aceptadas', 'false');
    setVisible(false);
  }

  // Si el modal no es visible, no hago nada
  if (!visible) {
    return null;
  }

  {/* Banner de cookies */}
  return (
    <div className="fixed bottom-5 left-5 z-50 w-80 bg-(--marca-principal) rounded-xl shadow-md p-5 flex flex-col gap-4">

      {/* Texto informativo con enlace a la política de cookies */}
      <p className="text-sm text-(--texto-inverso)/90 leading-relaxed">
        Convive utiliza cookies esenciales para asegurar una experiencia correcta y segura.{' '}
        <Link to="/politica-de-cookies" className="text-(--texto-inverso) underline underline-offset-2 hover:opacity-75 transition-opacity duration-150">
          Política de cookies
        </Link>
      </p>

      {/* Botones para aceptar o rechazar las cookies */}
      <div className="flex items-center gap-2">
        <button onClick={rechazar} className="flex-1 text-sm font-medium py-2 rounded-lg border border-(--texto-inverso)/40 text-(--texto-inverso)/80 hover:bg-white/10 transition-colors duration-150 cursor-pointer">
          Rechazar
        </button>
        <button onClick={aceptar} className="flex-1 text-sm font-medium py-2 rounded-lg bg-(--fondo-principal) text-(--marca-principal) hover:opacity-90 transition-opacity duration-150 cursor-pointer">
          Aceptar
        </button>
      </div>

    </div>
  )
}
