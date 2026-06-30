/* TarjetaTurno.jsx: Tarjeta individual que muestra la información de un turno de limpieza,
con opciones para marcarlo como completado o eliminar */
import { useState } from 'react'
import { fechaLimiteTarjeta } from '../../../utilidades/fechaLimiteTarjeta.js'
import { ModalEliminarTurno } from './ModalEliminarTurno.jsx'

// Objeto para asignar colores según la prioridad del turno
const PRIORIDAD_CLASES = {
  Alta: 'bg-red-100 text-red-700',
  Media: 'bg-orange-100 text-orange-700',
  Baja: 'bg-green-100 text-green-700',
}

// Objeto para asignar colores según la categoría del turno
const CATEGORIA_CLASES = {
  'Baño': 'bg-blue-100 text-blue-700',
  'Cocina': 'bg-orange-100 text-orange-700',
  'Salón': 'bg-purple-100 text-purple-700',
  'Dormitorio': 'bg-indigo-100 text-indigo-700',
  'Entrada': 'bg-cyan-100 text-cyan-700',
  'Terraza': 'bg-green-100 text-green-700',
  'Zonas comunes': 'bg-yellow-100 text-yellow-700',
  'Otros': 'bg-stone-100 text-stone-600',
}

// Tarjeta individual de turno
export function TarjetaTurno({ turno, completar, eliminar }) {
  // Estado para controlar si el modal de eliminación está abierto o cerrado
  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false);

  // Obtengo el color según la prioridad del turno
  const prioridadClase = PRIORIDAD_CLASES[turno.prioridad] || PRIORIDAD_CLASES.Media;

  // Obtengo el color según la categoría del turno
  const categoriaClase = CATEGORIA_CLASES[turno.categoria] || CATEGORIA_CLASES['Otros'];

  // Obtengo la fecha actual para comparar con la fecha límite del turno y mostrar si vence hoy o está retrasado
  const hoy = new Date().toISOString().split('T')[0];
  const turnoVenceHoy = !turno.completado && turno.fechaLimite === hoy;
  const turnoRetrasado = !turno.completado && turno.fechaLimite && turno.fechaLimite < hoy;

  // Función para marcar un turno como completado o pendiente
  function completarTurno() {
    completar(turno.id);
  }

  // Función para confirmar la eliminación del turno desde el modal
  function confirmarEliminar() {
    eliminar(turno.id);
    setModalEliminarAbierto(false);
  }

  // Función para abrir el modal de eliminación
  function abrirModalEliminar() {
    setModalEliminarAbierto(true);
  }

  // Función para cerrar el modal de eliminación sin eliminar
  function cancelarEliminar() {
    setModalEliminarAbierto(false);
  }

{/* Tarjeta individual de turno */}
  return (
    <>
      {/* Modal de confirmación para eliminar el turno */}
      {modalEliminarAbierto && (
        <ModalEliminarTurno turno={turno} eliminarTurno={confirmarEliminar} cancelar={cancelarEliminar} />
      )}

      {/* Si el turno está completado, usa un color de fondo, si no, otro color */}
      <div className={`rounded-2xl border border-(--borde-base) relative transition-colors ${turno.completado ? 'bg-(--fondo-principal)' : 'bg-(--fondo-terciario)'}`}>

        {/* Cabecera */}
        <div className="flex items-start gap-3 px-5 pt-4 pb-3">

          {/* Checkbox para marcar como completado */}
          <button onClick={completarTurno}
            className={`mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center cursor-pointer border-2 rounded-[5px] transition-colors
            ${turno.completado ? 'border-(--marca-principal) bg-(--marca-principal)' : 'border-(--borde-base) bg-transparent'}`}>

            {/* Si está completado, se muestra un check, si no, nada */}
            {turno.completado && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>

          {/* Título y descripción */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">

              {/* Si está completado, se muestra con un color, si no, con otro color */}
              <p className={`text-sm font-semibold font-montserrat leading-snug ${turno.completado ? 'line-through text-(--texto-terciario)' : 'text-(--texto-base)'}`}>
                {turno.titulo}
              </p>

              {/* Si el turno está completado, se muestra una etiqueta de "Hecho" */}
              {turno.completado && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                  Hecho
                </span>
              )}

              {/* Si el turno vence hoy, se muestra una etiqueta de "Para hoy" */}
              {turnoVenceHoy && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                  Para hoy
                </span>
              )}

              {/* Si el turno está retrasado, se muestra una etiqueta de "Retrasado" */}
              {turnoRetrasado && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-red-100 text-(--marca-principal)">
                  Retrasado
                </span>
              )}
            </div>

            {/* Descripción del turno */}
            {turno.descripcion && (
              <p className="text-xs font-montserrat mt-0.5 text-(--texto-terciario)">
                {turno.descripcion}
              </p>
            )}
          </div>

          {/* Botón de eliminar un turno */}
          <button onClick={abrirModalEliminar} className="cursor-pointer p-1 rounded text-(--marca-principal) shrink-0 hover:opacity-70">
            {/* Icono de papelera */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/>
              <path d="M14 11v6"/>
              <path d="M9 6V4h6v2"/>
            </svg>
          </button>
        </div>

        {/* Separador */}
        <div className="mx-5 border-t border-(--borde-base)" />

        {/* Pie de la tarjeta, con información sobre quién creó el turno, a quién está asignado, categoría, fecha límite y prioridad */}
        <div className="flex items-center gap-3 px-5 py-3 flex-wrap">

          {/* Creado por */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Creado por</span>
            <div className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center bg-(--marca-principal)">
              <span className="text-white font-bold font-montserrat text-[8px]">{turno.creadoPor?.charAt(0).toUpperCase()}</span>
            </div>
            {/* Si está completado, se muestra con un color, si no, con el color normal */}
            <span className={`text-xs font-montserrat font-semibold ${turno.completado ? 'text-(--texto-terciario)' : 'text-(--texto-base)'}`}>{turno.creadoPor ?? ''}</span>
          </div>

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Asignado a */}
          {turno.asignadoA === 'Todos' ? (
            /* Si el turno está asignado a "Todos", se muestra un icono de grupo */
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Asignado a</span>
              <span className="w-5 h-5 rounded-full flex items-center justify-center bg-(--fondo-secundario) shrink-0">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--texto-terciario)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </span>
              <span className="text-xs font-montserrat font-semibold text-(--texto-base)">Todos</span>
            </div>
          ) : turno.asignadoA ? (
            /* Si el turno está asignado a una persona, se muestra un icono con la inicial de esa persona */
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Asignado a</span>
              <div className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center bg-(--marca-principal)">
                <span className="text-white font-bold font-montserrat text-[9px]">{turno.asignadoA?.charAt(0).toUpperCase()}</span>
              </div>
              {/* Si está completado, se muestra con un color, si no, con el color normal */}
              <span className={`text-xs font-montserrat font-semibold ${turno.completado ? 'text-(--texto-terciario)' : 'text-(--texto-base)'}`}>{turno.asignadoA}</span>
            </div>
          ) : (
            /* Si el turno no está asignado a nadie, se muestra "Sin asignar" */
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Sin asignar</span>
          )}

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Categoría del turno */}
          {turno.categoria ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Categoría</span>
              {/* Según la categoría del turno, se muestra con un color u otro */}
              <span className={`text-xs font-semibold font-montserrat px-2 py-0.5 rounded-full ${categoriaClase}`}>
                {turno.categoria}
              </span>
            </div>
          ) : (
            /* Si no tiene categoría, se muestra "Sin categoría" */
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Sin categoría</span>
          )}

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Fecha límite */}
          {turno.fechaLimite ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Fecha límite</span>
              {/* Icono de fecha límite */}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              /* Si está retrasado, se muestra el icono en rojo, si no, con otro */
              className={turnoRetrasado ? 'text-(--marca-principal)' : 'text-(--texto-terciario)'}>
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>

              {/* Si está completado, se muestra con un color, si no, con otro. Si está retrasado, se muestra en rojo */}
              <span className={`text-xs font-montserrat font-semibold ${turno.completado ? 'text-(--texto-terciario)' : turnoRetrasado ? 'text-(--marca-principal)' : 'text-(--texto-base)'}`}>
                {fechaLimiteTarjeta(turno.fechaLimite)}
              </span>
            </div>
          ) : (
            /* Si no tiene fecha límite, se muestra "Sin fecha límite" */
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Sin fecha límite</span>
          )}

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Prioridad */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Prioridad</span>
            {/* Según la prioridad del turno, se muestra con un color u otro */}
            <span className={`text-xs font-semibold font-montserrat px-2 py-0.5 rounded-full ${prioridadClase}`}>
              {turno.prioridad}
            </span>
          </div>

        </div>
      </div>
    </>
  )
}
