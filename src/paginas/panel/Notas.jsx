/* Notas.jsx: Página para mostrar las notas y recordatorios del piso, con filtro por búsqueda.
Permite crear nuevas notas y eliminarlas */
import { useState, useEffect } from 'react'
import { BarraLateral } from '../../componentes/panel/BarraLateral.jsx'
import { BarraSuperior } from '../../componentes/panel/BarraSuperior.jsx'
import { FiltrosNotas } from '../../componentes/panel/notas/FiltrosNotas.jsx'
import { ModalNuevaNota } from '../../componentes/panel/notas/ModalNuevaNota.jsx'
import { TarjetaNota } from '../../componentes/panel/notas/TarjetaNota.jsx'
import { useFiltrosNotas } from '../../hooks/panel/notas/useFiltrosNotas.js'

export function Notas() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Notas - Convive'
  }, []);

  // Estado para controlar si el menú lateral está abierto o cerrado (pantallas pequeñas)
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Estado para controlar si el modal de nueva nota está abierto o cerrado
  const [modalAbierto, setModalAbierto] = useState(false);

  // Obtengo del hook useFiltrosNotas toda la información y funciones necesarias
  const { nombreUsuario, notasFiltradas, cargando, crearNota, eliminarNota,
    busqueda, setBusqueda, hayFiltrosActivos, limpiarFiltros } = useFiltrosNotas();

  // Función para cerrar el menú lateral (solo en pantallas pequeñas)
  function cerrarMenu() {
    setMenuAbierto(false);
  }

  // Función para alternar el estado del menú lateral en pantallas pequeñas (abrir o cerrar)
  function alternarMenu() {
    setMenuAbierto(valorActual => !valorActual);
  }

  // Función para abrir el modal de nueva nota
  function abrirModal() {
    setModalAbierto(true);
  }

  // Función para cerrar el modal
  function cerrarModal() {
    setModalAbierto(false);
  }

  return (
    <div className="flex min-h-screen md:h-screen bg-(--fondo-secundario) p-3 gap-3">

      {/* Modal para crear una nueva nota */}
      {modalAbierto && (
        <ModalNuevaNota cerrarModal={cerrarModal} guardarNota={crearNota} nombreDelUsuario={nombreUsuario} />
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
              <p className="text-sm font-montserrat text-(--texto-terciario)">Cargando notas...</p>
            </div>
          ) : <>

          {/* Si se han cargado los datos, muestro el contenido de la página */}

          {/* Cabecera con título y descripción */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 py-4 border-b border-(--borde-base)">
            <div className="min-w-0 flex-1 mr-4">
              <h2 className="text-2xl font-semibold font-montserrat text-(--texto-base)">Notas</h2>
              <p className="text-sm font-montserrat mt-1 text-(--texto-terciario)">Deja avisos y recordatorios para tus compañeros de piso.</p>
            </div>

            {/* Botón para crear una nueva nota */}
            <button onClick={abrirModal}
              className="self-start flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-montserrat cursor-pointer bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors">
              {/* Icono de más */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Añadir nota
            </button>
          </div>

          {/* Filtros de búsqueda: buscador por texto y botón para limpiar filtros */}
          <FiltrosNotas busqueda={busqueda} setBusqueda={setBusqueda} hayFiltrosActivos={hayFiltrosActivos} limpiarFiltros={limpiarFiltros} />

          {/* Muestro las notas filtradas, o un mensaje si no hay notas que mostrar */}
          <div className="flex-1 overflow-y-auto">

            {/* Si hay notas, las muestro */}
            {notasFiltradas.length > 0 ? (
              <div className="flex flex-col gap-3 p-4">
                {/* Recorro las notas filtradas y muestro una tarjeta por cada una */}
                {notasFiltradas.map(nota => (
                  <TarjetaNota key={nota.id} nota={nota} eliminar={eliminarNota} />
                ))}
              </div>
            ) : (

              /* Si no hay notas que mostrar, muestro un mensaje de estado vacío */
              <div className="flex flex-col items-center justify-center py-20">
                {/* Icono de nota vacía */}
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3 opacity-30 text-(--texto-terciario)">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>

                {/* Dos mensajes diferentes dependiendo de si hay filtros activos o no */}
                <p className="text-sm font-montserrat text-(--texto-terciario)">
                  {hayFiltrosActivos ? 'No hay notas con ese texto' : 'No hay notas aún. ¡Añade la primera!'}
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
