/* useFiltrosListaCompra: Hook para gestionar el panel de la lista de la compra.
Usa el hook useCompra para obtener los productos y crea las funciones de filtrado, búsqueda y resumen */
import { useState, useContext } from 'react'
import { UsuarioContext } from '../../../contexto/ContextoUsuario.jsx'
import { useMiembrosPiso } from '../../piso/useMiembrosPiso.js'
import { useCompra } from '../../piso/useCompra.js'

export function useFiltrosListaCompra() {
  // Obtengo el objeto del usuario del contexto (necesito su nombre)
  const usuario = useContext(UsuarioContext);
  const nombreUsuario = usuario.nombre;

  // Obtengo la lista de compañeros del piso
  const { companeros } = useMiembrosPiso();
  // Obtengo los productos del piso y todas las funciones para gestionarlos
  const { productos, cargando, crearProducto, marcarComprado, eliminarProducto } = useCompra();

  // Estado para guardar lo que escribe el usuario en el buscador
  const [busqueda, setBusqueda] = useState('');
  // Estado para el filtro de estado del producto (Todos, Por comprar, Comprados)
  const [filtroEstado, setFiltroEstado] = useState('Todos');
  // Estado para el filtro de persona que añadió el producto
  const [filtroPersona, setFiltroPersona] = useState('Todas');
  // Estado para el filtro de categoría del producto
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  // Estado para el filtro de prioridad del producto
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

  // Lista fija de categorías disponibles para los productos
  const categorias = ['Todas', 'Lácteos', 'Limpieza', 'Frutas', 'Verduras', 'Carnes', 'Panadería', 'Bebidas', 'Congelados', 'Higiene', 'Otros'];

  // Lista fija de prioridades disponibles para los productos
  const prioridades = ['Todas', 'Alta', 'Media', 'Baja'];

  // Creo la lista de personas para el filtro, empezando siempre por "Todas"
  const personas = ['Todas'];
  for (let i = 0; i < companeros.length; i++) {
    personas.push(companeros[i].nombre);
  }

  // ----- Función para filtrar los productos según los criterios seleccionados por el usuario -----
  function filtrarProductos() {
    const productosFiltradosTemporales = [];
    /* Recorro todos los productos y aplico cada filtro.
    Si el producto pasa todos los filtros, lo añado a la lista de productos filtrados */
    for (let i = 0; i < productos.length; i++) {
      const producto = productos[i];
      let pasaElFiltro = true;

      // Filtro por búsqueda en el nombre del producto
      if (busqueda !== '') {
        const nombreEnMinusculas = producto.nombre.toLowerCase();
        const busquedaEnMinusculas = busqueda.toLowerCase();
        if (!nombreEnMinusculas.includes(busquedaEnMinusculas)) {
          pasaElFiltro = false;
        }
      }

      // Filtro por estado del producto (por comprar o comprado)
      if (filtroEstado === 'Por comprar' && producto.comprado === true) {
        pasaElFiltro = false;
      }
      if (filtroEstado === 'Comprados' && producto.comprado === false) {
        pasaElFiltro = false;
      }

      // Filtro por persona que añadió el producto
      if (filtroPersona !== 'Todas' && producto.añadidoPor !== filtroPersona) {
        pasaElFiltro = false;
      }

      // Filtro por categoría del producto
      if (filtroCategoria !== 'Todas' && producto.categoria !== filtroCategoria) {
        pasaElFiltro = false;
      }

      // Filtro por prioridad del producto
      if (filtroPrioridad !== 'Todas' && producto.prioridad !== filtroPrioridad) {
        pasaElFiltro = false;
      }

      // Si el producto pasa todos los filtros, lo añado a la lista de productos filtrados
      if (pasaElFiltro) {
        productosFiltradosTemporales.push(producto);
      }
    }
    return productosFiltradosTemporales;
  }

  /* ----- Función para ordenar los productos según la prioridad definida: primero los productos de hoy,
  luego los retrasados, luego los pendientes sin fecha y por último los comprados ----- */
  function ordenarProductos(listaProductos) {
    const fechaDeHoy = new Date().toISOString().split('T')[0];
    const productosDeHoy = [];
    const productosRetrasados = [];
    const productosPendientes = [];
    const productosYaComprados = [];

    // Recorro la lista de productos y los clasifico en los grupos definidos según su fecha y estado
    for (let i = 0; i < listaProductos.length; i++) {
      const producto = listaProductos[i];
      if (producto.comprado === false && producto.fechaLimite === fechaDeHoy) {
        productosDeHoy.push(producto);
      } else if (producto.comprado === false && producto.fechaLimite && producto.fechaLimite < fechaDeHoy) {
        productosRetrasados.push(producto);
      } else if (producto.comprado === false) {
        productosPendientes.push(producto);
      } else {
        productosYaComprados.push(producto);
      }
    }

    // Uno los grupos de productos en el orden definido para obtener la lista final que se mostrará al usuario
    const productosOrdenados = [];
    for (let i = 0; i < productosDeHoy.length; i++) {
      productosOrdenados.push(productosDeHoy[i]);
    }
    for (let i = 0; i < productosRetrasados.length; i++) {
      productosOrdenados.push(productosRetrasados[i]);
    }
    for (let i = 0; i < productosPendientes.length; i++) {
      productosOrdenados.push(productosPendientes[i]);
    }
    for (let i = 0; i < productosYaComprados.length; i++) {
      productosOrdenados.push(productosYaComprados[i]);
    }

    return productosOrdenados;
  }

  /* Primero filtro los productos según los criterios seleccionados por el usuario y
  luego ordeno la lista de productos filtrados */
  const productosFiltrados = ordenarProductos(filtrarProductos());

  // Devuelvo todo lo que necesito en el panel de la lista de la compra
  return { nombreUsuario, companeros, productos, productosFiltrados, cargando, crearProducto, marcarComprado, eliminarProducto,
  busqueda, setBusqueda, filtroEstado, setFiltroEstado, filtroPersona, setFiltroPersona, filtroCategoria, setFiltroCategoria,
  categorias, filtroPrioridad, setFiltroPrioridad, prioridades, hayFiltrosActivos, limpiarTodosLosFiltros, personas };
}