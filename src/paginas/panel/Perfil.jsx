/* Perfil.jsx: Página de perfil del usuario. Permite ver sus datos personales, datos del piso, compañeros, reglas y cumpleaños */
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarraLateral } from '../../componentes/panel/BarraLateral.jsx'
import { BarraSuperior } from '../../componentes/panel/BarraSuperior.jsx'
import { TarjetaDatosPersonales } from '../../componentes/panel/perfil/TarjetaDatosPersonales.jsx'
import { TarjetaDatosDePiso } from '../../componentes/panel/perfil/TarjetaDatosDePiso.jsx'
import { TarjetaCompaneros } from '../../componentes/panel/perfil/TarjetaCompaneros.jsx'
import { TarjetaReglas } from '../../componentes/panel/perfil/TarjetaReglas.jsx'
import { TarjetaCumpleanos } from '../../componentes/panel/perfil/TarjetaCumpleanos.jsx'
import { ModalAbandonarPiso } from '../../componentes/panel/perfil/ModalAbandonarPiso.jsx'
import { ModalEliminarPiso } from '../../componentes/panel/perfil/ModalEliminarPiso.jsx'
import { usePerfil } from '../../hooks/piso/usePerfil.js'
import { usePiso } from '../../hooks/piso/usePiso.js'
import { useMiembrosPiso } from '../../hooks/piso/useMiembrosPiso.js'
import { useReglas } from '../../hooks/piso/useReglas.js'

export function Perfil() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Perfil - Convive'
  }, []);

  // Estado para controlar si el menú lateral está abierto o cerrado (pantallas pequeñas)
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Estado para controlar si el modal de abandonar piso está abierto o cerrado
  const [modalAbandonarAbierto, setModalAbandonarAbierto] = useState(false);

  // Estado para controlar si el modal de eliminar piso está abierto o cerrado
  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false);

  // Hook para redirigir a otra página
  const navegar = useNavigate();

  // Obtengo del hook usePerfil los datos personales del usuario
  const { usuario, cargando: cargandoPerfil, actualizarCumpleanos } = usePerfil();

  // Obtengo del hook usePiso los datos del piso y las acciones sobre él
  const { piso, cargando: cargandoPiso, abandonarPiso, eliminarPiso } = usePiso();

  // Obtengo del hook useMiembrosPiso la lista de compañeros y la función para eliminarlos
  const { companeros, cargando: cargandoMiembros, eliminarCompanero } = useMiembrosPiso();

  const cargando = cargandoPerfil || cargandoPiso || cargandoMiembros;

  // Obtengo del hook useReglas toda la información y funciones necesarias para gestionar las reglas del piso
  const { reglas, crearRegla, eliminarRegla } = useReglas();

  // Función para cerrar el menú lateral (solo en pantallas pequeñas)
  function cerrarMenu() {
    setMenuAbierto(false);
  }

  // Función para alternar el estado del menú lateral en pantallas pequeñas (abrir o cerrar)
  function alternarMenu() {
    setMenuAbierto(valorActual => !valorActual);
  }

  // Función para abrir el modal de abandonar piso
  function abrirModal() {
    setModalAbandonarAbierto(true);
  }

  // Función para cerrar el modal de abandonar piso
  function cerrarModal() {
    setModalAbandonarAbierto(false);
  }

  // Función para abrir el modal de eliminar piso
  function abrirModalEliminar() {
    setModalEliminarAbierto(true);
  }

  // Función para cerrar el modal de eliminar piso
  function cerrarModalEliminar() {
    setModalEliminarAbierto(false);
  }

  // Función que confirma el abandono del piso, cierra el modal y navega fuera del panel
  async function confirmarAbandonarPiso() {
    const nombrePisoActual = piso.nombre;
    const exito = await abandonarPiso();
    cerrarModal();
    if (exito) {
      navegar('/configurar-piso', { state: { abandonadoDe: nombrePisoActual } });
    }
  }

  // Función que confirma la eliminación del piso completo y navega fuera del panel
  async function confirmarEliminarPiso() {
    const exito = await eliminarPiso();
    cerrarModalEliminar();
    if (exito) {
      navegar('/configurar-piso', { state: { pisoEliminado: piso.nombre } });
    }
  }

  return (
    <div className="flex min-h-screen md:h-screen bg-(--fondo-secundario) p-3 gap-3">

      {/* Modal para confirmar que el usuario quiere abandonar el piso */}
      {modalAbandonarAbierto && (
        <ModalAbandonarPiso abandonarPiso={confirmarAbandonarPiso} cancelar={cerrarModal} />
      )}

      {/* Modal para confirmar que el admin quiere eliminar el piso completo */}
      {modalEliminarAbierto && (
        <ModalEliminarPiso eliminarPiso={confirmarEliminarPiso} cancelar={cerrarModalEliminar} />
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
              <p className="text-sm font-montserrat text-(--texto-terciario)">Cargando perfil...</p>
            </div>
          ) : <>

          {/* Si se han cargado los datos, muestro el contenido de la página */}

          {/* Cabecera con título, descripción y botón de abandonar piso */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 py-4 border-b border-(--borde-base)">
            <div className="min-w-0 flex-1 mr-4">
              <h2 className="text-2xl font-semibold font-montserrat text-(--texto-base)">Mi perfil</h2>
              <p className="text-sm font-montserrat mt-1 text-(--texto-terciario)">Configura tu cuenta y gestiona la información del piso.</p>
            </div>
            <div className="flex items-center gap-2 self-start flex-wrap">
              
              {/* Botón para eliminar el piso, solo visible para el admin */}
              {piso.esAdmin && (
                <button onClick={abrirModalEliminar}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-montserrat cursor-pointer bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6"/>
                    <path d="M14 11v6"/>
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                  Eliminar piso
                </button>
              )}

              {/* Botón para abandonar el piso */}
              <button onClick={abrirModal}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-montserrat cursor-pointer bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                Abandonar piso
              </button>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col gap-5 p-5">
              {/* Tarjetas de datos personales, datos del piso y compañeros */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <TarjetaDatosPersonales usuario={usuario} esAdmin={piso.esAdmin} />
                <TarjetaDatosDePiso piso={piso} />
                <TarjetaCompaneros companeros={companeros} esAdmin={piso.esAdmin} eliminar={eliminarCompanero} nombrePiso={piso.nombre} />
              </div>
              {/* Tarjetas de cumpleaños y reglas del piso */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <TarjetaCumpleanos companeros={companeros} actualizarCumpleanos={actualizarCumpleanos} />
                <TarjetaReglas reglas={reglas} crearRegla={crearRegla} eliminarRegla={eliminarRegla} />
              </div>
            </div>
          </div>

          </>}

        </main>
      </div>
    </div>
  )
}
