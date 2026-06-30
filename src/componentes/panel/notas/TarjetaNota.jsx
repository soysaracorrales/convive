/* TarjetaNota.jsx: Tarjeta individual que muestra el título, contenido y autor de una nota,
con opción para eliminarla */
import { useState } from 'react'
import { ModalEliminarNota } from './ModalEliminarNota.jsx'

// Tarjeta individual de nota
export function TarjetaNota({ nota, eliminar }) {
  // Estado para controlar si el modal de eliminación está abierto o cerrado
  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false);

  // Función para confirmar la eliminación de la nota desde el modal
  function confirmarEliminar() {
    eliminar(nota.id);
    setModalEliminarAbierto(false);
  }

  // Función para abrir el modal de eliminación
  function abrirModalEliminar() {
    setModalEliminarAbierto(true);
  }

  // Función para cerrar el modal de eliminación sin eliminar
  function cancelarEliminar() {
    setModalEliminarAbierto(false);
  }

{/* Tarjeta individual de nota */}
  return (
    <>
      {/* Modal de confirmación para eliminar la nota */}
      {modalEliminarAbierto && (
        <ModalEliminarNota nota={nota} eliminarNota={confirmarEliminar} cancelar={cancelarEliminar} />
      )}

      <div className="rounded-2xl border border-(--borde-base) bg-(--fondo-terciario) flex flex-col">

        {/* Cabecera */}
        <div className="flex items-start gap-3 px-5 pt-4 pb-3">

          {/* Icono de nota */}
          <div className="mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center text-(--marca-principal)">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
          </div>

          {/* Título y contenido */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold font-montserrat text-(--texto-base) leading-snug">
              {nota.titulo}
            </p>

            {/* Contenido de la nota */}
            {nota.contenido && (
              <p className="text-xs font-montserrat mt-1 text-(--texto-terciario) line-clamp-3">
                {nota.contenido}
              </p>
            )}
          </div>

          {/* Botón de eliminar una nota */}
          <button onClick={abrirModalEliminar} className="cursor-pointer p-1 rounded text-(--marca-principal) shrink-0 hover:opacity-70">
            {/* Icono de papelera */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/>
              <path d="M14 11v6"/>
              <path d="M9 6V4h6v2"/>
            </svg>
          </button>
        </div>

        {/* Separador */}
        <div className="mx-5 border-t border-(--borde-base)" />

        {/* Pie de la tarjeta, con información sobre quién escribió la nota */}
        <div className="flex items-center gap-1.5 px-5 py-3">

          {/* Escrita por */}
          <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Escrita por</span>
          <div className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center bg-(--marca-principal)">
            <span className="text-white font-bold font-montserrat text-[8px]">{nota.creadoPor?.charAt(0).toUpperCase()}</span>
          </div>
          <span className="text-xs font-montserrat font-semibold text-(--texto-base)">{nota.creadoPor}</span>
        </div>
      </div>
    </>
  )
}
