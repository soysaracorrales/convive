/* TarjetaCumpleanos.jsx: Tarjeta que muestra los cumpleaños del piso,
con opción para que cada usuario añada o elimine el suyo */
import { useState } from 'react'
import { formatearFechaCumpleanos } from '../../../utilidades/fechaCumpleanos.js'
import { ModalEliminarCumpleanos } from './ModalEliminarCumpleanos.jsx'

// Tarjeta de cumpleaños del piso
export function TarjetaCumpleanos({ companeros, actualizarCumpleanos }) {
  // Estado para el valor de la fecha
  const [valorFecha, setValorFecha] = useState('');

  // Estado para indicar si se está guardando el cumpleaños
  const [guardando, setGuardando] = useState(false);

  // Estado para controlar si el modal de confirmación de eliminación está abierto
  const [confirmandoEliminar, setConfirmandoEliminar] = useState(false);

  // Busco el usuario actual entre los compañeros para saber si ya tiene un cumpleaños y mostrarlo
  const yo = companeros.find(companero => companero.esUsuarioActual);
  const yaTengo = !!yo?.fecha_cumpleanos;
  
  // Filtro el array de compañeros para quedarme solo con los que tienen cumpleaños registrado
  const conCumple = companeros.filter(companero => companero.fecha_cumpleanos);

  // Función para guardar el cumpleaños del usuario actual
  async function guardar() {
    if (!valorFecha) {
      return;
    }
    setGuardando(true);
    await actualizarCumpleanos(valorFecha);
    setGuardando(false);
    setValorFecha('');
  }

  // Función para eliminar el cumpleaños del usuario actual
  async function eliminarMiCumple() {
    await actualizarCumpleanos(null);
    setConfirmandoEliminar(false);
  }

  // Función para abrir el modal de confirmación de eliminación
  function abrirModalEliminar() {
    setConfirmandoEliminar(true);
  }

  // Función para cerrar el modal de confirmación sin eliminar
  function cancelarEliminar() {
    setConfirmandoEliminar(false);
  }

  // Función para actualizar el valor de la fecha seleccionada en el input
  function actualizarFecha(e) {
    setValorFecha(e.target.value);
  }

{/* Tarjeta de cumpleaños del piso */}
  return (
    <>
      {/* Modal de confirmación para eliminar el cumpleaños del usuario actual */}
      {confirmandoEliminar && (
        <ModalEliminarCumpleanos onCancelar={cancelarEliminar} onConfirmar={eliminarMiCumple} />
      )}

      <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-5">

        {/* Título con icono */}
        <div className="flex items-center gap-3">
          <span className="text-(--marca-principal)">
            {/* Icono de tarta de cumpleaños */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a2 2 0 0 1 2 2c0 1.5-2 3-2 3s-2-1.5-2-3a2 2 0 0 1 2-2z"/>
              <path d="M3 10h18"/>
              <rect x="3" y="10" width="18" height="11" rx="1"/>
              <path d="M7 10V7"/>
              <path d="M12 10V7"/>
              <path d="M17 10V7"/>
            </svg>
          </span>
          <h2 className="text-base font-semibold font-montserrat text-(--texto-base)">Cumpleaños del piso</h2>
        </div>

        {/* Lista de cumpleaños de los compañeros */}
        <div className="flex flex-col gap-2 flex-1 overflow-y-auto min-h-0">
          {conCumple.length === 0 ? (
            <p className="text-sm font-montserrat text-(--texto-terciario)">No hay cumpleaños aún. ¡Añade el tuyo!</p>
          ) : (
            /* Recorro el array de compañeros con cumpleaños para mostrar su nombre y fecha, y el botón de eliminar solo en el propio cumpleaños */
            conCumple.map(companero => (
              <div key={companero.id} className="flex items-center gap-3 group">

                {/* Icono tarta */}
                <span className="w-5 h-5 shrink-0 flex items-center justify-center rounded-full bg-(--fondo-secundario) text-[10px]">
                  🎂
                </span>

                {/* Texto con el nombre y la fecha del cumpleaños */}
                <p className="flex-1 text-sm font-montserrat text-(--texto-base)">
                  Cumpleaños de <span className="font-semibold">{companero.nombre}</span> - {formatearFechaCumpleanos(companero.fecha_cumpleanos)}
                </p>

                {/* Botón para eliminar el cumpleaños (solo el usuario que lo agregó) */}
                {companero.esUsuarioActual && (
                  <button onClick={abrirModalEliminar} className="cursor-pointer p-1 rounded text-(--marca-principal) shrink-0 hover:opacity-70">
                    {/* Icono de papelera */}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                      <path d="M10 11v6"/>
                      <path d="M14 11v6"/>
                      <path d="M9 6V4h6v2"/>
                    </svg>
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        {/* Input para añadir el cumpleaños, solo disponible si el usuario aún no ha añadido el suyo */}
        {!yaTengo && (
          <div className="border-t border-(--borde-base) pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input type="date" value={valorFecha} onChange={actualizarFecha} className="flex-1 bg-(--fondo-secundario) text-(--texto-base) text-sm font-montserrat rounded-xl outline-none px-3.5 py-2.5 border border-transparent focus:border-(--marca-principal)"/>
            {/* Botón para guardar el cumpleaños */}
            {/* Si se está guardando o no se ha seleccionado una fecha, el botón se deshabilita y muestra "Guardando..." */}
            <button onClick={guardar} disabled={guardando || !valorFecha}
              className="w-full sm:w-auto shrink-0 px-4 h-9 flex items-center justify-center rounded-xl bg-(--marca-principal) text-white text-sm font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
              {guardando ? 'Guardando...' : 'Añadir mi cumpleaños'}
            </button>
          </div>
        )}

      </div>
    </>
  )
}
