/* ModalNuevaTarea.jsx: Modal para crear una nueva tarea con título, descripción, asignación, categoría, prioridad y fecha límite */
import { useNuevaTarea } from '../../../hooks/panel/tareas/useNuevaTarea.js'

// Opciones de categorías para una tarea
const CATEGORIAS_TAREA = ['Limpieza', 'Cocina', 'Mantenimiento', 'Recados', 'Facturas', 'Organización', 'Otros'];

// Opciones de prioridades para una tarea
const PRIORIDADES_TAREA = ['Alta', 'Media', 'Baja'];

export function ModalNuevaTarea({ cerrarModal, guardarTarea, listaMiembros = [], nombreDelUsuario = '' }) {
  // Obtengo del hook useNuevaTarea toda la información y funciones necesarias
  const { datosTarea, setDatosTarea } = useNuevaTarea();

  // Función para actualizar el título cuando el usuario escribe
  function actualizarTitulo(evento) {
    setDatosTarea({ ...datosTarea, titulo: evento.target.value });
  }

  // Función para actualizar la descripción cuando el usuario escribe
  function actualizarDescripcion(evento) {
    setDatosTarea({ ...datosTarea, descripcion: evento.target.value });
  }

  // Función para actualizar el campo de asignadoA cuando el usuario selecciona un miembro
  function actualizarAsignadoA(evento) {
    setDatosTarea({ ...datosTarea, asignadoA: evento.target.value });
  }

  // Función para actualizar la categoría cuando el usuario selecciona una categoría
  function actualizarCategoria(evento) {
    setDatosTarea({ ...datosTarea, categoria: evento.target.value });
  }

  // Función para actualizar el campo de prioridad cuando el usuario selecciona una prioridad
  function actualizarPrioridad(evento) {
    setDatosTarea({ ...datosTarea, prioridad: evento.target.value });
  }

  // Función para actualizar el campo de fecha cuando el usuario selecciona una fecha
  function actualizarFechaLimite(evento) {
    setDatosTarea({ ...datosTarea, fechaLimite: evento.target.value });
  }

  // Función para evitar que al hacer click dentro del modal se cierre
  function detenerPropagacion(evento) {
    evento.stopPropagation();
  }

  // Función para manejar el envío del formulario
  function enviarFormulario(evento) {
    evento.preventDefault();
    // Si no hay título, no hago nada
    if (!datosTarea.titulo.trim()) {
      return;
    }
    // Si todo es correcto, creo un objeto con toda la información de la nueva tarea
    guardarTarea({ ...datosTarea, creadoPor: nombreDelUsuario });
    cerrarModal();
  }

  {/* Modal de nueva tarea */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={cerrarModal}>

      {/* Contenedor principal del modal */}
      <div className="w-full max-w-md rounded-2xl flex flex-col bg-(--fondo-principal) shadow-xl max-h-[90vh] overflow-y-auto" onClick={detenerPropagacion}>

        {/* Cabecera con título y botón de cerrar */}
        <div className="flex items-center justify-between px-6 pt-6 pb-5">
          <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">
            Nueva tarea
          </h3>

          {/* Botón para cerrar el modal */}
          <button onClick={cerrarModal} className="cursor-pointer text-(--texto-terciario)">
            {/* Icono de cerrar */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Separador */}
        <div className="border-t border-(--borde-base)" />

        {/* Formulario para crear la nueva tarea */}
        <form onSubmit={enviarFormulario} className="px-6 py-5 flex flex-col gap-4">

          {/* Título de la tarea */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium font-montserrat text-(--texto-base)">Título</label>
            <input type="text" value={datosTarea.titulo} onChange={actualizarTitulo} placeholder="Ej: Limpiar la cocina" required
              className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5"/>
          </div>

          {/* Descripción de la tarea */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium font-montserrat text-(--texto-base)">Descripción <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
            <textarea value={datosTarea.descripcion} onChange={actualizarDescripcion} placeholder="Añade detalles..." rows={3}
              className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 resize-none"/>
          </div>

          {/* Asignar a y categoría */}
          <div className="grid grid-cols-2 gap-3">

            {/* Selector de miembro al que se asigna la tarea */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Asignar a <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
              <div className="relative">
                <select value={datosTarea.asignadoA} onChange={actualizarAsignadoA}
                  className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 pr-8 appearance-none cursor-pointer">
                  <option value="">Seleccionar</option>
                  <option value="Todos">Todos</option>
                  {/* Recorro el array de miembros y creo una opción para cada uno */}
                  {listaMiembros.map(miembro => <option key={miembro.id} value={miembro.nombre}>{miembro.nombre}</option>)}
                </select>

                {/* Flecha del select */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--texto-terciario)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Selector de la categoría de la tarea */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Categoría <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
              <div className="relative">
                <select value={datosTarea.categoria} onChange={actualizarCategoria}
                  className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 pr-8 appearance-none cursor-pointer">
                  <option value="">Seleccionar</option>
                  {/* Recorro el array de categorías y creo una opción para cada una */}
                  {CATEGORIAS_TAREA.map(categoria => <option key={categoria} value={categoria}>{categoria}</option>)}
                </select>

                {/* Flecha del select */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--texto-terciario)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Prioridad y fecha límite */}
          <div className="grid grid-cols-2 gap-3">

            {/* Selector de la prioridad de la tarea */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Prioridad</label>
              <div className="relative">
                <select value={datosTarea.prioridad} onChange={actualizarPrioridad}
                  className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 pr-8 appearance-none cursor-pointer">
                  {/* Recorro el array de prioridades y creo una opción para cada una */}
                  {PRIORIDADES_TAREA.map(prioridad => <option key={prioridad} value={prioridad}>{prioridad}</option>)}
                </select>

                {/* Flecha del select */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--texto-terciario)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Selector de la fecha límite */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Fecha límite <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
              <div className="relative flex items-center overflow-hidden rounded-xl border border-(--borde-base) focus-within:border-(--marca-principal)">
                {/* Icono de calendario */}
                <span className="absolute left-3 pointer-events-none text-(--texto-terciario)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8"  y1="2" x2="8"  y2="6" />
                    <line x1="3"  y1="10" x2="21" y2="10" />
                  </svg>
                </span>

                {/* Si no hay fecha se muestra en un color, si no, en otro */}
                <input type="date" value={datosTarea.fechaLimite} onChange={actualizarFechaLimite}
                  className="flex-1 w-full bg-(--fondo-principal) font-montserrat text-sm pl-9 pr-3.5 py-2.5 outline-none border-none cursor-pointer"
                  style={{ color: datosTarea.fechaLimite ? 'var(--texto-base)' : 'var(--texto-terciario)' }}
                />
              </div>
            </div>
          </div>

          {/* Botones para cancelar o añadir la tarea */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button type="button" onClick={cerrarModal} className="px-5 py-2.5 text-sm font-medium font-montserrat rounded-xl cursor-pointer text-(--texto-base)">
              Cancelar
            </button>

            <button type="submit" className="px-5 py-2.5 text-sm font-semibold font-montserrat rounded-xl cursor-pointer bg-(--marca-principal) text-white">
              Crear tarea
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
