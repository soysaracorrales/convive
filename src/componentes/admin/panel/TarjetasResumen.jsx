/* TarjetasResumen.jsx: Resumen de datos del panel de administración, mostrando el total de pisos y personas y últimos registros de pisos y personas */
import { fechaLimiteTarjeta } from '../../../utilidades/fechaLimiteTarjeta.js'

export function TarjetasResumen({totalPersonas, totalPisos, ultimoPiso, ultimaPersona }) {
  return (
    <section>
      <h2 className="text-lg font-semibold font-montserrat text-(--texto-base) mb-4">Resumen</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Tarjeta de total de usuarios */ }
        <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-2">
          <span className="text-(--marca-principal)">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </span>
          <p className="text-4xl font-bold font-montserrat text-(--texto-base) mt-2">{totalPersonas}</p>
          <p className="text-sm font-semibold font-montserrat text-(--texto-base)">Personas registradas</p>
          <p className="text-xs font-montserrat text-(--texto-terciario)">
            {totalPersonas} persona{totalPersonas !== 1 ? 's' : ''} en total
          </p>
        </div>

        {/* Tarjeta de total de pisos */ }
        <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-2">
          <span className="text-(--marca-principal)">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </span>
          <p className="text-4xl font-bold font-montserrat text-(--texto-base) mt-2">{totalPisos}</p>
          <p className="text-sm font-semibold font-montserrat text-(--texto-base)">Pisos registrados</p>
          <p className="text-xs font-montserrat text-(--texto-terciario)">
            {totalPisos} piso{totalPisos !== 1 ? 's' : ''} en total
          </p>
        </div>

        {/* Tarjeta del último piso creado */ }
        <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-2">
          <span className="text-(--marca-principal)">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </span>
          <p className="text-4xl font-bold font-mono tracking-widest text-(--texto-base) mt-2">
            {/* Si hay un último piso creado, mostrar su código, si no, mostrar 'Sin datos' */ }
            {ultimoPiso?.codigo ?? 'Sin datos'}
          </p>
          <p className="text-sm font-semibold font-montserrat text-(--texto-base)">Último piso creado</p>
          <p className="text-xs font-montserrat text-(--texto-terciario)">
            {/* Si hay un último piso creado, mostrar su fecha de creación formateada, si no, mostrar 'Todavía no se ha creado ningún piso' */ }
            {ultimoPiso ? fechaLimiteTarjeta(ultimoPiso.fechaCreacion) : 'Todavía no se ha creado ningún piso'}
          </p>
        </div>

        {/* Tarjeta de la última persona registrada */ }
        <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-2">
          <span className="text-(--marca-principal)">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </span>
          <p className="text-4xl font-bold font-montserrat text-(--texto-base) mt-2">
            {/* Si hay una última persona registrada, mostrar su nombre, si no, mostrar 'Sin datos' */ }
            {ultimaPersona?.nombre ?? 'Sin datos'}
          </p>
          <p className="text-sm font-semibold font-montserrat text-(--texto-base)">Última persona registrada</p>
          <p className="text-xs font-montserrat text-(--texto-terciario)">
            {/* Si hay una última persona registrada, mostrar su fecha de registro formateada, si no, mostrar 'Sin personas aún registradas' */ }
            {ultimaPersona ? fechaLimiteTarjeta(ultimaPersona.fechaRegistro) : 'Sin personas aún registradas'}
          </p>
        </div>

      </div>
    </section>
  )
}
