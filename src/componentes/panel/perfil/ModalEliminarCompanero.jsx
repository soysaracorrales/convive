/* ModalEliminarCompanero.jsx: Modal de confirmación para eliminar a un compañero del piso.
Informa al usuario de las consecuencias y le ofrece cancelar o confirmar (solo se muestra al administrador) */

export function ModalEliminarCompanero({ companero, eliminarCompanero, cancelar }) {
  {/* Modal de confirmación para eliminar a un compañero */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-red-500">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">Eliminar compañero</h3>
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
          ¿Seguro que quieres eliminar a <span className="font-semibold text-(--texto-base)">{companero.nombre}</span> del piso? Perderá acceso a toda la información del piso y no podrá participar en las actividades del mismo.
        </p>

        {/* Botones para cancelar o confirmar la eliminación del compañero */}
        <div className="flex gap-3 mt-1">
          <button onClick={cancelar} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat border border-(--borde-base) text-(--texto-base) hover:bg-(--fondo-secundario) transition-colors cursor-pointer">
            Cancelar
          </button>
          <button onClick={eliminarCompanero} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-red-500 text-white hover:opacity-[0.88] transition-colors cursor-pointer">
            Eliminar
          </button>
        </div>

      </div>
    </div>
  )
}
