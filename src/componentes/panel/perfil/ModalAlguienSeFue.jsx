/* ModalAlguienSeFue.jsx: Modal informativo que se muestra cuando un compañero abandona el piso 
(ya sea por decisión propia o porque el administrador lo eliminó), se muestra a todos los miembros del piso excepto al que se fue */

export function ModalAlguienSeFue({ nombre, cerrar }) {
  {/* Modal informativo de compañero que se fue */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-(--texto-secundario)">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">{nombre} ha abandonado el piso</h3>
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
          {nombre} ya no forma parte de tu piso.
        </p>

        {/* Botón para cerrar el modal */}
        <button onClick={cerrar} className="w-full px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors cursor-pointer">
          Entendido
        </button>

      </div>
    </div>
  )
}
