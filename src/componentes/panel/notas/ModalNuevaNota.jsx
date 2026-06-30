/* ModalNuevaNota.jsx: Modal para crear una nueva nota con título y contenido */
import { useNuevaNota } from '../../../hooks/panel/notas/useNuevaNota.js'

export function ModalNuevaNota({ cerrarModal, guardarNota, nombreDelUsuario = '' }) {
  // Obtengo del hook useNuevaNota toda la información y funciones necesarias
  const { datosNota, setDatosNota } = useNuevaNota();

  // Función para actualizar el título cuando el usuario escribe
  function actualizarTitulo(evento) {
    setDatosNota({ ...datosNota, titulo: evento.target.value });
  }

  // Función para actualizar el contenido cuando el usuario escribe
  function actualizarContenido(evento) {
    setDatosNota({ ...datosNota, contenido: evento.target.value });
  }

  // Función para evitar que al hacer click dentro del modal se cierre
  function detenerPropagacion(evento) {
    evento.stopPropagation();
  }

  // Función para manejar el envío del formulario
  function enviarFormulario(evento) {
    evento.preventDefault();
    // Si no hay título, no hago nada
    if (!datosNota.titulo.trim()) {
      return;
    }
    // Si todo es correcto, creo un objeto con toda la información de la nueva nota
    guardarNota({ ...datosNota, creadoPor: nombreDelUsuario });
    cerrarModal();
  }

  {/* Modal de nueva nota */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={cerrarModal}>

      {/* Contenedor principal del modal */}
      <div className="w-full max-w-md rounded-2xl flex flex-col bg-(--fondo-principal) shadow-xl max-h-[90vh] overflow-y-auto" onClick={detenerPropagacion}>

        {/* Cabecera con título y botón de cerrar */}
        <div className="flex items-center justify-between px-6 pt-6 pb-5">
          <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">
            Nueva nota
          </h3>

          {/* Botón para cerrar el modal */}
          <button onClick={cerrarModal} className="cursor-pointer text-(--texto-terciario)">
            {/* Icono de cerrar */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Separador */}
        <div className="border-t border-(--borde-base)" />

        {/* Formulario para crear la nueva nota */}
        <form onSubmit={enviarFormulario} className="px-6 py-5 flex flex-col gap-4">

          {/* Título de la nota */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium font-montserrat text-(--texto-base)">Título</label>
            <input type="text" value={datosNota.titulo} onChange={actualizarTitulo} placeholder="Ej: Entrega del pedido de Amazon mañana..." required
              className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5"/>
          </div>

          {/* Contenido de la nota */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium font-montserrat text-(--texto-base)">Contenido <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
            <textarea value={datosNota.contenido} onChange={actualizarContenido} placeholder="Escribe aquí el contenido de la nota..." rows={4}
              className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 resize-none"/>
          </div>

          {/* Botones para cancelar o crear la nota */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button type="button" onClick={cerrarModal} className="px-5 py-2.5 text-sm font-medium font-montserrat rounded-xl cursor-pointer text-(--texto-base)">
              Cancelar
            </button>

            <button type="submit" className="px-5 py-2.5 text-sm font-semibold font-montserrat rounded-xl cursor-pointer bg-(--marca-principal) text-white">
              Crear nota
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
