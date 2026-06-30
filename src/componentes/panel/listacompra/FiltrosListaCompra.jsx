/* FiltrosListaCompra.jsx: Filtros de la página de Lista de la Compra. Incluye buscador por texto, botones de estado,
selector de persona que añadió el producto, selector de categoría, selector de prioridad y botón para limpiar todos los filtros activos */

// Opciones de filtro por estado del producto
const FILTROS_ESTADO = ['Todos', 'Por comprar', 'Comprados'];

export function FiltrosListaCompra({ busqueda, setBusqueda, filtroEstado, setFiltroEstado,
  personas, filtroPersona, setFiltroPersona, categorias, filtroCategoria, setFiltroCategoria,
  prioridades, filtroPrioridad, setFiltroPrioridad, hayFiltrosActivos, limpiarTodosLosFiltros }) {

  // Función para actualizar el filtro de estado cuando el usuario selecciona una opción
  function manejarFiltroEstado(filtro) {
    return () => setFiltroEstado(filtro);
  }

  // Función para actualizar el estado del input de búsqueda cuando el usuario escribe
  function manejarBusqueda(evento) {
    setBusqueda(evento.target.value);
  }

  // Función para actualizar el filtro de persona que añadió el producto cuando el usuario selecciona una opción
  function manejarFiltroPersona(evento) {
    setFiltroPersona(evento.target.value);
  }

  // Función para actualizar el filtro de categoría cuando el usuario selecciona una opción
  function manejarFiltroCategoria(evento) {
    setFiltroCategoria(evento.target.value);
  }

  // Función para actualizar el filtro de prioridad cuando el usuario selecciona una opción
  function manejarFiltroPrioridad(evento) {
    setFiltroPrioridad(evento.target.value);
  }

  {/* Filtros de lista de la compra */}
  return (
    <div className="flex items-center gap-3 px-4 py-4 flex-wrap border-b border-(--borde-base)">

      {/* Buscador por texto */}
      <div className="flex items-center gap-2 flex-1 min-w-48 rounded-xl px-3 py-2 border border-(--borde-base) bg-(--fondo-terciario)">
        {/* Icono de lupa */}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-(--texto-terciario) shrink-0">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input type="text" value={busqueda} onChange={manejarBusqueda} placeholder="Buscar productos..."
          className="flex-1 text-sm font-montserrat outline-none bg-transparent text-(--texto-base)" />
      </div>

      {/* Botones para filtrar por estado del producto */}
      <div className="flex items-center rounded-xl p-1 gap-0.5 bg-(--fondo-terciario) border border-(--borde-base)">
        {/* Recorro las opciones de filtro por estado y creo un botón por cada una */}
        {FILTROS_ESTADO.map(filtro => (
          <button key={filtro} onClick={manejarFiltroEstado(filtro)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold font-montserrat cursor-pointer transition-all"
            /* Si el filtro está activo, tiene unos estilos, si no, tiene otros */
            style={{ backgroundColor: filtroEstado === filtro ? 'var(--fondo-secundario)' : 'transparent',
              color: filtroEstado === filtro ? 'var(--texto-base)' : 'var(--texto-terciario)',
              boxShadow: filtroEstado === filtro ? '0 1px 4px rgba(0,0,0,0.08)' : 'none' }}>
            {filtro}
          </button>
        ))}
      </div>

      {/* Selector para filtrar por persona que añadió el producto */}
      <div className="flex items-center gap-1.5 rounded-xl px-3 py-2 border border-(--borde-base) bg-(--fondo-terciario)">
        {/* Icono de persona */}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-(--texto-terciario) shrink-0">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>

        {/* Select para elegir el filtro de persona que añadió el producto */}
        <select value={filtroPersona} onChange={manejarFiltroPersona}
          className="text-xs font-semibold font-montserrat cursor-pointer outline-none appearance-none bg-transparent pr-3 text-(--texto-base)">
          <option value="Todas">Añadido por</option>
          {/* Recorro el array de personas (saltándome la primera que es "Todas") y creo una opción por cada una */}
          {personas.slice(1).map(persona => <option key={persona} value={persona}>{persona}</option>)}
        </select>

        {/* Flecha del select */}
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="pointer-events-none -ml-3 text-(--texto-terciario)">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      {/* Selector para filtrar por categoría */}
      <div className="flex items-center gap-1.5 rounded-xl px-3 py-2 border border-(--borde-base) bg-(--fondo-terciario)">
        {/* Icono de etiqueta */}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-(--texto-terciario) shrink-0">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
          <line x1="7" y1="7" x2="7.01" y2="7"/>
        </svg>

        {/* Select para elegir el filtro de categoría */}
        <select value={filtroCategoria} onChange={manejarFiltroCategoria}
          className="text-xs font-semibold font-montserrat cursor-pointer outline-none appearance-none bg-transparent text-(--texto-base)">
          <option value="Todas">Categoría</option>
          {/* Recorro el array de categorías (saltándome la primera que es "Todas") y creo una opción por cada una */}
          {categorias.slice(1).map(categoria => <option key={categoria} value={categoria}>{categoria}</option>)}
        </select>

        {/* Flecha del select */}
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="pointer-events-none text-(--texto-terciario) shrink-0">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      {/* Selector para filtrar por prioridad */}
      <div className="flex items-center gap-1.5 rounded-xl px-3 py-2 border border-(--borde-base) bg-(--fondo-terciario)">
        {/* Icono de prioridad */}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-(--texto-terciario) shrink-0">
          <path d="M4 6h16M4 12h10M4 18h6"/>
        </svg>

        {/* Select para elegir el filtro de prioridad */}
        <select value={filtroPrioridad} onChange={manejarFiltroPrioridad}
          className="text-xs font-semibold font-montserrat cursor-pointer outline-none appearance-none bg-transparent pr-3 text-(--texto-base)">
          <option value="Todas">Prioridad</option>
          {/* Recorro el array de prioridades (saltándome la primera que es "Todas") y creo una opción por cada una */}
          {prioridades.slice(1).map(prioridad => <option key={prioridad} value={prioridad}>{prioridad}</option>)}
        </select>

        {/* Flecha del select */}
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="pointer-events-none -ml-3 text-(--texto-terciario)">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      {/* Botón para limpiar todos los filtros activos, solo visible si hay alguno activo */}
      {hayFiltrosActivos && (
        <button onClick={limpiarTodosLosFiltros}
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
