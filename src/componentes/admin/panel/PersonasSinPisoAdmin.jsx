/* PersonasSinPisoAdmin.jsx: Tabla que muestra las personas registradas que aún no tienen piso asignado */
import { fechaLimiteTarjeta } from '../../../utilidades/fechaLimiteTarjeta.js'

export function PersonasSinPisoAdmin({ personasSinPiso }) {
  return (
    <section>
      <h2 className="text-lg font-semibold font-montserrat text-(--texto-base) mb-4">Personas registradas sin piso</h2>
      <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl overflow-hidden">

        {/* Si todas las personas tienen piso asignado, mostrar un mensaje de confirmación con icono de check */}
        {personasSinPiso.length === 0 ? (
          <p className="text-sm font-montserrat text-(--texto-terciario) p-6">Todas las personas tienen un piso asignado.</p>
        ) : (
          /* Si hay personas sin piso, mostrar una tabla con su información */ 
          <div className="divide-y divide-(--borde-base)">
            {/* Recorro el array y muestro una fila por cada persona, con su avatar, nombre y fecha de registro */}
            {personasSinPiso.map(persona => (
              <div key={persona.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-6 py-4 gap-3">
                <div className="flex items-center gap-4">
                  {/* Avatar con la primera letra del nombre de la persona */}
                  <div className="w-7 h-7 rounded-full bg-(--marca-principal) flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-(--texto-inverso) font-montserrat">{persona.nombre.charAt(0).toUpperCase()}</span>
                  </div>
                  {/* Mostrar el nombre de la persona */ }
                  <p className="text-sm font-semibold font-montserrat text-(--texto-base)">{persona.nombre}</p>
                </div>
                {/* Mostrar la fecha de registro de la persona */}
                {persona.fechaRegistro && <p className="text-xs font-montserrat text-(--texto-terciario)">{fechaLimiteTarjeta(persona.fechaRegistro)}</p>}
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}
