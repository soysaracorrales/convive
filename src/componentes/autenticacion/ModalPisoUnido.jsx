/* ModalPisoUnido.jsx: Modal que aparece cuando el usuario se une a un piso existente con éxito.
Informa al usuario y le ofrece acceder directamente al panel */
import { useNavigate } from 'react-router-dom'

export function ModalPisoUnido({ nombrePiso }) {
  // Hook para redirigir a otra página
  const navegar = useNavigate();

  // Función para navegar al panel principal
  function irAlPanel() {
    navegar('/panel');
  }

  {/* Modal de confirmación de unión al piso */}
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
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">¡Te has unido al piso!</h3>
          </div>
          {/* Botón de cerrar el modal */}
          <button onClick={irAlPanel} className="cursor-pointer text-(--texto-terciario) hover:text-(--texto-base) transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Contenido del modal con mensaje informativo */}
        <div className="flex flex-col gap-1">
          <p className="text-sm font-montserrat font-semibold text-(--marca-principal)">{nombrePiso}</p>
          <p className="text-sm font-montserrat text-(--texto-secundario) leading-relaxed">
            Ya tienes acceso a los gastos, tareas y lista de la compra compartidos con tus compañeros.
          </p>
        </div>

        {/* Botón para ir al panel */}
        <button onClick={irAlPanel}
          className="w-full px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors cursor-pointer">
          Ir al panel
        </button>

      </div>
    </div>
  )
}
