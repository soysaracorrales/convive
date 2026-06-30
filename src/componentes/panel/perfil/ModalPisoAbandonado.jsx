/* ModalPisoAbandonado.jsx: Modal informativo que se muestra tras abandonar el piso,
ofreciendo al usuario volver al inicio o configurar un nuevo piso */
import { useNavigate } from 'react-router-dom'

export function ModalPisoAbandonado({ nombrePiso, titulo, descripcion, configurar }) {
  // Hook para redirigir a otra página
  const navegar = useNavigate();

  // Función para navegar a la página de inicio
  function irAInicio() {
    navegar('/');
  }

  {/* Modal informativo de piso abandonado */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-(--marca-principal)">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">{titulo ?? 'Has abandonado el piso'}</h3>
          </div>
          {/* Botón de cerrar el modal */}
          <button onClick={configurar} className="cursor-pointer text-(--texto-terciario) hover:text-(--texto-base) transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Contenido del modal con mensaje informativo */}
        <div className="flex flex-col gap-1">
          {nombrePiso && <p className="text-sm font-montserrat font-semibold text-(--marca-principal)">{nombrePiso}</p>}
          <p className="text-sm font-montserrat text-(--texto-secundario) leading-relaxed">
            {descripcion ?? 'Ya no tienes acceso a los gastos, tareas y lista de la compra compartidos.'}
          </p>
        </div>

        {/* Botones para volver al inicio o configurar un nuevo piso */}
        <div className="flex gap-3 mt-1">
          <button onClick={irAInicio} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat border border-(--borde-base) text-(--texto-base) hover:bg-(--fondo-secundario) transition-colors cursor-pointer">
            Volver al inicio
          </button>
          <button onClick={configurar} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors cursor-pointer">
            Configurar nuevo piso
          </button>
        </div>

      </div>
    </div>
  )
}
