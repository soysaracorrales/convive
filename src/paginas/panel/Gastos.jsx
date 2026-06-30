/* Gastos.jsx: Página para mostrar los gastos del piso, con filtros por estado, categoría, persona y búsqueda.
Permite crear, marcar como pagados y eliminar gastos */
import { useState, useEffect } from 'react'
import { BarraLateral } from '../../componentes/panel/BarraLateral.jsx'
import { BarraSuperior } from '../../componentes/panel/BarraSuperior.jsx'
import { FiltrosGastos } from '../../componentes/panel/gastos/FiltrosGastos.jsx'
import { ModalNuevoGasto } from '../../componentes/panel/gastos/ModalNuevoGasto.jsx'
import { TarjetaGasto } from '../../componentes/panel/gastos/TarjetaGasto.jsx'
import { TarjetasResumen } from '../../componentes/panel/gastos/TarjetasResumen.jsx'
import { useFiltrosGastos } from '../../hooks/panel/gastos/useFiltrosGastos.js'

export function Gastos() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Gastos - Convive'
  }, []);

  // Estado para controlar si el menú lateral está abierto o cerrado (pantallas pequeñas)
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Estado para controlar si el modal de nuevo gasto está abierto o cerrado
  const [modalAbierto, setModalAbierto] = useState(false);

  // Obtengo del hook useFiltrosGastos toda la información y funciones necesarias
  const { usuario, companeros, gastos, gastosFiltrados, cargando, crearGasto, marcarPagado, marcarPagadoPorPersona, eliminarGasto,
    busqueda, setBusqueda, filtroEstado, setFiltroEstado, filtroPersona, setFiltroPersona,
    filtroCategoria, setFiltroCategoria, categorias, hayFiltrosActivos, limpiarTodosLosFiltros, personas } = useFiltrosGastos();

  // Función para cerrar el menú lateral (solo en pantallas pequeñas)
  function cerrarMenu() {
    setMenuAbierto(false);
  }

  // Función para alternar el estado del menú lateral en pantallas pequeñas (abrir o cerrar)
  function alternarMenu() {
    setMenuAbierto(valorActual => !valorActual);
  }

  // Función para abrir el modal de nuevo gasto
  function abrirModal() {
    setModalAbierto(true);
  }

  // Función para cerrar el modal
  function cerrarModal() {
    setModalAbierto(false);
  }

  return (
    <div className="flex min-h-screen md:h-screen bg-(--fondo-secundario) p-3 gap-3">

      {/* Modal para crear un nuevo gasto */}
      {modalAbierto && (
        <ModalNuevoGasto cerrarModal={cerrarModal} guardarGasto={crearGasto} listaMiembros={companeros} />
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
              <p className="text-sm font-montserrat text-(--texto-terciario)">Cargando gastos...</p>
            </div>
          ) : <>

          {/* Si se han cargado los datos, muestro el contenido de la página */}

          {/* Cabecera con título y descripción */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 py-4 border-b border-(--borde-base)">
            <div className="min-w-0 flex-1 mr-4">
              <h2 className="text-2xl font-semibold font-montserrat text-(--texto-base)">Gastos</h2>
              <p className="text-sm font-montserrat mt-1 text-(--texto-terciario)">Lleva un seguimiento de los gastos del piso y divídelos entre compañeros.</p>
            </div>

            {/* Botón para crear un nuevo gasto */}
            <button onClick={abrirModal}
              className="self-start flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-montserrat cursor-pointer bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors">
              {/* Icono de más */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Añadir gasto
            </button>
          </div>

          {/* Tarjetas de resumen de gastos del piso */}
          <TarjetasResumen gastos={gastos} usuarioNombre={usuario.nombre} companeros={companeros} />

          {/* Filtros de búsqueda: buscador por texto, por estado, por persona que pagó, por categoría y botón para limpiar filtros */}
          <FiltrosGastos busqueda={busqueda} setBusqueda={setBusqueda} filtroEstado={filtroEstado} setFiltroEstado={setFiltroEstado} personas={personas} filtroPersona={filtroPersona} 
          setFiltroPersona={setFiltroPersona} categorias={categorias} filtroCategoria={filtroCategoria} setFiltroCategoria={setFiltroCategoria} hayFiltrosActivos={hayFiltrosActivos} 
          limpiarTodosLosFiltros={limpiarTodosLosFiltros} />

          {/* Muestro los gastos filtrados, o un mensaje si no hay gastos que mostrar */}
          <div className="flex-1 overflow-y-auto">

            {/* Si hay gastos, los muestro */}
            {gastosFiltrados.length > 0 ? (
              <div className="flex flex-col gap-3 p-4">
                {/* Recorro los gastos filtrados y muestro una tarjeta por cada uno */}
                {gastosFiltrados.map(gasto => (
                  <TarjetaGasto key={gasto.id} gasto={gasto} pagar={marcarPagado} pagarPersona={marcarPagadoPorPersona} eliminar={eliminarGasto} companeros={companeros} usuarioId={usuario.id} />
                ))}
              </div>
            ) : (

              /* Si no hay gastos que mostrar, muestro un mensaje de estado vacío */
              <div className="flex flex-col items-center justify-center py-20">
                {/* Icono de cartera vacía */}
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3 opacity-30 text-(--texto-terciario)">
                  <path d="M20 12V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2"/>
                  <path d="M20 12h-4a2 2 0 0 0 0 4h4"/>
                </svg>

                {/* Dos mensajes diferentes dependiendo de si hay filtros activos o no */}
                <p className="text-sm font-montserrat text-(--texto-terciario)">
                  {hayFiltrosActivos ? 'No hay gastos con ese filtro' : 'No hay gastos aún. ¡Añade el primero!'}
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
