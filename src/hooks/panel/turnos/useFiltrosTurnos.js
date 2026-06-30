/* useFiltrosTurnos: Hook para gestionar el panel de turnos de limpieza.
Usa el hook useTurnos para obtener los turnos y crea las funciones de filtrado, búsqueda y resumen */
import { useState, useContext } from 'react'
import { UsuarioContext } from '../../../contexto/ContextoUsuario.jsx'
import { useMiembrosPiso } from '../../piso/useMiembrosPiso.js'
import { useTurnos } from '../../piso/useTurnos.js'

export function useFiltrosTurnos() {
  // Obtengo el objeto del usuario del contexto (necesito su nombre)
  const usuario = useContext(UsuarioContext);
  const nombreUsuario = usuario.nombre;

  // Obtengo la lista de compañeros del piso
  const { companeros } = useMiembrosPiso();
  // Obtengo los turnos del piso y todas las funciones para gestionarlos
  const { turnos, cargando, crearTurno, completarTurno, eliminarTurno } = useTurnos();

  // Estado para guardar lo que escribe el usuario en el buscador
  const [busqueda, setBusqueda] = useState('');
  // Estado para el filtro de estado del turno (Todos, Pendientes, Hechos)
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  // Estado para el filtro de persona asignada al turno
  const [filtroPersona, setFiltroPersona] = useState('Todas');
  // Estado para el filtro de categoría del turno
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  // Estado para el filtro de prioridad del turno
  const [filtroPrioridad, setFiltroPrioridad] = useState('Todas');

  // Compruebo si hay algún filtro activo para mostrar el botón de limpiar filtros
  let hayFiltrosActivos = false;
  if (busqueda !== '') {
    hayFiltrosActivos = true;
  }
  if (filtroEstado !== 'Todos') {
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
    setFiltroEstado('Todos');
    setFiltroPersona('Todas');
    setFiltroCategoria('Todas');
    setFiltroPrioridad('Todas');
  }

  // Lista fija de categorías disponibles para los turnos
  const categorias = ['Todas', 'Baño', 'Cocina', 'Salón', 'Dormitorio', 'Entrada', 'Terraza', 'Zonas comunes', 'Otros'];

  // Lista fija de prioridades disponibles para los turnos
  const prioridades = ['Todas', 'Alta', 'Media', 'Baja'];

  // Creo la lista de personas para el filtro, empezando siempre por "Todas" y "Todos"
  const personas = ['Todas', 'Todos'];
  for (let i = 0; i < companeros.length; i++) {
    personas.push(companeros[i].nombre);
  }

  /* ----- Función para filtrar los turnos según los criterios seleccionados por el usuario ----- */
  function filtrarTurnos() {
    const turnosFiltradosTemporales = [];
    /* Recorro todos los turnos y aplico cada filtro.
    Si el turno pasa todos los filtros, lo añado a la lista de turnos filtrados */
    for (let i = 0; i < turnos.length; i++) {
      const turno = turnos[i];
      let pasaElFiltro = true;

      // Filtro por búsqueda en el título del turno
      if (busqueda !== '') {
        const tituloEnMinusculas = turno.titulo.toLowerCase();
        const busquedaEnMinusculas = busqueda.toLowerCase();
        if (!tituloEnMinusculas.includes(busquedaEnMinusculas)) {
          pasaElFiltro = false;
        }
      }

      // Filtro por estado del turno (pendiente o completado)
      if (filtroEstado === 'Pendientes' && turno.completado === true) {
        pasaElFiltro = false;
      }
      if (filtroEstado === 'Hechos' && turno.completado === false) {
        pasaElFiltro = false;
      }

      // Filtro por persona asignada al turno
      if (filtroPersona !== 'Todas' && filtroPersona !== 'Todos' && turno.asignadoA !== filtroPersona) {
        pasaElFiltro = false;
      }

      // Filtro por categoría del turno
      if (filtroCategoria !== 'Todas' && turno.categoria !== filtroCategoria) {
        pasaElFiltro = false;
      }

      // Filtro por prioridad del turno
      if (filtroPrioridad !== 'Todas' && turno.prioridad !== filtroPrioridad) {
        pasaElFiltro = false;
      }

      // Si el turno pasa todos los filtros, lo añado a la lista de turnos filtrados
      if (pasaElFiltro) {
        turnosFiltradosTemporales.push(turno);
      }
    }
    return turnosFiltradosTemporales;
  }

  /* ----- Función para ordenar los turnos según la prioridad definida: primero los turnos de hoy,
  luego los retrasados, luego los pendientes sin fecha y por último los completados ----- */
  function ordenarTurnos(listaTurnos) {
    const fechaDeHoy = new Date().toISOString().split('T')[0];
    const turnosDeHoy = [];
    const turnosRetrasados = [];
    const turnosPendientes = [];
    const turnosCompletados = [];

    // Recorro la lista de turnos y los clasifico en los grupos definidos según su fecha y estado
    for (let i = 0; i < listaTurnos.length; i++) {
      const turno = listaTurnos[i];
      if (turno.completado === false && turno.fechaLimite === fechaDeHoy) {
        turnosDeHoy.push(turno);
      } else if (turno.completado === false && turno.fechaLimite && turno.fechaLimite < fechaDeHoy) {
        turnosRetrasados.push(turno);
      } else if (turno.completado === false) {
        turnosPendientes.push(turno);
      } else {
        turnosCompletados.push(turno);
      }
    }

    // Uno los grupos de turnos en el orden definido para obtener la lista final que se mostrará al usuario
    const turnosOrdenados = [];
    for (let i = 0; i < turnosDeHoy.length; i++) {
      turnosOrdenados.push(turnosDeHoy[i]);
    }
    for (let i = 0; i < turnosRetrasados.length; i++) {
      turnosOrdenados.push(turnosRetrasados[i]);
    }
    for (let i = 0; i < turnosPendientes.length; i++) {
      turnosOrdenados.push(turnosPendientes[i]);
    }
    for (let i = 0; i < turnosCompletados.length; i++) {
      turnosOrdenados.push(turnosCompletados[i]);
    }

    return turnosOrdenados;
  }

  /* Primero filtro los turnos según los criterios seleccionados por el usuario y
  luego ordeno la lista de turnos filtrados */
  const turnosFiltrados = ordenarTurnos(filtrarTurnos());

  // Devuelvo todo lo que necesito en el panel de turnos de limpieza
  return { nombreUsuario, companeros, turnos, turnosFiltrados, cargando, crearTurno, completarTurno, eliminarTurno,
  busqueda, setBusqueda, filtroEstado, setFiltroEstado, filtroPersona, setFiltroPersona, filtroCategoria, setFiltroCategoria,
  categorias, filtroPrioridad, setFiltroPrioridad, prioridades, hayFiltrosActivos, limpiarTodosLosFiltros, personas };
}
