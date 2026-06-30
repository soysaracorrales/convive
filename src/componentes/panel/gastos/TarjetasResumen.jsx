/* TarjetasResumen.jsx: Muestra las tarjetas de resumen de gastos del piso.
Incluye total de gastos, la parte proporcional, lo que me deben y lo que debo */
import { useTarjetasResumen } from '../../../hooks/panel/gastos/useTarjetasResumen.js'

// Objeto que define el icono para cada tipo de tarjeta
const ICONOS_TARJETAS = {
  'Total de gastos este mes': (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M3 5v4c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
      <path d="M3 9v4c0 1.66 4.03 3 9 3s9-1.34 9-3V9"/>
      <path d="M3 13v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4"/>
    </svg>
  ),
  'Mi parte': (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  'Me deben': (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="19" x2="12" y2="5"/>
      <polyline points="5 12 12 5 19 12"/>
    </svg>
  ),
  'Debo': (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"/>
      <polyline points="19 12 12 19 5 12"/>
    </svg>
  ),
}

// Componente individual para mostrar cada tarjeta con su icono, valor y descripción
function TarjetaResumen({ titulo, valor, descripcion }) {
  // Obtengo el icono según el título de la tarjeta
  const icono = ICONOS_TARJETAS[titulo];

  {/* TarjetaResumen */}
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

      {/* Valor principal */}
      <p className="text-2xl font-semibold font-montserrat text-(--texto-base) leading-tight">
        {valor}
      </p>

      {/* Descripción */}
      <p className="text-xs font-montserrat text-(--texto-terciario)">
        {descripcion}
      </p>
    </div>
  )
}

export function TarjetasResumen({ gastos, usuarioNombre, companeros = [] }) {
  // Obtengo del hook useTarjetasResumen toda la información y funciones necesarias
  const { tarjetas } = useTarjetasResumen({ gastos, usuarioNombre, companeros });

  {/* Tarjetas resumen: Total de gastos, mi parte, lo que me deben y lo que debo */}
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 py-4 border-b border-(--borde-base)">

      {/* Recorro la lista de tarjetas y muestro una tarjeta para cada una */}
      {tarjetas.map(tarjeta => (
        <TarjetaResumen key={tarjeta.titulo} titulo={tarjeta.titulo} valor={tarjeta.valor} descripcion={tarjeta.descripcion} />
      ))}
    </div>
  )
}
