/* ModalPisoCreado.jsx: Modal que aparece al crear un piso nuevo con éxito.
Muestra el código de invitación para compartir con los compañeros y permite copiarlo o entrar al panel */
import { useState } from 'react'

export function ModalPisoCreado({ pisoCreado, irAlPanel }) {
  // Estado para controlar si el código de invitación ha sido copiado al portapapeles
  const [copiado, setCopiado] = useState(false);

  // Función para copiar el código de invitación al portapapeles
  async function copiarCodigo() {
    try {
      await navigator.clipboard.writeText(pisoCreado.codigo_invitacion);
      setCopiado(true);
      // Después de 2 segundos, vuelvo a poner su estado original para que el botón vuelva a mostrar "Copiar"
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Si el portapapeles no está disponible, no hacemos nada
    }
  }

  {/* Modal con el código de invitación al crear un piso */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-(--marca-principal)">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">¡Piso creado!</h3>
          </div>
          {/* Botón de cerrar el modal */}
          <button onClick={irAlPanel} className="cursor-pointer text-(--texto-terciario) hover:text-(--texto-base) transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Contenido del modal con el nombre del piso y el código de invitación */}
        <div className="flex flex-col gap-1">
          {pisoCreado.nombre && (
            <p className="text-sm font-montserrat font-semibold text-(--marca-principal)">{pisoCreado.nombre}</p>
          )}
          <p className="text-sm font-montserrat text-(--texto-secundario) leading-relaxed">
            Comparte este código con tus compañeros para que puedan unirse.
          </p>
        </div>

        {/* Código de invitación con botón para copiarlo */}
        <div className="flex items-stretch gap-2">
          <div className="flex-1 flex items-center justify-center px-4 py-4 rounded-xl border border-(--borde-base) bg-(--fondo-secundario)">
            <span className="text-2xl font-bold tracking-[0.35em] font-montserrat text-(--texto-base)">{pisoCreado.codigo_invitacion}</span>
          </div>
          {/* Botón para copiar el código de invitación al portapapeles */}
          <button type="button" onClick={copiarCodigo}
            className={`flex flex-col items-center justify-center gap-1.5 px-4 py-3 rounded-xl border transition-colors cursor-pointer shrink-0 ${copiado ? 'border-(--marca-principal) bg-(--marca-principal) text-white' : 'border-(--borde-base) bg-(--fondo-secundario) text-(--texto-secundario) hover:text-white hover:border-(--marca-principal) hover:bg-(--marca-principal)'}`}
            title="Copiar código">
            {/* Si el código ha sido copiado, mostramos un check y el texto "Copiado". Si no, mostramos el icono de copiar y el texto "Copiar" */}
            {copiado ? (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span className="text-xs font-medium font-montserrat">Copiado</span>
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                <span className="text-xs font-medium font-montserrat">Copiar</span>
              </>
            )}
          </button>
        </div>

        {/* Botón para entrar al panel */}
        <button type="button" onClick={irAlPanel}
          className="w-full mt-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors cursor-pointer">
          Entrar al panel
        </button>

      </div>
    </div>
  )
}