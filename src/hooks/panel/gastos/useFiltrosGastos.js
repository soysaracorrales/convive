/* useFiltrosGastos: Hook para gestionar el panel de gastos.
Usa el hook useGastos para obtener los gastos y crea las funciones para filtrar y ordenar los gastos */
import { useState, useContext } from 'react'
import { UsuarioContext } from '../../../contexto/ContextoUsuario'
import { useMiembrosPiso } from '../../piso/useMiembrosPiso'
import { useGastos } from '../../piso/useGastos'

export function useFiltrosGastos() {
  // Obtengo el objeto del usuario del contexto (necesito su id y nombre)
  const usuario = useContext(UsuarioContext);

  // Obtengo la lista de compañeros del piso
  const { companeros } = useMiembrosPiso();
  // Obtengo los gastos del piso y todas las funciones para gestionarlos
  const { gastos, cargando, crearGasto, marcarPagado, marcarPagadoPorPersona, eliminarGasto } = useGastos();

  // Estado para guardar lo que escribe el usuario en el buscador
  const [busqueda, setBusqueda] = useState('');
  // Estado para el filtro de estado del gasto (Todos, Pendientes, Pagados)
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  // Estado para el filtro de persona que pagó el gasto
  const [filtroPersona, setFiltroPersona] = useState('Todas');
  // Estado para el filtro de categoría del gasto
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');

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

  /* ----- Función para limpiar todos los filtros ----- */
  function limpiarTodosLosFiltros() {
    setBusqueda('');
    setFiltroEstado('Todos');
    setFiltroPersona('Todas');
    setFiltroCategoria('Todas');
  }

  // Lista fija de categorías disponibles para los gastos
  const categorias = ['Todas', 'Alquiler', 'Electricidad', 'Agua', 'Internet', 'Limpieza', 'Alimentación', 'Ocio', 'Transporte', 'Otros'];

  // Creo la lista de personas para el filtro, empezando siempre por "Todas"
  const personas = ['Todas'];
  for (let i = 0; i < companeros.length; i++) {
    personas.push(companeros[i].nombre);
  }

  /* ----- Función para filtrar los gastos según los criterios seleccionados por el usuario ----- */
  function filtrarGastos() {
    const gastosFiltradosTemporales = [];
    /* Recorro todos los gastos y aplico cada filtro. 
    Si el gasto pasa todos los filtros, lo añado a la lista de gastos filtrados */
    for (let i = 0; i < gastos.length; i++) {
      const gasto = gastos[i];
      let pasaElFiltro = true;

      // Filtro por búsqueda en el concepto del gasto
      if (busqueda !== '') {
        const conceptoEnMinusculas = gasto.concepto.toLowerCase();
        const busquedaEnMinusculas = busqueda.toLowerCase();
        if (!conceptoEnMinusculas.includes(busquedaEnMinusculas)) {
          pasaElFiltro = false;
        }
      }

      // Filtro por estado del gasto (pendiente o pagado)
      if (filtroEstado === 'Pendientes' && gasto.pagado === true) {
        pasaElFiltro = false;
      }
      if (filtroEstado === 'Pagados' && gasto.pagado === false) {
        pasaElFiltro = false;
      }

      // Filtro por persona que pagó el gasto
      if (filtroPersona !== 'Todas' && gasto.pagadoPor !== filtroPersona) {
        pasaElFiltro = false;
      }

      // Filtro por categoría del gasto
      if (filtroCategoria !== 'Todas' && gasto.categoria !== filtroCategoria) {
        pasaElFiltro = false;
      }

      // Si el gasto pasa todos los filtros, lo añado a la lista de gastos filtrados
      if (pasaElFiltro) {
        gastosFiltradosTemporales.push(gasto);
      }
    }
    return gastosFiltradosTemporales;
  }

  /* ----- Función para ordenar los gastos según la prioridad definida: primero los gastos de hoy, 
  luego los retrasados, luego los pendientes sin fecha y por último los pagados ----- */
  function ordenarGastos(listaGastos) {
    const fechaDeHoy = new Date().toISOString().split('T')[0];
    const gastosDeHoy = [];
    const gastosRetrasados = [];
    const gastosPendientes = [];
    const gastosPagados = [];

    // Recorro la lista de gastos y los clasifico en los grupos definidos según su fecha y estado
    for (let i = 0; i < listaGastos.length; i++) {
      const gasto = listaGastos[i];
      if (gasto.pagado === false && gasto.fecha === fechaDeHoy) {
        gastosDeHoy.push(gasto);
      } else if (gasto.pagado === false && gasto.fecha && gasto.fecha < fechaDeHoy) {
        gastosRetrasados.push(gasto);
      } else if (gasto.pagado === false) {
        gastosPendientes.push(gasto);
      } else {
        gastosPagados.push(gasto);
      }
    }

    // Uno los grupos de gastos en el orden definido para obtener la lista final de gastos ordenados que se mostrará al usuario
    const gastosOrdenados = [];
    for (let i = 0; i < gastosDeHoy.length; i++) {
      gastosOrdenados.push(gastosDeHoy[i]);
    }
    for (let i = 0; i < gastosRetrasados.length; i++) {
      gastosOrdenados.push(gastosRetrasados[i]);
    }
    for (let i = 0; i < gastosPendientes.length; i++) {
      gastosOrdenados.push(gastosPendientes[i]);
    }
    for (let i = 0; i < gastosPagados.length; i++) {
      gastosOrdenados.push(gastosPagados[i]);
    }

    return gastosOrdenados;
  }

  /* Primero filtro los gastos según los criterios seleccionados por el usuario y 
  luego ordeno la lista de gastos filtrados */
  const gastosFiltrados = ordenarGastos(filtrarGastos());

  // Devuelvo todo lo que necesito en el panel de gastos
  return { usuario, companeros, gastos, gastosFiltrados, cargando, crearGasto, marcarPagado, marcarPagadoPorPersona, eliminarGasto,
  busqueda, setBusqueda, filtroEstado, setFiltroEstado, filtroPersona, setFiltroPersona, filtroCategoria, setFiltroCategoria,
  categorias, hayFiltrosActivos, limpiarTodosLosFiltros, personas };
}
