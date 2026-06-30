/* ModalEliminarProducto.jsx: Modal de confirmación para eliminar un producto de la lista de la compra */

export function ModalEliminarProducto({ producto, eliminarProducto, cancelar }) {
  {/* Modal de confirmación para eliminar producto */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono de advertencia, título y botón de cerrar */}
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
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">Eliminar producto</h3>
          </div>
          {/* Botón de cerrar el modal */}
          <button onClick={cancelar} className="cursor-pointer text-(--texto-terciario) hover:text-(--texto-base) transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Texto explicativo con el nombre del producto que se va a eliminar */}
        <p className="text-sm font-montserrat text-(--texto-secundario) leading-relaxed">
          ¿Seguro que quieres eliminar <span className="font-semibold text-(--texto-base)">{producto.nombre}</span> de la lista de la compra? Esta acción no se puede deshacer.
        </p>

        {/* Botones de cancelar y confirmar */}
        <div className="flex gap-3 mt-1">

          {/* Botón para cancelar y cerrar el modal */}
          <button onClick={cancelar} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat border border-(--borde-base) text-(--texto-base) hover:bg-(--fondo-secundario) transition-colors cursor-pointer">
            Cancelar
          </button>

          {/* Botón para confirmar la eliminación del producto */}
          <button onClick={eliminarProducto} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-red-500 text-white hover:opacity-[0.88] transition-colors cursor-pointer">
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}
