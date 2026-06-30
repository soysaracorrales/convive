/* TablaPisosAdmin.jsx: Tabla que muestra los pisos registrados, con su código, creador, número de miembros y fecha de creación */
import { fechaLimiteTarjeta } from '../../../utilidades/fechaLimiteTarjeta.js'

export function TablaPisosAdmin({ pisos }) {
  return (
    <section>
      <h2 className="text-lg font-semibold font-montserrat text-(--texto-base) mb-4">Pisos registrados</h2>
      <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl overflow-hidden">

        {/* Si no hay pisos registrados, mostrar un mensaje indicando que no hay pisos aún registrados */}
        {pisos.length === 0 ? (
          <p className="text-sm font-montserrat text-(--texto-terciario) p-6">Sin pisos aún registrados.</p>
        ) : (
          /* Si hay pisos registrados, mostrar una tabla con su información */
          <div className="divide-y divide-(--borde-base)">
            {/* Si hay pisos registrados, recorro el array de pisos y muestro una fila por cada piso, con su código, creador, número de miembros y fecha de creación */}
            {pisos.map(piso => (
              <div key={piso.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-6 py-4 gap-3">
                <div className="flex items-center gap-4">
                  <div className="w-7 h-7 rounded-xl bg-(--fondo-secundario) border border-(--borde-base) flex items-center justify-center shrink-0">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-(--marca-principal)">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                  </div>
                  {/* Mostrar el código del piso y el creador del piso */ }
                  <div>
                    <p className="text-sm font-semibold font-mono tracking-widest text-(--texto-base)">{piso.codigo}</p>
                    <p className="text-xs font-montserrat text-(--texto-terciario)">Creado por <span className="text-(--texto-secundario) font-medium">{piso.creador}</span></p>
                  </div>
                </div>
                { /* Mostrar el número de miembros del piso y la fecha de creación del piso */ }
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full font-montserrat bg-(--fondo-secundario) border border-(--borde-base) text-(--texto-terciario)">
                    {piso.miembrosTotales} miembro{piso.miembrosTotales !== 1 ? 's' : ''}
                  </span>
                  {piso.fechaCreacion && <p className="text-xs font-montserrat text-(--texto-terciario)">{fechaLimiteTarjeta(piso.fechaCreacion)}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
        
      </div>
    </section>
  )
}
