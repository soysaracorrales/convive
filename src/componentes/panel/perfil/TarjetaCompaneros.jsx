/* TarjetaCompaneros.jsx: Tarjeta que muestra la lista de compañeros del piso,
con opción para eliminarlos si el usuario es administrador */
import { useState } from 'react'
import { ModalEliminarCompanero } from './ModalEliminarCompanero.jsx'
import { ModalCompaneroEliminado } from './ModalCompaneroEliminado.jsx'

// Tarjeta de compañeros del piso
export function TarjetaCompaneros({ companeros, esAdmin, eliminar, nombrePiso }) {
  // Estado para almacenar el compañero que se quiere eliminar
  const [companeroAEliminar, setCompaneroAEliminar] = useState(null);

  // Estado para almacenar el compañero que acaba de ser eliminado (para el modal de confirmación)
  const [companeroEliminado, setCompaneroEliminado] = useState(null);

  // Función que devuelve otra función para abrir el modal con el compañero seleccionado al hacer click
  function abrirModalEliminar(companero) {
    return () => setCompaneroAEliminar(companero);
  }

  // Función para cerrar el modal de confirmación sin eliminar
  function cancelarEliminar() {
    setCompaneroAEliminar(null);
  }

  // Función para confirmar la eliminación del compañero seleccionado y cerrar el modal
  async function confirmarEliminar() {
    const companero = companeroAEliminar;
    cancelarEliminar();
    const exito = await eliminar(companero.id);
    if (exito) {
      setCompaneroEliminado(companero);
    }
  }

  // Función para cerrar el modal de compañero eliminado
  function cerrarModalEliminado() {
    setCompaneroEliminado(null);
  }

{/* Tarjeta de compañeros del piso */}
  return (
    <>
      {/* Modal de confirmación para eliminar un compañero */}
      {companeroAEliminar && (
        <ModalEliminarCompanero companero={companeroAEliminar} eliminarCompanero={confirmarEliminar} cancelar={cancelarEliminar} />
      )}

      {/* Modal informativo de compañero eliminado */}
      {companeroEliminado && (
        <ModalCompaneroEliminado nombreCompanero={companeroEliminado.nombre} nombrePiso={nombrePiso} cerrar={cerrarModalEliminado} />
      )}

      <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-5">

        {/* Título con icono */}
        <div className="flex items-center gap-3">
          <span className="text-(--marca-principal)">
            {/* Icono de grupo de personas */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </span>
          <h2 className="text-base font-semibold font-montserrat text-(--texto-base)">Compañeros de piso</h2>
        </div>

        {/* Aviso que se muestra solo a los usuarios que no son administradores, indicando que solo el administrador puede eliminar compañeros */}
        {!esAdmin && companeros.length > 0 && (
          <p className="text-xs font-montserrat text-(--texto-terciario) bg-(--fondo-secundario) rounded-xl px-3 py-2">
            Solo el administrador del piso puede eliminar compañeros.
          </p>
        )}

        {/* Recorro el array de compañeros para mostrar los datos de cada uno */}
        <div className="flex flex-col gap-3 flex-1 overflow-y-auto min-h-0">
          {/* Ordeno el array para mostrar primero al usuario actual */}
          {[...companeros].sort((a, b) => (b.esUsuarioActual ? 1 : 0) - (a.esUsuarioActual ? 1 : 0)).map(companero => (
            <div key={companero.id} className="flex items-center gap-3">

              {/* Avatar con la inicial del nombre del compañero */}
              <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-(--marca-principal)">
                <span className="text-white font-bold text-xs font-montserrat">{companero.nombre?.charAt(0).toUpperCase()}</span>
              </div>

              {/* Nombre y rol del compañero */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold font-montserrat text-(--texto-base) truncate">
                    {companero.nombre} {companero.esUsuarioActual && <span className="text-(--texto-terciario) font-normal text-xs">(yo)</span>}
                  </p>
                  {companero.rol === 'admin' && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold font-montserrat bg-(--fondo-secundario) text-(--texto-base) shrink-0">
                      Admin
                    </span>
                  )}
                </div>
                {companero.rol !== 'admin' && (
                  <p className="text-[11px] font-montserrat text-(--texto-terciario) capitalize">{companero.rol}</p>
                )}
              </div>

              {/* Si el usuario es administrador, muestro el botón para eliminar al compañero */}
              {esAdmin && !companero.esUsuarioActual && (
                /* Al hacer click en el botón, se abre el modal de confirmación para eliminar al compañero seleccionado */
                <button onClick={abrirModalEliminar(companero)} className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold font-montserrat text-(--marca-principal) border border-(--marca-principal) hover:bg-(--marca-principal) hover:text-white transition-colors cursor-pointer">
                  {/* Icono de papelera */}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                  </svg>
                  Eliminar
                </button>
              )}
            </div>
          ))}
        </div>

      </div>
    </>
  )
}
