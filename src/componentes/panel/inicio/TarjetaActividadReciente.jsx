/* TarjetaActividadReciente: Muestra un resumen de la actividad reciente del piso,
ordenada por fecha, incluyendo tareas, gastos, productos y eventos */
import { fechaActividadInicio } from '../../../utilidades/fechaActividadInicio.js'
import { useActividadReciente } from '../../../hooks/panel/inicio/useActividadReciente.js'

// Objeto que define el icono para cada tipo de actividad
const tiposActividad = {
  tarea: {
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    ),
  },
  gasto: {
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12V22H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16v4"/>
        <path d="M22 12a2 2 0 0 0-2-2h-4a2 2 0 0 0 0 4h4a2 2 0 0 0 2-2z"/>
      </svg>
    ),
  },
  compra: {
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
  evento: {
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
  },
  nota: {
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },
};

// Componente individual para mostrar cada actividad reciente con su icono, descripción y fecha
function TarjetaActividad({ tipo, texto, fecha }) {
  // Obtengo el icono según el tipo de actividad, si falla el tipo, uso el icono de nota
  const { icono } = tiposActividad[tipo] ?? tiposActividad.nota;

  return (
    <div className="flex items-center gap-3 py-2.5">
      {/* Icono */}
      <span className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-(--marca-principal) bg-(--fondo-secundario)">
        {icono}
      </span>
      {/* Descripción */}
      <p className="flex-1 text-sm font-montserrat text-(--texto-base) leading-snug min-w-0 truncate">
        {texto}
      </p>
      {/* Fecha */}
      <span className="shrink-0 text-xs font-montserrat text-(--texto-sutil) whitespace-nowrap">
        {fechaActividadInicio(fecha)}
      </span>
    </div>
  );
}

export function TarjetaActividadReciente() {
  const { actividades, cargando } = useActividadReciente();

  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-5 flex flex-col gap-1">

      {/* Título */}
      <div className="flex items-center gap-2 mb-2">
        {/* Icono de reloj */}
        <span className="text-(--marca-principal)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </span>
        <h2 className="text-sm font-semibold font-montserrat text-(--texto-base)">Actividad reciente</h2>
      </div>

      {/* Spinner mientras se cargan los datos */}
      {cargando ? (
        <div className="flex justify-center py-4">
          <svg className="animate-spin text-(--marca-principal)" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
        </div>
      ) : actividades.length === 0 ? (
        <p className="text-sm font-montserrat text-(--texto-terciario) py-2">No hay actividad reciente.</p>
      ) : (
        <div className="divide-y divide-(--borde-base)">

          {/* Si hay actividades, recorro la lista y muestro una tarjeta para cada una */}
          {actividades.map((actividad, indice) => (
            <TarjetaActividad key={indice} tipo={actividad.tipo} texto={actividad.texto} fecha={actividad.fecha} />
          ))}
        </div>
      )}
    </div>
  );
}
