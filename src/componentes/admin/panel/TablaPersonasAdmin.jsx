/* TablaPersonasAdmin.jsx: Tabla que muestra las personas registradas, con su nombre, piso asignado, rol y fecha de registro */
import { fechaLimiteTarjeta } from '../../../utilidades/fechaLimiteTarjeta.js'

export function TablaPersonasAdmin({ personas }) {
  return (
    <section>
      <h2 className="text-lg font-semibold font-montserrat text-(--texto-base) mb-4">Personas registradas</h2>
      <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl overflow-hidden">

        {/* Si no hay personas registradas, mostrar un mensaje indicando que no hay usuarios aún registrados */}
        {personas.length === 0 ? (
          <p className="text-sm font-montserrat text-(--texto-terciario) p-6">Sin usuarios aún registrados.</p>
        ) : (
          /* Si hay personas registradas, mostrar una tabla con su información */
          <div className="divide-y divide-(--borde-base)">
            {/* Si hay personas registradas, recorro el array y muestro una fila por cada persona, con su avatar, nombre, piso, rol y fecha de registro */}
            {personas.map(persona => (
              <div key={persona.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-6 py-4 gap-3">
                <div className="flex items-center gap-4">
                  {/* Avatar con la primera letra del nombre de la persona */ }
                  <div className="w-7 h-7 rounded-full bg-(--marca-principal) flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-(--texto-inverso) font-montserrat">{persona.nombre.charAt(0).toUpperCase()}</span>
                  </div>
                  {/* Mostrar el nombre de la persona y el código del piso asignado */ }
                  <div>
                    <p className="text-sm font-semibold font-montserrat text-(--texto-base)">{persona.nombre}</p>
                    <p className="text-xs font-montserrat text-(--texto-terciario)">
                      {/* Si la persona no tiene piso asignado, mostrar 'Aún no tiene piso asignado', si tiene piso asignado, mostrar el código del piso */ }
                      {persona.pisoCodigo === 'Sin piso' ? 'Aún no tiene piso asignado' : <span className="font-mono tracking-widest">Piso {persona.pisoCodigo}</span>}
                    </p>
                  </div>
                </div>
                {/* Mostrar el rol de la persona y la fecha de registro */}
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full font-montserrat ${persona.rol === 'admin' ? 'bg-(--marca-principal) text-(--texto-inverso)' : 'bg-(--fondo-secundario) border border-(--borde-base) text-(--texto-terciario)'}`}>
                    {/* Si la persona no tiene rol asignado, mostrar 'Sin rol asignado', si tiene rol asignado, mostrar el rol. Si es admin, mostrar el rol con otro estilo */ }
                    {persona.rol ?? 'Sin rol asignado'}
                  </span>
                  {persona.fechaRegistro && <p className="text-xs font-montserrat text-(--texto-terciario)">{fechaLimiteTarjeta(persona.fechaRegistro)}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
        
      </div>
    </section>
  )
}
