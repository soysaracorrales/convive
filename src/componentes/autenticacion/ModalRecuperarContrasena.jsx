/* ModalRecuperarContrasena.jsx: Modal informativo que aparece cuando el usuario pulsa "¿Olvidaste tu contraseña?".
Muestra un mensaje indicando que la funcionalidad estará disponible próximamente */

export function ModalRecuperarContrasena({ cerrar }) {
  {/* Modal de recuperación de contraseña */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-(--marca-principal)">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">¿Olvidaste tu contraseña?</h3>
          </div>
          {/* Botón de cerrar el modal */}
          <button onClick={cerrar} className="cursor-pointer text-(--texto-terciario) hover:text-(--texto-base) transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Contenido del modal con mensaje informativo */}
        <p className="text-sm font-montserrat text-(--texto-secundario) leading-relaxed">
          Estamos trabajando en esta función y la añadiremos próximamente. ¡Gracias por tu paciencia!
        </p>

        {/* Botón para ir al panel */}
        <button onClick={cerrar}
          className="w-full px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors cursor-pointer">
          Entendido
        </button>

      </div>
    </div>
  )
}