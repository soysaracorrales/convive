/* CabeceraPanelAdmin.jsx: Cabecera del panel de administración, con título y botón de cerrar sesión */

export function CabeceraPanelAdmin({ cerrarSesion }) {
  return (
    <header className="bg-(--fondo-principal) border-b border-(--borde-base) px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      
      { /* Título y subtítulo */ }
      <div>
        <h1 className="text-2xl font-semibold font-montserrat text-(--texto-base)">Panel de administración</h1>
        <p className="text-sm font-montserrat text-(--texto-terciario) mt-0.5">Solo visible para la administradora de Convive</p>
      </div>
      
      { /* Botón de cerrar sesión */ }
      <button onClick={cerrarSesion}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium font-montserrat text-(--texto-inverso) bg-(--marca-principal) hover:opacity-85 transition-opacity cursor-pointer self-start sm:self-auto">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/>
          <line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        Cerrar sesión
      </button>

    </header>
  )
}
