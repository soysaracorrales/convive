/* useFiltrosTareas: Hook para gestionar el panel de tareas.
Usa el hook useTareas para obtener las tareas y crea las funciones de filtrado, búsqueda y resumen */
import { useState, useContext } from 'react'
import { UsuarioContext } from '../../../contexto/ContextoUsuario.jsx'
import { useMiembrosPiso } from '../../piso/useMiembrosPiso.js'
import { useTareas } from '../../piso/useTareas.js'

export function useFiltrosTareas() {
  // Obtengo el objeto del usuario del contexto (necesito su nombre)
  const usuario = useContext(UsuarioContext);
  const nombreUsuario = usuario.nombre;

  // Obtengo la lista de compañeros del piso
  const { companeros } = useMiembrosPiso();
  // Obtengo las tareas del piso y todas las funciones para gestionarlas
  const { tareas, cargando, crearTarea, completarTarea, eliminarTarea } = useTareas();

  // Estado para guardar lo que escribe el usuario en el buscador
  const [busqueda, setBusqueda] = useState('');
  // Estado para el filtro de estado de la tarea (Todas, Pendientes, Hechas)
  const [filtroEstado, setFiltroEstado] = useState('Todas');
  // Estado para el filtro de persona asignada a la tarea
  const [filtroPersona, setFiltroPersona] = useState('Todas');
  // Estado para el filtro de categoría de la tarea
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  // Estado para el filtro de prioridad de la tarea
  const [filtroPrioridad, setFiltroPrioridad] = useState('Todas');

  // Compruebo si hay algún filtro activo para mostrar el botón de limpiar filtros
  let hayFiltrosActivos = false;
  if (busqueda !== '') {
    hayFiltrosActivos = true;
  }
  if (filtroEstado !== 'Todas') {
    hayFiltrosActivos = true;
  }
  if (filtroPersona !== 'Todas') {
    hayFiltrosActivos = true;
  }
  if (filtroCategoria !== 'Todas') {
    hayFiltrosActivos = true;
  }
  if (filtroPrioridad !== 'Todas') {
    hayFiltrosActivos = true;
  }

  /* ----- Función para limpiar todos los filtros ----- */
  function limpiarTodosLosFiltros() {
    setBusqueda('');
    setFiltroEstado('Todas');
    setFiltroPersona('Todas');
    setFiltroCategoria('Todas');
    setFiltroPrioridad('Todas');
  }

  // Lista fija de categorías disponibles para las tareas
  const categorias = ['Todas', 'Limpieza', 'Cocina', 'Mantenimiento', 'Recados', 'Facturas', 'Organización', 'Otros'];

  // Lista fija de prioridades disponibles para las tareas
  const prioridades = ['Todas', 'Alta', 'Media', 'Baja'];

  // Creo la lista de personas para el filtro, empezando siempre por "Todas" y "Todos"
  const personas = ['Todas', 'Todos'];
  for (let i = 0; i < companeros.length; i++) {
    personas.push(companeros[i].nombre);
  }

  /* ----- Función para filtrar las tareas según los criterios seleccionados por el usuario ----- */
  function filtrarTareas() {
    const tareasFiltradosTemporales = [];
    /* Recorro todas las tareas y aplico cada filtro.
    Si la tarea pasa todos los filtros, la añado a la lista de tareas filtradas */
    for (let i = 0; i < tareas.length; i++) {
      const tarea = tareas[i];
      let pasaElFiltro = true;

      // Filtro por búsqueda en el título de la tarea
      if (busqueda !== '') {
        const tituloEnMinusculas = tarea.titulo.toLowerCase();
        const busquedaEnMinusculas = busqueda.toLowerCase();
        if (!tituloEnMinusculas.includes(busquedaEnMinusculas)) {
          pasaElFiltro = false;
        }
      }

      // Filtro por estado de la tarea (pendiente o completada)
      if (filtroEstado === 'Pendientes' && tarea.completada === true) {
        pasaElFiltro = false;
      }
      if (filtroEstado === 'Hechas' && tarea.completada === false) {
        pasaElFiltro = false;
      }

      // Filtro por persona asignada a la tarea
      if (filtroPersona !== 'Todas' && filtroPersona !== 'Todos' && tarea.asignadoA !== filtroPersona) {
        pasaElFiltro = false;
      }

      // Filtro por categoría de la tarea
      if (filtroCategoria !== 'Todas' && tarea.categoria !== filtroCategoria) {
        pasaElFiltro = false;
      }

      // Filtro por prioridad de la tarea
      if (filtroPrioridad !== 'Todas' && tarea.prioridad !== filtroPrioridad) {
        pasaElFiltro = false;
      }

      // Si la tarea pasa todos los filtros, la añado a la lista de tareas filtradas
      if (pasaElFiltro) {
        tareasFiltradosTemporales.push(tarea);
      }
    }
    return tareasFiltradosTemporales;
  }

  /* ----- Función para ordenar las tareas según la prioridad definida: primero las tareas de hoy,
  luego las retrasadas, luego las pendientes sin fecha y por último las completadas ----- */
  function ordenarTareas(listaTareas) {
    const fechaDeHoy = new Date().toISOString().split('T')[0];
    const tareasDeHoy = [];
    const tareasRetrasadas = [];
    const tareasPendientes = [];
    const tareasCompletadas = [];

    // Recorro la lista de tareas y las clasifico en los grupos definidos según su fecha y estado
    for (let i = 0; i < listaTareas.length; i++) {
      const tarea = listaTareas[i];
      if (tarea.completada === false && tarea.fechaLimite === fechaDeHoy) {
        tareasDeHoy.push(tarea);
      } else if (tarea.completada === false && tarea.fechaLimite && tarea.fechaLimite < fechaDeHoy) {
        tareasRetrasadas.push(tarea);
      } else if (tarea.completada === false) {
        tareasPendientes.push(tarea);
      } else {
        tareasCompletadas.push(tarea);
      }
    }

    // Uno los grupos de tareas en el orden definido para obtener la lista final que se mostrará al usuario
    const tareasOrdenadas = [];
    for (let i = 0; i < tareasDeHoy.length; i++) {
      tareasOrdenadas.push(tareasDeHoy[i]);
    }
    for (let i = 0; i < tareasRetrasadas.length; i++) {
      tareasOrdenadas.push(tareasRetrasadas[i]);
    }
    for (let i = 0; i < tareasPendientes.length; i++) {
      tareasOrdenadas.push(tareasPendientes[i]);
    }
    for (let i = 0; i < tareasCompletadas.length; i++) {
      tareasOrdenadas.push(tareasCompletadas[i]);
    }

    return tareasOrdenadas;
  }

  /* Primero filtro las tareas según los criterios seleccionados por el usuario y
  luego ordeno la lista de tareas filtradas */
  const tareasFiltradas = ordenarTareas(filtrarTareas());

  // Devuelvo todo lo que necesito en el panel de tareas
  return { nombreUsuario, companeros, tareas, tareasFiltradas, cargando, crearTarea, completarTarea, eliminarTarea,
  busqueda, setBusqueda, filtroEstado, setFiltroEstado, filtroPersona, setFiltroPersona, filtroCategoria, setFiltroCategoria,
  categorias, filtroPrioridad, setFiltroPrioridad, prioridades, hayFiltrosActivos, limpiarTodosLosFiltros, personas };
}