/* ModalNuevoProducto.jsx: Modal para añadir un nuevo producto con nombre, descripción, categoría, cantidad, prioridad y fecha límite */
import { useNuevoProducto } from '../../../hooks/panel/listacompra/useNuevoProducto.js'

// Opciones de categorías para un producto
const CATEGORIAS_PRODUCTO = ['Lácteos', 'Limpieza', 'Frutas', 'Verduras', 'Carnes', 'Panadería', 'Bebidas', 'Congelados', 'Higiene', 'Otros'];

// Opciones de prioridades para un producto
const PRIORIDADES_PRODUCTO = ['Alta', 'Media', 'Baja'];

export function ModalNuevoProducto({ cerrarModal, guardarProducto, nombreDelUsuario = '' }) {
  // Obtengo del hook useNuevoProducto toda la información y funciones necesarias
  const { datosProducto, setDatosProducto } = useNuevoProducto();

  // Función para actualizar el nombre cuando el usuario escribe
  function actualizarNombre(evento) {
    setDatosProducto({ ...datosProducto, nombre: evento.target.value });
  }

  // Función para actualizar la descripción cuando el usuario escribe
  function actualizarDescripcion(evento) {
    setDatosProducto({ ...datosProducto, descripcion: evento.target.value });
  }

  // Función para actualizar la categoría cuando el usuario selecciona una categoría
  function actualizarCategoria(evento) {
    setDatosProducto({ ...datosProducto, categoria: evento.target.value });
  }

  // Función para actualizar la cantidad cuando el usuario escribe
  function actualizarCantidad(evento) {
    setDatosProducto({ ...datosProducto, cantidad: evento.target.value });
  }

  // Función para actualizar el campo de prioridad cuando el usuario selecciona una prioridad
  function actualizarPrioridad(evento) {
    setDatosProducto({ ...datosProducto, prioridad: evento.target.value });
  }

  // Función para actualizar el campo de fecha cuando el usuario selecciona una fecha
  function actualizarFechaLimite(evento) {
    setDatosProducto({ ...datosProducto, fechaLimite: evento.target.value });
  }

  // Función para evitar que al hacer click dentro del modal se cierre
  function detenerPropagacion(evento) {
    evento.stopPropagation();
  }

  // Función para manejar el envío del formulario
  function enviarFormulario(evento) {
    evento.preventDefault();
    // Si no hay nombre, no hago nada
    if (!datosProducto.nombre.trim()) {
      return;
    }
    // Si todo es correcto, creo un objeto con toda la información del nuevo producto
    guardarProducto({ ...datosProducto, añadidoPor: nombreDelUsuario });
    cerrarModal();
  }

  {/* Modal de nuevo producto */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={cerrarModal}>

      {/* Contenedor principal del modal */}
      <div className="w-full max-w-md rounded-2xl flex flex-col bg-(--fondo-principal) shadow-xl max-h-[90vh] overflow-y-auto" onClick={detenerPropagacion}>

        {/* Cabecera con título y botón de cerrar */}
        <div className="flex items-center justify-between px-6 pt-6 pb-5">
          <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">
            Nuevo producto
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

        {/* Formulario para añadir el nuevo producto */}
        <form onSubmit={enviarFormulario} className="px-6 py-5 flex flex-col gap-4">

          {/* Nombre del producto */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium font-montserrat text-(--texto-base)">Nombre</label>
            <input type="text" value={datosProducto.nombre} onChange={actualizarNombre} placeholder="Ej: Pan de molde" required
              className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5"/>
          </div>

          {/* Descripción del producto */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium font-montserrat text-(--texto-base)">Descripción <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
            <textarea value={datosProducto.descripcion} onChange={actualizarDescripcion} placeholder="Marca específica, comentario..." rows={3}
              className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 resize-none"/>
          </div>

          {/* Categoría y cantidad */}
          <div className="grid grid-cols-2 gap-3">

            {/* Selector de la categoría del producto */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Categoría <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
              <div className="relative">
                <select value={datosProducto.categoria} onChange={actualizarCategoria}
                  className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 pr-8 appearance-none cursor-pointer">
                  <option value="">Seleccionar</option>
                  {/* Recorro el array de categorías y creo una opción para cada una */}
                  {CATEGORIAS_PRODUCTO.map(categoria => <option key={categoria} value={categoria}>{categoria}</option>)}
                </select>

                {/* Flecha del select */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--texto-terciario)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Campo de cantidad del producto */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Cantidad <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
              <input type="text" value={datosProducto.cantidad} onChange={actualizarCantidad} placeholder="Ej: 2 ud, 1 kg..."
                className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5"/>
            </div>
          </div>

          {/* Prioridad y fecha límite */}
          <div className="grid grid-cols-2 gap-3">

            {/* Selector de la prioridad del producto */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Prioridad</label>
              <div className="relative">
                <select value={datosProducto.prioridad} onChange={actualizarPrioridad}
                  className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 pr-8 appearance-none cursor-pointer">
                  {/* Recorro el array de prioridades y creo una opción para cada una */}
                  {PRIORIDADES_PRODUCTO.map(prioridad => <option key={prioridad} value={prioridad}>{prioridad}</option>)}
                </select>

                {/* Flecha del select */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--texto-terciario)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Selector de la fecha límite */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Fecha límite <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
              <div className="relative flex items-center overflow-hidden rounded-xl border border-(--borde-base) focus-within:border-(--marca-principal)">
                {/* Icono de calendario */}
                <span className="absolute left-3 pointer-events-none text-(--texto-terciario)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8"  y1="2" x2="8"  y2="6" />
                    <line x1="3"  y1="10" x2="21" y2="10" />
                  </svg>
                </span>

                {/* Si no hay fecha se muestra en un color, si no, en otro */}
                <input type="date" value={datosProducto.fechaLimite} onChange={actualizarFechaLimite}
                  className="flex-1 w-full bg-(--fondo-principal) font-montserrat text-sm pl-9 pr-3.5 py-2.5 outline-none border-none cursor-pointer"
                  style={{ color: datosProducto.fechaLimite ? 'var(--texto-base)' : 'var(--texto-terciario)' }}
                />
              </div>
            </div>
          </div>

          {/* Botones para cancelar o añadir el producto */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button type="button" onClick={cerrarModal} className="px-5 py-2.5 text-sm font-medium font-montserrat rounded-xl cursor-pointer text-(--texto-base)">
              Cancelar
            </button>

            <button type="submit" className="px-5 py-2.5 text-sm font-semibold font-montserrat rounded-xl cursor-pointer bg-(--marca-principal) text-white">
              Añadir producto
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
