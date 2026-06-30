/* TarjetaFestivos.jsx: Muestra los próximos días festivos del piso,
con el nombre, la fecha y los días que quedan para cada uno */
import { useFestivos } from '../../../hooks/panel/inicio/useFestivos'
import { fechaLimiteTarjeta } from '../../../utilidades/fechaLimiteTarjeta'

export function TarjetaFestivos() {
  // Obtengo del hook useFestivos toda la información y funciones necesarias
  const { festivos, cargando, error } = useFestivos();

  // Si está cargando, muestro un spinner mientras se obtienen los festivos
  if (cargando) {
    return (
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-5 flex items-center gap-3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="animate-spin text-(--marca-principal) shrink-0">
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        <span className="text-sm font-montserrat text-(--texto-terciario)">Cargando festivos...</span>
      </div>
    )
  }

  // Si hay un error o no hay festivos, no muestro nada
  if (error || festivos.length === 0) {
    return null;
  }

  {/* Tarjeta de festivos */}
  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-5 flex flex-col gap-4">

      {/* Título */}
      <div className="flex items-center gap-2">
        <span className="text-(--marca-principal)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </span>
        <h2 className="text-sm font-semibold font-montserrat text-(--texto-base)">Próximos días festivos</h2>
      </div>

      {/* Lista de festivos */}
      <div className="flex flex-col gap-3">
        {/* Recorro el array de festivos y muestro cada uno con su nombre, fecha y días restantes */}
        {festivos.map((festivo) => (
          <div key={festivo.fecha} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-montserrat text-(--texto-base)">{festivo.nombre}</p>
              <p className="text-xs font-montserrat text-(--texto-terciario)">
                {fechaLimiteTarjeta(festivo.fecha)}
              </p>
            </div>
            {/* Etiqueta con los días restantes hasta el festivo */}
            <span className="text-xs font-montserrat font-medium text-[#92400e] bg-[#fef3c7] rounded-full px-2 py-0.5 shrink-0">
              {festivo.diasRestantes === 0 ? 'Hoy' : festivo.diasRestantes === 1 ? 'Mañana' : `${festivo.diasRestantes} días`}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
