/* TarjetaDatosPersonales.jsx: Tarjeta que muestra los datos personales del usuario
y su rol en el piso */

// Tarjeta de datos personales del usuario
export function TarjetaDatosPersonales({ usuario, esAdmin }) {

{/* Tarjeta de datos personales */}
  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-5">

      {/* Título con icono */}
      <div className="flex items-center gap-3">
        <span className="text-(--marca-principal)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </span>
        <h2 className="text-base font-semibold font-montserrat text-(--texto-base)">Datos personales</h2>
      </div>

      {/* Nombre */}
      <div className="flex items-center gap-3">
        <span className="text-(--texto-terciario) shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </span>
        <div className="flex flex-col gap-0.5 min-w-0">
          <p className="text-xs font-medium font-montserrat text-(--texto-terciario)">Nombre</p>
          <p className="text-sm font-montserrat text-(--texto-base) truncate">{usuario.nombre}</p>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-center gap-3">
        <span className="text-(--texto-terciario) shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
        </span>
        <div className="flex flex-col gap-0.5 min-w-0">
          <p className="text-xs font-medium font-montserrat text-(--texto-terciario)">Email</p>
          <p className="text-sm font-montserrat text-(--texto-base) truncate">{usuario.email}</p>
        </div>
      </div>

      {/* Rol */}
      <div className="flex items-center gap-3">
        <span className="text-(--texto-terciario) shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
            <line x1="7" y1="7" x2="7.01" y2="7"/>
          </svg>
        </span>
        <div className="flex flex-col gap-0.5">
          <p className="text-xs font-medium font-montserrat text-(--texto-terciario)">Rol</p>
          <span className={`self-start text-xs font-semibold font-montserrat px-2.5 py-1 rounded-full ${esAdmin ? 'bg-(--marca-principal) text-white' : 'bg-stone-100 text-stone-600'}`}>
            {esAdmin ? 'Administrador' : 'Miembro'}
          </span>
        </div>
      </div>

    </div>
  )
}
