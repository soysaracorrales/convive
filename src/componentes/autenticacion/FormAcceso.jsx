/* FormAcceso.jsx: Formulario de inicio de sesión donde el usuario introduce su email y contraseña,
puede mostrar u ocultar la contraseña, iniciar sesión, recuperar su contraseña (en el futuro) o ir al registro */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAcceso } from '../../hooks/autenticacion/useAcceso'
import { ModalRecuperarContrasena } from './ModalRecuperarContrasena'

export function FormAcceso() {
  // Obtengo del hook useAcceso toda la información y funciones necesarias
  const { email, setEmail, contrasena, setContrasena, mensajeError, cargando, iniciarSesion } = useAcceso();

  // Estado para controlar si la contraseña se muestra o no
  const [verContrasena, setVerContrasena] = useState(false);

  // Función para mostrar u ocultar la contraseña cuando el usuario hace clic en el botón de ojo
  function mostrarOcultarContrasena() {
    setVerContrasena(!verContrasena);
  }

  // Función para actualizar el correo electrónico cuando el usuario escribe en el campo
  function actualizarEmail(e) {
    setEmail(e.target.value);
  }

  // Función para actualizar la contraseña cuando el usuario escribe en el campo
  function actualizarContrasena(e) {
    setContrasena(e.target.value);
  }

  // Estado para controlar si el modal de recuperación de contraseña está visible
  const [mensajeContrasena, setMensajeContrasena] = useState(false);

  // Función para abrir el modal de recuperación de contraseña
  function olvidasteContrasena() {
    setMensajeContrasena(true);
  }

  // Función para cerrar el modal de recuperación de contraseña
  function cerrarModalContrasena() {
    setMensajeContrasena(false);
  }

  {/* Formulario de acceso */}
  return (
    <form onSubmit={iniciarSesion} className="flex flex-col gap-4 w-full">

      {/* Modal de recuperación de contraseña */}
      {mensajeContrasena && (
        <ModalRecuperarContrasena cerrar={cerrarModalContrasena} />
      )}

      {/* Campo de correo electrónico */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-(--texto-base)">
          Correo electrónico
        </label>
        <input id="email" type="email" name="email" placeholder="sara@gmail.com" autoComplete="email" required value={email} onChange={actualizarEmail}
          className="w-full px-4 py-2 rounded-xl border border-(--borde-base) bg-(--fondo-terciario) text-(--texto-base) placeholder:text-(--texto-sutil) text-sm outline-none focus:border-(--marca-principal) transition-colors"/>
      </div>

      {/* Campo de contraseña */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="text-sm font-medium text-(--texto-base)">
            Contraseña
          </label>
          {/* Enlace "¿Olvidaste tu contraseña?" */}
          <button type="button" onClick={olvidasteContrasena}
            className="text-xs text-(--texto-secundario) hover:text-(--texto-base) transition-colors duration-150 cursor-pointer">
            ¿Olvidaste tu contraseña?
          </button>
        </div>
        <div className="relative">
          <input id="password"
          // El tipo del input cambia entre "text" y "password" según el estado de verContrasena para mostrar u ocultar la contraseña
          type={verContrasena ? 'text' : 'password'} name="password" placeholder="········" autoComplete="current-password" required value={contrasena} onChange={actualizarContrasena}
            className="w-full px-4 py-2 pr-11 rounded-xl border border-(--borde-base) bg-(--fondo-terciario) text-(--texto-base) placeholder:text-(--texto-sutil) text-sm outline-none focus:border-(--marca-principal) transition-colors"/>

          {/* Botón de ojo para mostrar/ocultar contraseña */}
          <button type="button" onClick={mostrarOcultarContrasena}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-(--texto-terciario) hover:text-(--texto-base) transition-colors duration-150 cursor-pointer">

            {verContrasena ? (
              /* Ojo tachado */
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            ) : (
              /* Ojo abierto */
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Si hay un mensaje de error, se muestra debajo del campo de contraseña */}
      {mensajeError && (
        <p className="text-sm text-(--marca-principal) font-medium text-center -mt-2">{mensajeError}</p>
      )}

      {/* Botón de inicio de sesión */}
      {/* Si está cargando, el botón se deshabilita y muestra "Iniciando sesión..." */}
      <button type="submit" disabled={cargando}
        className="w-full bg-(--marca-principal) text-(--texto-inverso) font-medium text-sm py-3.5 rounded-xl hover:opacity-[0.88] hover:-translate-y-px transition-all duration-150 cursor-pointer mt-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0">
        {cargando ? 'Iniciando sesión...' : 'Iniciar sesión'}
      </button>

      {/* Enlace para registrarse */}
      <span className="text-center text-sm font-normal text-(--texto-secundario)">¿Aún no tienes cuenta?
        <Link to="/registro" className="text-(--texto-base) font-medium"> Crear mi piso</Link>
      </span>

    </form>
  );
}
