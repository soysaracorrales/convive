/* FiltrosNotas.jsx: Filtros de la página de Notas. Incluye buscador por texto
y botón para limpiar todos los filtros activos */

export function FiltrosNotas({ busqueda, setBusqueda, hayFiltrosActivos, limpiarFiltros }) {

  // Función para actualizar el estado del input de búsqueda cuando el usuario escribe
  function manejarBusqueda(evento) {
    setBusqueda(evento.target.value);
  }

  {/* Filtros de notas */}
  return (
    <div className="flex items-center gap-3 px-4 py-4 flex-wrap border-b border-(--borde-base)">

      {/* Buscador por texto */}
      <div className="flex items-center gap-2 flex-1 min-w-48 rounded-xl px-3 py-2 border border-(--borde-base) bg-(--fondo-terciario)">
        {/* Icono de lupa */}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-(--texto-terciario) shrink-0">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input type="text" value={busqueda} onChange={manejarBusqueda} placeholder="Buscar notas..."
          className="flex-1 text-sm font-montserrat outline-none bg-transparent text-(--texto-base)" />
      </div>

      {/* Botón para limpiar todos los filtros activos, solo visible si hay alguno activo */}
      {hayFiltrosActivos && (
        <button onClick={limpiarFiltros}
          className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold font-montserrat cursor-pointer text-(--marca-principal)">
          {/* Icono de resetear */}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
          Limpiar filtros
        </button>
      )}
    </div>
  )
}
