/* TarjetaPendienteHoy.jsx: Muestra los eventos del día actual: cumpleaños, tareas, gastos y compras */
import { usePendientesHoy } from '../../../hooks/panel/inicio/usePendientesHoy.js'

// Objeto que define la etiqueta, los colores y el icono para cada tipo de pendiente
const configTipo = {
  cumpleanos: {
    etiqueta: 'Cumpleaños',
    colorIcono: '#c45c8e',
    colorFondo: '#fce7f3',
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 12 20 22 4 22 4 12"/>
        <rect x="2" y="7" width="20" height="5"/>
        <path d="M12 22V7"/>
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
      </svg>
    ),
  },
  tarea: {
    etiqueta: 'Tarea',
    colorIcono: '#b45309',
    colorFondo: '#fef3c7',
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  gasto: {
    etiqueta: 'Gasto',
    colorIcono: '#1d4ed8',
    colorFondo: '#eff6ff',
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12V22H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16v4"/>
        <path d="M22 12a2 2 0 0 0-2-2h-4a2 2 0 0 0 0 4h4a2 2 0 0 0 2-2z"/>
      </svg>
    ),
  },
  compra: {
    etiqueta: 'Compra',
    colorIcono: '#15803d',
    colorFondo: '#f0fdf4',
    icono: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    ),
  },
};

// Función que devuelve la fecha de hoy formateada en español para mostrarla en la cabecera
function obtenerFechaHoy() {
  const fechaHoy = new Date().toLocaleDateString('es-ES', {
    weekday: 'long', day: 'numeric', month: 'long',
  });
  return fechaHoy;
}

function TarjetaPendiente({ tipo, texto }) {
  // Obtengo la configuración según el tipo de pendiente, si el tipo no existe, uso la configuración de tarea
  const config = configTipo[tipo] ?? configTipo.tarea;

  return (
    <div className="flex items-center gap-3 py-2.5">
      {/* Icono con color según el tipo */}
      <span className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center" style={{ color: config.colorIcono, backgroundColor: config.colorFondo }}>
        {config.icono}
      </span>

      {/* Etiqueta y texto descriptivo */}
      <p className="flex-1 text-sm font-montserrat text-(--texto-base) leading-snug min-w-0 truncate">
        <span className="font-semibold" style={{ color: config.colorIcono }}>{config.etiqueta}: </span>
        {texto}
      </p>

    </div>
  );
}

export function TarjetaPendienteHoy() {
  const { pendientesHoy: pendientes, cargando } = usePendientesHoy();
  const fechaHoy = obtenerFechaHoy();

  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-5 flex flex-col gap-1">

      {/* Cabecera con título, icono y fecha */}
      <div className="flex items-center gap-2 mb-2">
        {/* Icono de calendario */}
        <span className="text-(--marca-principal)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        </span>
        {/* Título y fecha */}
        <h2 className="text-sm font-semibold font-montserrat text-(--texto-base)">Para hoy</h2>
        <span className="ml-auto text-xs font-montserrat text-(--texto-sutil) capitalize">{fechaHoy}</span>
      </div>

      {/* Spinner mientras se cargan los datos */}
      {cargando ? (
        <div className="flex justify-center py-4">
          <svg className="animate-spin text-(--marca-principal)" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
        </div>
      ) : pendientes.length === 0 ? (
        <p className="text-sm font-montserrat text-(--texto-terciario) py-2">Todo tranquilo por hoy.</p>
      ) : (
        <div className="divide-y divide-(--borde-base)">

          {/* Si hay pendientes, recorro la lista y muestro una tarjeta para cada uno */}
          {pendientes.map((item, indice) => (
            <TarjetaPendiente key={indice} tipo={item.tipo} texto={item.texto} />
          ))}
        </div>
      )}
    </div>
  );
}
