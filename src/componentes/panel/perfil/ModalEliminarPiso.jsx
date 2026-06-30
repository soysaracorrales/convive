/* ModalEliminarPiso.jsx: Modal de confirmación para eliminar el piso permanentemente.
Informa al usuario de las consecuencias y le ofrece cancelar o confirmar (solo se muestra al administrador) */

export function ModalEliminarPiso({ eliminarPiso, cancelar }) {
  {/* Modal de confirmación para eliminar el piso */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-red-500">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6"/>
                <path d="M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">Eliminar piso</h3>
          </div>
          {/* Botón de cerrar el modal */}
          <button onClick={cancelar} className="cursor-pointer text-(--texto-terciario) hover:text-(--texto-base) transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Contenido del modal con mensaje informativo */}
        <p className="text-sm font-montserrat text-(--texto-secundario) leading-relaxed">
          ¿Seguro que quieres eliminar el piso? Esta acción es <span className="font-semibold text-(--texto-base)">irreversible</span>: todos los compañeros perderán el acceso y se borrarán permanentemente todos los gastos, tareas, reglas y la lista de la compra.
        </p>

        {/* Botones para cancelar o confirmar la eliminación del piso */}
        <div className="flex gap-3 mt-1">
          <button onClick={cancelar} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat border border-(--borde-base) text-(--texto-base) hover:bg-(--fondo-secundario) transition-colors cursor-pointer">
            Cancelar
          </button>
          <button onClick={eliminarPiso} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-red-500 text-white hover:opacity-[0.88] transition-colors cursor-pointer">
            Eliminar piso
          </button>
        </div>

      </div>
    </div>
  )
}
