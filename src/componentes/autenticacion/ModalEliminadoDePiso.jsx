/* ModalEliminadoDePiso.jsx: Modal que aparece cuando el administrador elimina a un usuario del piso.
Informa al usuario y le ofrece volver al inicio o configurar un nuevo piso */
import { useNavigate } from 'react-router-dom'

export function ModalEliminadoDePiso({ nombrePiso, cerrar }) {
  // Hook para redirigir a otra página
  const navegar = useNavigate();

  // Función para navegar a la página de inicio
  function irAlInicio() {
    navegar('/');
  }

  {/* Modal de aviso de eliminación del piso */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-(--fondo-principal) border border-(--borde-base) rounded-2xl p-6 w-full max-w-sm mx-4 flex flex-col gap-4 shadow-xl">

        {/* Cabecera del modal con icono, título y botón de cerrar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-(--marca-principal)">
              {/* Icono */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="23" y1="11" x2="17" y2="11"/>
              </svg>
            </span>
            {/* Título del modal */}
            <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">Te han eliminado del piso</h3>
          </div>
          {/* Botón de cerrar el modal */}
          <button onClick={cerrar} className="cursor-pointer text-(--texto-terciario) hover:text-(--texto-base) transition-colors">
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
            El administrador te ha eliminado. Ya no tienes acceso a los gastos, tareas y lista de la compra compartidos.
          </p>
        </div>

        {/* Botones para volver al inicio o configurar un nuevo piso */}
        <div className="flex gap-3 mt-1">
          <button onClick={irAlInicio} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat border border-(--borde-base) text-(--texto-base) hover:bg-(--fondo-secundario) transition-colors cursor-pointer">
            Volver al inicio
          </button>
          <button onClick={cerrar} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium font-montserrat bg-(--marca-principal) text-white hover:opacity-[0.88] transition-colors cursor-pointer">
            Configurar nuevo piso
          </button>
        </div>

      </div>
    </div>
  )
}