/* ModalCompaneroEliminado.jsx: Modal informativo que se muestra tras eliminar
a un compañero del piso, confirmando que ya no tiene acceso (solo se muestra al administrador que elimino al compañero) */

export function ModalCompaneroEliminado({ nombreCompanero, nombrePiso, cerrar }) {
  {/* Modal informativo de compañero eliminado */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-(--marca-principal)">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="23" y1="11" x2="17" y2="11"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">Has eliminado a este compañero</h3>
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
          <p className="text-sm font-montserrat font-semibold text-(--marca-principal)">{nombreCompanero}</p>
          <p className="text-sm font-montserrat text-(--texto-secundario) leading-relaxed">
            Ya no tiene acceso al piso <span className="font-semibold text-(--texto-base)">{nombrePiso}</span>.
          </p>
        </div>

        {/* Botón para cerrar el modal */}
        <button onClick={cerrar} className="w-full mt-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors cursor-pointer">
          Entendido
        </button>

      </div>
    </div>
  )
}
