/* TarjetasResumen.jsx: Muestra las tarjetas de resumen del piso,
incluye tareas pendientes, gastos del mes, lista de la compra y notas */
import { useTarjetasResumen } from '../../../hooks/panel/inicio/useTarjetasResumen.js'

// Objeto que define el icono para cada tipo de tarjeta
const iconosTarjetas = {
  'Tareas pendientes': (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 11 12 14 22 4"/>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
    </svg>
  ),
  'Gastos del mes': (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12V22H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16v4"/>
      <path d="M22 12a2 2 0 0 0-2-2h-4a2 2 0 0 0 0 4h4a2 2 0 0 0 2-2z"/>
    </svg>
  ),
  'Lista de la compra': (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  'Notas': (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
}

// Componente individual para mostrar cada tarjeta con su icono, valor y descripción
function TarjetaResumen({ titulo, valor, descripcion, cargando }) {

  // Obtengo el icono según el título de la tarjeta
  const icono = iconosTarjetas[titulo];

  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        {/* Título */}
        <span className="text-sm font-medium font-montserrat text-(--texto-terciario)">
          {titulo}
        </span>
        {/* Icono */}
        <span className="text-(--marca-principal)">
          {icono}
        </span>
      </div>

      {/* Si está cargando, muestro un spinner */}
      {cargando ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="animate-spin text-(--marca-principal)">
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
      ) : (
        /* Si no, muestro el valor y la descripción */
        <>
          {/* Valor principal */}
          <p className="text-2xl font-semibold font-montserrat text-(--texto-base) leading-tight">
            {valor}
          </p>
          {/* Descripción */}
          <p className="text-xs font-montserrat text-(--texto-terciario)">
            {descripcion}
          </p>
        </>
      )}
    </div>
  )
}

export function TarjetasResumen() {
  const { tarjetas, cargando } = useTarjetasResumen();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

      {/* Recorro la lista de tarjetas y muestro una tarjeta para cada una */}
      {tarjetas.map((tarjeta) => (
        <TarjetaResumen key={tarjeta.titulo} titulo={tarjeta.titulo} valor={tarjeta.valor} descripcion={tarjeta.descripcion} cargando={cargando} />
      ))}
    </div>
  )
}
