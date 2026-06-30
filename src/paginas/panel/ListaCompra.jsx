/* ListaCompra.jsx: Página para mostrar la lista de la compra del piso, con filtros por estado, categoría, persona y búsqueda.
Permite crear, marcar como comprado y eliminar productos de la lista de la compra */
import { useState, useEffect } from 'react'
import { BarraLateral } from '../../componentes/panel/BarraLateral.jsx'
import { BarraSuperior } from '../../componentes/panel/BarraSuperior.jsx'
import { FiltrosListaCompra } from '../../componentes/panel/listacompra/FiltrosListaCompra.jsx'
import { ModalNuevoProducto } from '../../componentes/panel/listacompra/ModalNuevoProducto.jsx'
import { TarjetaProducto } from '../../componentes/panel/listacompra/TarjetaProducto.jsx'
import { useFiltrosListaCompra } from '../../hooks/panel/listacompra/useFiltrosListaCompra.js'

export function ListaCompra() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Lista de la compra - Convive'
  }, []);

  // Estado para controlar si el menú lateral está abierto o cerrado (pantallas pequeñas)
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Estado para controlar si el modal de nuevo producto está abierto o cerrado
  const [modalAbierto, setModalAbierto] = useState(false);

  // Obtengo del hook useFiltrosListaCompra toda la información y funciones necesarias
  const { nombreUsuario, productosFiltrados, cargando, crearProducto, marcarComprado, eliminarProducto, busqueda, setBusqueda, filtroEstado,
    setFiltroEstado, filtroPersona, setFiltroPersona, filtroCategoria, setFiltroCategoria, categorias, filtroPrioridad, setFiltroPrioridad,
    prioridades, hayFiltrosActivos, limpiarTodosLosFiltros, personas } = useFiltrosListaCompra();

  // Función para cerrar el menú lateral (solo en pantallas pequeñas)
  function cerrarMenu() {
    setMenuAbierto(false);
  }

  // Función para alternar el estado del menú lateral en pantallas pequeñas (abrir o cerrar)
  function alternarMenu() {
    setMenuAbierto(valorActual => !valorActual);
  }

  // Función para abrir el modal de nuevo producto
  function abrirModal() {
    setModalAbierto(true);
  }

  // Función para cerrar el modal
  function cerrarModal() {
    setModalAbierto(false);
  }

  return (
    <div className="flex min-h-screen md:h-screen bg-(--fondo-secundario) p-3 gap-3">

      {/* Modal para crear un nuevo producto */}
      {modalAbierto && (
        <ModalNuevoProducto cerrarModal={cerrarModal} guardarProducto={crearProducto} nombreDelUsuario={nombreUsuario} />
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
              <p className="text-sm font-montserrat text-(--texto-terciario)">Cargando lista de la compra...</p>
            </div>
          ) : <>

          {/* Si se han cargado los datos, muestro el contenido de la página */}

          {/* Cabecera con título y descripción */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 py-4 border-b border-(--borde-base)">
            <div className="min-w-0 flex-1 mr-4">
              <h2 className="text-2xl font-semibold font-montserrat text-(--texto-base)">Lista de la compra</h2>
              <p className="text-sm font-montserrat mt-1 text-(--texto-terciario)">Apunta lo que falta en el piso y coordina las compras con tus compañeros.</p>
            </div>

            {/* Botón para crear un nuevo producto */}
            <button onClick={abrirModal}
              className="self-start flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-montserrat cursor-pointer bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors">
              {/* Icono de más */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Añadir producto
            </button>
          </div>

          {/* Filtros de búsqueda: buscador por texto, por estado, por persona que añadió el producto, por categoría, por prioridad y botón para limpiar filtros */}
          <FiltrosListaCompra busqueda={busqueda} setBusqueda={setBusqueda} filtroEstado={filtroEstado} setFiltroEstado={setFiltroEstado} personas={personas} filtroPersona={filtroPersona} 
          setFiltroPersona={setFiltroPersona} categorias={categorias} filtroCategoria={filtroCategoria} setFiltroCategoria={setFiltroCategoria} prioridades={prioridades} filtroPrioridad={filtroPrioridad}
          setFiltroPrioridad={setFiltroPrioridad} hayFiltrosActivos={hayFiltrosActivos} limpiarTodosLosFiltros={limpiarTodosLosFiltros} />

          {/* Muestro los productos filtrados, o un mensaje si no hay productos que mostrar */}
          <div className="flex-1 overflow-y-auto">

            {/* Si hay productos, los muestro */}
            {productosFiltrados.length > 0 ? (
              <div className="flex flex-col gap-3 p-4">
                {/* Recorro los productos filtrados y muestro una tarjeta por cada uno */}
                {productosFiltrados.map(producto => (
                  <TarjetaProducto key={producto.id} producto={producto} completar={marcarComprado} eliminar={eliminarProducto} />
                ))}
              </div>
            ) : (

              /* Si no hay productos que mostrar, muestro un mensaje de estado vacío */
              <div className="flex flex-col items-center justify-center py-20">
                {/* Icono de cesta vacía */}
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3 opacity-30 text-(--texto-terciario)">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>

                {/* Dos mensajes diferentes dependiendo de si hay filtros activos o no */}
                <p className="text-sm font-montserrat text-(--texto-terciario)">
                  {hayFiltrosActivos ? 'No hay productos con ese filtro' : 'No hay productos aún. ¡Añade el primero!'}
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
