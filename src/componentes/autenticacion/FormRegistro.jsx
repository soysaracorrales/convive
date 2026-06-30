/* FormRegistro.jsx: Formulario de registro de nuevos usuarios con campos para nombre, correo electrónico y contraseña,
botón para mostrar/ocultar contraseña, checkbox para aceptar términos y condiciones, botón para crear cuenta y enlace para iniciar sesión */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useRegistro } from '../../hooks/autenticacion/useRegistro'

export function FormRegistro() {
  // Obtengo del hook useRegistro toda la información y funciones necesarias
  const { nombre, setNombre, email, setEmail, contrasena, setContrasena, mensajeError, cargando, crearCuenta } = useRegistro();

  // Estado para controlar si la contraseña se muestra o no
  const [verContrasena, setVerContrasena] = useState(false);

  // Función para mostrar u ocultar la contraseña cuando el usuario hace clic en el botón de ojo
  function mostrarOcultarContrasena() {
    setVerContrasena(!verContrasena);
  }

  // Función para actualizar el nombre cuando el usuario escribe en el campo
  function actualizarNombre(e) {
    setNombre(e.target.value);
  }

  // Función para actualizar el email cuando el usuario escribe en el campo
  function actualizarEmail(e) {
    setEmail(e.target.value);
  }

  // Función para actualizar la contraseña cuando el usuario escribe en el campo
  function actualizarContrasena(e) {
    setContrasena(e.target.value);
  }

  {/* Formulario de registro */}
  return (
    <form onSubmit={crearCuenta} className="flex flex-col gap-4 w-full">

      {/* Campo de nombre */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="nombre" className="text-sm font-medium text-(--texto-base)">
          Nombre
        </label>
        <input id="nombre" type="text" name="nombre" placeholder="Sara" autoComplete="given-name" required value={nombre} onChange={actualizarNombre}
          className="w-full px-4 py-2 rounded-xl border border-(--borde-base) bg-(--fondo-terciario) text-(--texto-base) placeholder:text-(--texto-sutil) text-sm outline-none focus:border-(--marca-principal) transition-colors"/>
      </div>

      {/* Campo de correo electrónico */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-(--texto-base)">
          Correo electrónico
        </label>
        <input id="email" type="email" name="email" placeholder="sara@gmail.com" autoComplete="email"
          // Patrón para validar el correo electrónico, debe contener caracteres antes y después de la @, y un dominio válido después del punto
          pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}" title="Introduce un correo electrónico válido" required value={email} onChange={actualizarEmail}
          className="w-full px-4 py-2 rounded-xl border border-(--borde-base) bg-(--fondo-terciario) text-(--texto-base) placeholder:text-(--texto-sutil) text-sm outline-none focus:border-(--marca-principal) transition-colors"/>
      </div>

      {/* Campo de contraseña */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-medium text-(--texto-base)">
          Contraseña
        </label>
        <div className="relative">
          <input id="password"
            // El tipo del input cambia entre "text" y "password" según el estado de verContrasena para mostrar u ocultar la contraseña
            type={verContrasena ? 'text' : 'password'} name="password" placeholder="········" autoComplete="new-password"
            // Patrón para validar la contraseña, debe tener mínimo 8 caracteres, al menos una letra mayúscula, una letra minúscula y un número
            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$" title="Mínimo 8 caracteres, una mayúscula, una minúscula y un número" required value={contrasena} onChange={actualizarContrasena}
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

      {/* Checkbox para aceptar términos y condiciones */}
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input type="checkbox" required className="mt-0.5 accent-(--marca-principal) cursor-pointer shrink-0"/>
        <span className="text-xs text-(--texto-secundario) leading-relaxed">Acepto los
          <Link to="/terminos-y-condiciones" className="text-(--texto-base) font-medium hover:underline"> Términos de uso</Link> y la
          <Link to="/politica-de-privacidad" className="text-(--texto-base) font-medium hover:underline"> Política de privacidad</Link>
        </span>
      </label>

      {/* Botón para crear una cuenta */}
      {/* Si está cargando, el botón se deshabilita y muestra "Creando cuenta..." */}
      <button type="submit" disabled={cargando}
        className="w-full bg-(--marca-principal) text-(--texto-inverso) font-medium text-sm py-3.5 rounded-xl hover:opacity-[0.88] hover:-translate-y-px transition-all duration-150 cursor-pointer mt-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0">
        {cargando ? 'Creando cuenta...' : 'Crear cuenta'}
      </button>

      {/* Enlace para iniciar sesión */}
      <span className="text-center text-sm font-normal text-(--texto-secundario)">¿Ya tienes cuenta?
        <Link to="/acceso" className="text-(--texto-base) font-medium"> Iniciar sesión</Link>
      </span>

    </form>
  );
}
