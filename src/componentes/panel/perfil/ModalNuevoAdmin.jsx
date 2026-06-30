/* ModalNuevoAdmin.jsx: Modal informativo que se muestra cuando el usuario pasa
a ser el nuevo administrador del piso tras la marcha del anterior */

export function ModalNuevoAdmin({ nombrePiso, cerrar }) {
  {/* Modal informativo de nuevo administrador */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-(--marca-principal)">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">¡Ahora eres el administrador!</h3>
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
        <div className="flex flex-col gap-1">
          {nombrePiso && <p className="text-sm font-montserrat font-semibold text-(--marca-principal)">{nombrePiso}</p>}
          <p className="text-sm font-montserrat text-(--texto-secundario) leading-relaxed">
            El anterior administrador ha abandonado el piso. A partir de ahora tú gestionas el piso: puedes eliminar compañeros, gestionar las reglas y más.
          </p>
        </div>

        {/* Botón para cerrar el modal */}
        <button onClick={cerrar} className="w-full px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors cursor-pointer">
          Entendido
        </button>

      </div>
    </div>
  )
}
