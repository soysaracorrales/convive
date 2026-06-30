/* TarjetasEstadisticas.jsx: Tarjetas que muestran las estadísticas del panel de administración, mostrando el piso con más miembros, la tasa de conversión y la media de miembros por piso */

export function TarjetasEstadisticas({ pisoConMasMiembros, tasaConversion, mediaMiembros }) {
  return (
    <section>
      <h2 className="text-lg font-semibold font-montserrat text-(--texto-base) mb-4">Estadísticas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        { /* Tarjeta del piso con más miembros */ }
        <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-2">
          <span className="text-(--marca-principal)">
            {/* Icono */ }
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </span>
          <p className="text-4xl font-bold font-mono tracking-widest text-(--texto-base) mt-2">
            {/* Si hay un piso con más miembros, mostrar su código, si no, mostrar 'Sin datos' */ }
            {pisoConMasMiembros?.codigo ?? 'Sin datos'}
          </p>
          <p className="text-sm font-semibold font-montserrat text-(--texto-base)">Piso con más miembros</p>
          <p className="text-xs font-montserrat text-(--texto-terciario)">
            {/* Si hay un piso con más miembros, mostrar el número de miembros, si no, mostrar 'Todavía no hay pisos registrados' */ }
            {pisoConMasMiembros ? `${pisoConMasMiembros.miembrosTotales} miembro${pisoConMasMiembros.miembrosTotales !== 1 ? 's' : ''}` : 'Todavía no hay pisos registrados'}
          </p>
        </div>

        { /* Tarjeta de la tasa de conversión */ }
        <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-2">
          <span className="text-(--marca-principal)">
            {/* Icono */ }
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10"/>
              <line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
          </span>
          <p className="text-4xl font-bold font-montserrat text-(--texto-base) mt-2">
            {tasaConversion}%
          </p>
          <p className="text-sm font-semibold font-montserrat text-(--texto-base)">Tasa de conversión</p>
          <p className="text-xs font-montserrat text-(--texto-terciario)">Usuarios que completaron el registro y tienen piso</p>
        </div>

        { /* Tarjeta de la media de miembros por piso */ }
        <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-2">
          <span className="text-(--marca-principal)">
            {/* Icono */ }
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </span>
          <p className="text-4xl font-bold font-montserrat text-(--texto-base) mt-2">
            {mediaMiembros}
          </p>
          <p className="text-sm font-semibold font-montserrat text-(--texto-base)">Media de miembros</p>
          <p className="text-xs font-montserrat text-(--texto-terciario)">Miembros por piso de media</p>
        </div>

      </div>
    </section>
  )
}
