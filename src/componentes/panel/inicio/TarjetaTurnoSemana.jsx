/* TarjetaTurnoSemana.jsx: Muestra los turnos de limpieza asignados al usuario que están pendientes */
import { useContext, useMemo } from 'react'
import { UsuarioContext } from '../../../contexto/ContextoUsuario.jsx'
import { useTurnos } from '../../../hooks/piso/useTurnos.js'

// Objeto para asignar colores según la prioridad del turno
const PRIORIDAD_CLASES = {
  Alta: 'bg-red-100 text-red-700',
  Media: 'bg-orange-100 text-orange-700',
  Baja: 'bg-green-100 text-green-700',
}

export function TarjetaTurnoSemana() {
  // Obtengo el nombre del usuario actual del contexto
  const { nombre } = useContext(UsuarioContext);

  // Obtengo del hook useTurnos la lista de turnos y el estado de carga
  const { turnos, cargando } = useTurnos();

  /* Filtro los turnos para quedarme solo con los que están asignados al usuario actual 
  y que no están completados. Uso useMemo para memorizar el resultado y evitar cálculos innecesarios */
  const misTurnos = useMemo(() => {
    if (!nombre || !turnos.length) {
      return [];
    }
    const turnosFiltrados = turnos.filter(turno => turno.asignadoA === nombre && !turno.completado);
    return turnosFiltrados;
  }, [turnos, nombre]);

  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-5 flex flex-col gap-4">

      {/* Título */}
      <div className="flex items-center gap-2">
        {/* Icono de turno */}
        <span className="text-(--marca-principal)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="23 4 23 10 17 10"/>
            <polyline points="1 20 1 14 7 14"/>
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
          </svg>
        </span>
        <h2 className="text-sm font-semibold font-montserrat text-(--texto-base)">Tu turno de limpieza</h2>
      </div>

      {/* Spinner mientras se cargan los datos */}
      {cargando ? (
        <div className="flex justify-center py-2">
          <svg className="animate-spin text-(--marca-principal)" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {/* Si no hay turnos, muestro un mensaje */}
          {misTurnos.length === 0 ? (
            <p className="text-sm font-montserrat text-(--texto-terciario)">No tienes ningún turno pendiente asignado.</p>
          ) : (
            /* Si hay turnos, los recorro y muestro cada uno con su título y prioridad */
            misTurnos.map(turno => (
              <div key={turno.id} className="flex items-center justify-between gap-3 border-b border-(--borde-base) last:border-0 last:pb-0">
                <div>
                  {/* Título del turno */}
                  <p className="text-sm font-montserrat text-(--texto-base) truncate">
                    {turno.titulo}
                  </p>
                  {turno.categoria && (
                    <p className="text-xs font-montserrat text-(--texto-terciario)">{turno.categoria}</p>
                  )}
                </div>
                {/* Prioridad */}
                <span className={`shrink-0 text-xs font-medium font-montserrat px-2 py-0.5 rounded-full ${PRIORIDAD_CLASES[turno.prioridad] ?? 'bg-stone-100 text-stone-600'}`}>
                  {turno.prioridad}
                </span>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  )
}
