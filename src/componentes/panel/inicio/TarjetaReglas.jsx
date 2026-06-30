/* TarjetaReglas.jsx: Muestra las reglas del piso en una tarjeta, con un título y una lista */
export function TarjetaReglas({ reglas, cargando }) {
  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-5 flex flex-col gap-4">

      {/* Cabecera con icono y título */}
      <div className="flex items-center gap-3">
        {/* Icono */}
        <span className="text-(--marca-principal)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6"/>
            <line x1="8" y1="12" x2="21" y2="12"/>
            <line x1="8" y1="18" x2="21" y2="18"/>
            <line x1="3" y1="6" x2="3.01" y2="6"/>
            <line x1="3" y1="12" x2="3.01" y2="12"/>
            <line x1="3" y1="18" x2="3.01" y2="18"/>
          </svg>
        </span>
        {/* Título */}
        <h2 className="text-sm font-semibold font-montserrat text-(--texto-base)">Reglas del piso</h2>
      </div>

      {/* Spinner mientras se cargan los datos */}
      {cargando ? (
        <div className="flex justify-center py-2">
          <svg className="animate-spin text-(--marca-principal)" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
        </div>
      ) : (reglas ?? []).length === 0 ? (
        <p className="text-sm font-montserrat text-(--texto-terciario)">No hay reglas definidas aún.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {/* Si hay reglas, las recorro y muestro cada una con su número y texto */}
          {reglas.map((regla, indice) => (
            <div key={regla.id} className="flex items-center gap-3">
              <span className="w-5 h-5 shrink-0 flex items-center justify-center rounded-full bg-(--fondo-secundario) text-[10px] font-bold font-montserrat text-(--texto-terciario)">
                {indice + 1}
              </span>
              <p className="text-sm font-montserrat text-(--texto-base)">{regla.texto}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}
