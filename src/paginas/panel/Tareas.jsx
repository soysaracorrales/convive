/* Tareas.jsx: Página para mostrar las tareas del piso, con filtros por estado, categoría, persona y búsqueda.
Permite crear, marcar como hechas y eliminar tareas */
import { useState, useEffect } from 'react'
import { BarraLateral } from '../../componentes/panel/BarraLateral.jsx'
import { BarraSuperior } from '../../componentes/panel/BarraSuperior.jsx'
import { FiltrosTareas } from '../../componentes/panel/tareas/FiltrosTareas.jsx'
import { ModalNuevaTarea } from '../../componentes/panel/tareas/ModalNuevaTarea.jsx'
import { TarjetaTarea } from '../../componentes/panel/tareas/TarjetaTarea.jsx'
import { useFiltrosTareas } from '../../hooks/panel/tareas/useFiltrosTareas.js'

export function Tareas() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Tareas - Convive'
  }, []);

  // Estado para controlar si el menú lateral está abierto o cerrado (pantallas pequeñas)
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Estado para controlar si el modal de nueva tarea está abierto o cerrado
  const [modalAbierto, setModalAbierto] = useState(false);

  // Obtengo del hook useFiltrosTareas toda la información y funciones necesarias
  const { nombreUsuario, companeros, tareasFiltradas, cargando, crearTarea, completarTarea, eliminarTarea, busqueda, setBusqueda, filtroEstado,
    setFiltroEstado, filtroPersona, setFiltroPersona, filtroCategoria, setFiltroCategoria, categorias, filtroPrioridad, setFiltroPrioridad, prioridades,
    hayFiltrosActivos, limpiarTodosLosFiltros, personas } = useFiltrosTareas();

  // Función para cerrar el menú lateral (solo en pantallas pequeñas)
  function cerrarMenu() {
    setMenuAbierto(false);
  }

  // Función para alternar el estado del menú lateral en pantallas pequeñas (abrir o cerrar)
  function alternarMenu() {
    setMenuAbierto(valorActual => !valorActual);
  }

  // Función para abrir el modal de nueva tarea
  function abrirModal() {
    setModalAbierto(true);
  }

  // Función para cerrar el modal
  function cerrarModal() {
    setModalAbierto(false);
  }

  return (
    <div className="flex min-h-screen md:h-screen bg-(--fondo-secundario) p-3 gap-3">

      {/* Modal para crear una nueva tarea, solo visible si está abierto */}
      {modalAbierto && (
        <ModalNuevaTarea cerrarModal={cerrarModal} guardarTarea={crearTarea} listaMiembros={companeros} nombreDelUsuario={nombreUsuario} />
      )}

      {/* Barra lateral de navegación */}
      <BarraLateral estaAbierto={menuAbierto} cerrarMenu={cerrarMenu} />

      <div className="flex flex-col flex-1 min-w-0">

        {/* Barra superior con botón para abrir y cerrar el menú en pantallas pequeñas */}
        <BarraSuperior alternarMenu={alternarMenu} />

        <main className="flex flex-col flex-1 min-w-0 md:overflow-hidden">

          {/* Si los datos se están cargando, muestro un spinner */}
          {cargando ? (
            <div className="flex flex-col items-center justify-center h-full">
              {/* Icono de spinner */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mb-3 animate-spin text-(--marca-principal)">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              <p className="text-sm font-montserrat text-(--texto-terciario)">Cargando tareas...</p>
            </div>
          ) : <>

          {/* Si se han cargado los datos, muestro el contenido de la página */}

          {/* Cabecera con título y descripción */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 py-4 border-b border-(--borde-base)">
            <div className="min-w-0 flex-1 mr-4">
              <h2 className="text-2xl font-semibold font-montserrat text-(--texto-base)">Tareas</h2>
              <p className="text-sm font-montserrat mt-1 text-(--texto-terciario)">Organiza y reparte las tareas del piso entre tus compañeros.</p>
            </div>

            {/* Botón para crear una nueva tarea */}
            <button onClick={abrirModal}
              className="self-start flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-montserrat cursor-pointer bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors">
              {/* Icono de más */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Añadir tarea
            </button>
          </div>

          {/* Filtros de búsqueda: buscador por texto, por estado, por persona asignada, por categoría, por prioridad y botón para limpiar filtros */}
          <FiltrosTareas busqueda={busqueda} setBusqueda={setBusqueda} filtroEstado={filtroEstado} setFiltroEstado={setFiltroEstado} personas={personas} filtroPersona={filtroPersona} 
          setFiltroPersona={setFiltroPersona} categorias={categorias} filtroCategoria={filtroCategoria} setFiltroCategoria={setFiltroCategoria} prioridades={prioridades} 
          filtroPrioridad={filtroPrioridad} setFiltroPrioridad={setFiltroPrioridad} hayFiltrosActivos={hayFiltrosActivos} limpiarTodosLosFiltros={limpiarTodosLosFiltros} />

          {/* Muestro las tareas filtradas, o un mensaje si no hay tareas que mostrar */}
          <div className="flex-1 overflow-y-auto">

            {/* Si hay tareas, las muestro */}
            {tareasFiltradas.length > 0 ? (
              <div className="flex flex-col gap-3 p-4">
                {/* Recorro las tareas filtradas y muestro una tarjeta por cada una */}
                {tareasFiltradas.map(tarjeta => (
                  <TarjetaTarea key={tarjeta.id} tarea={tarjeta} completar={completarTarea} eliminar={eliminarTarea} />
                ))}
              </div>
            ) : (

              /* Si no hay tareas que mostrar, muestro un mensaje de estado vacío */
              <div className="flex flex-col items-center justify-center py-20">
                {/* Icono de lista vacía */}
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3 opacity-30 text-(--texto-terciario)">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>

                {/* Dos mensajes diferentes dependiendo de si hay filtros activos o no */}
                <p className="text-sm font-montserrat text-(--texto-terciario)">
                  {hayFiltrosActivos ? 'No hay tareas con ese filtro' : 'No hay tareas aún. ¡Añade la primera!'}
                </p>
              </div>
            )}
          </div>

          </>}

        </main>
      </div>
    </div>
  )
}
