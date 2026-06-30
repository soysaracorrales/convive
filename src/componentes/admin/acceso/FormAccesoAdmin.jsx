/* FormAccesoAdmin.jsx: Formulario de acceso al panel de administración donde se introduce email y contraseña,
puede mostrar u ocultar la contraseña */
import { useState } from 'react'
import { useAccesoAdmin } from '../../../hooks/administracion/useAccesoAdmin.js'

export function FormAccesoAdmin() {
  // Obtengo del hook useAccesoAdmin toda la información y funciones necesarias
  const { email, setEmail, contrasena, setContrasena, mensajeError, cargando, inicioSesionAdmin } = useAccesoAdmin();

  // Estado para controlar si la contraseña se muestra o no
  const [verContrasena, setVerContrasena] = useState(false);

  // Función para mostrar u ocultar la contraseña cuando el usuario hace clic en el botón de ojo
  function mostrarOcultarContrasena() {
    setVerContrasena(!verContrasena);
  }

  // Función para actualizar el email cuando el usuario escribe
  function actualizarEmail(e) {
    setEmail(e.target.value);
  }

  // Función para actualizar la contraseña cuando el usuario escribe
  function actualizarContrasena(e) {
    setContrasena(e.target.value);
  }

  {/* Formulario de acceso */}
  return (
    <div className="w-full max-w-sm">

      {/* Cabecera del formulario con título y descripción */}
      <div className="mb-8 text-center">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-(--fondo-principal) border border-(--borde-base) mb-4">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-(--marca-principal)">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </span>
        <h1 className="text-xl font-semibold text-(--texto-base) font-montserrat">Acceso administración</h1>
        <p className="text-sm text-(--texto-terciario) font-montserrat mt-1">Solo puede acceder la administradora de Convive</p>
      </div>

      {/* Formulario de acceso */}
      <form onSubmit={inicioSesionAdmin} className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-4">

        {/* Campo de correo electrónico */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-(--texto-secundario) font-montserrat">Email</label>
          <input id="email" type="email" name="email" placeholder="correo@ejemplo.com" autoComplete="email" required value={email} onChange={actualizarEmail}
            className="bg-(--fondo-principal) border border-(--borde-base) rounded-xl px-4 py-3 text-sm text-(--texto-base) font-montserrat outline-none focus:border-(--marca-principal) transition-colors"/>
        </div>

        {/* Campo de contraseña */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-(--texto-secundario) font-montserrat">Contraseña</label>
          <div className="relative">
            <input id="password" 
            // El tipo del input cambia entre "text" y "password" según el estado de verContrasena para mostrar u ocultar la contraseña 
            type={verContrasena ? 'text' : 'password'} name="password" placeholder="••••••••" autoComplete="current-password" required value={contrasena} onChange={actualizarContrasena}
              className="bg-(--fondo-principal) border border-(--borde-base) rounded-xl px-4 py-3 pr-11 text-sm text-(--texto-base) font-montserrat outline-none focus:border-(--marca-principal) transition-colors w-full"/>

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

        {/* Si hay un error, se muestra debajo del campo de contraseña */}
        {mensajeError && (
          <p className="text-sm text-(--marca-principal) font-medium text-center -mt-2">{mensajeError}</p>
        )}

        {/* Botón de acceso */}
        {/* Si está cargando, el botón se deshabilita y muestra "Iniciando sesión..." */}
        <button type="submit" disabled={cargando}
          className="mt-1 bg-(--marca-principal) text-(--texto-inverso) rounded-xl py-3 text-sm font-semibold font-montserrat hover:opacity-85 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
          {cargando ? 'Iniciando sesión...' : 'Iniciar sesión'}
        </button>

      </form>

    </div>
  )
}
