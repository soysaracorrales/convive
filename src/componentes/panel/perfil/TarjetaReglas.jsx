/* TarjetaReglas.jsx: Tarjeta que muestra las reglas del piso,
con opción para añadir o eliminar reglas */
import { useState } from 'react'
import { ModalEliminarRegla } from './ModalEliminarRegla.jsx'

// Tarjeta de reglas del piso
export function TarjetaReglas({ reglas, crearRegla, eliminarRegla }) {
  // Estado para almacenar el texto de la nueva regla que se quiere añadir
  const [nuevaRegla, setNuevaRegla] = useState('');

  // Estado para almacenar la regla que se quiere eliminar
  const [reglaAEliminar, setReglaAEliminar] = useState(null);

  // Función para actualizar el valor del input de la nueva regla
  function actualizarRegla(evento) {
    setNuevaRegla(evento.target.value);
  }

  // Función que devuelve otra función para abrir el modal con la regla seleccionada al hacer click
  function abrirModalEliminar(regla) {
    return () => setReglaAEliminar(regla);
  }

  // Función para cerrar el modal de confirmación sin eliminar
  function cancelarEliminar() {
    setReglaAEliminar(null);
  }

  // Función para confirmar la eliminación de la regla seleccionada y cerrar el modal
  function confirmarEliminar() {
    eliminarRegla(reglaAEliminar.id);
    setReglaAEliminar(null);
  }

  // Función para enviar la nueva regla y limpiar el input
  function enviarRegla() {
    if (!nuevaRegla.trim()) {
      return;
    }
    crearRegla(nuevaRegla.trim());
    setNuevaRegla('');
  }

{/* Tarjeta de reglas del piso */}
  return (
    <>
      {/* Modal de confirmación para eliminar una regla */}
      {reglaAEliminar && (
        <ModalEliminarRegla regla={reglaAEliminar} eliminarRegla={confirmarEliminar} cancelar={cancelarEliminar} />
      )}

      <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-5">

        {/* Título con icono */}
        <div className="flex items-center gap-3">
          <span className="text-(--marca-principal)">
            {/* Icono de lista */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="6" x2="21" y2="6"/>
              <line x1="8" y1="12" x2="21" y2="12"/>
              <line x1="8" y1="18" x2="21" y2="18"/>
              <line x1="3" y1="6" x2="3.01" y2="6"/>
              <line x1="3" y1="12" x2="3.01" y2="12"/>
              <line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
          </span>
          <h2 className="text-base font-semibold font-montserrat text-(--texto-base)">Reglas del piso</h2>
        </div>

        {/* Lista de reglas del piso */}
        <div className="flex flex-col gap-2 flex-1 overflow-y-auto min-h-0">
          {reglas.length === 0 ? (
            <p className="text-sm font-montserrat text-(--texto-terciario)">No hay reglas aún. ¡Añade la primera!</p>
          ) : (
            /* Recorro el array de reglas para mostrar cada una con su número y botón de eliminar */
            reglas.map((regla, index) => (
              <div key={regla.id} className="flex items-center gap-3 group">

                {/* Número de la regla */}
                <span className="w-5 h-5 shrink-0 flex items-center justify-center rounded-full bg-(--fondo-secundario) text-[10px] font-bold font-montserrat text-(--texto-terciario)">
                  {index + 1}
                </span>

                {/* Texto de la regla */}
                <p className="flex-1 text-sm font-montserrat text-(--texto-base)">{regla.texto}</p>

                {/* Botón de eliminar una regla */}
                <button onClick={abrirModalEliminar(regla)} className="cursor-pointer p-1 rounded text-(--marca-principal) shrink-0 hover:opacity-70">
                  {/* Icono de papelera */}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6"/>
                    <path d="M14 11v6"/>
                    <path d="M9 6V4h6v2"/>
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Input para añadir una nueva regla */}
        <div className="border-t border-(--borde-base) pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input type="text" value={nuevaRegla} onChange={actualizarRegla} placeholder="Ej: No dejar platos sucios en el fregadero"
            className="flex-1 bg-(--fondo-secundario) text-(--texto-base) text-sm font-montserrat rounded-xl outline-none px-3.5 py-2.5 border border-transparent focus:border-(--marca-principal)" />
          {/* Botón para añadir la regla */}
          <button onClick={enviarRegla} className="w-full sm:w-auto shrink-0 px-4 h-9 flex items-center justify-center rounded-xl bg-(--marca-principal) text-white text-sm font-medium cursor-pointer hover:opacity-[0.88] transition-colors">
            Añadir nueva regla
          </button>
        </div>

      </div>
    </>
  )
}
