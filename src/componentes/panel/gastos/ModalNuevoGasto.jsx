/* ModalNuevoGasto.jsx: Modal para crear un nuevo gasto con concepto, importe, pagador, descripción, participantes, categoría y fecha límite */
import { useNuevoGasto } from '../../../hooks/panel/gastos/useNuevoGasto.js'

// Opciones de categorías para un gasto
const CATEGORIAS_GASTO = ['Alquiler', 'Electricidad', 'Agua', 'Internet', 'Limpieza', 'Alimentación', 'Ocio', 'Transporte', 'Otros'];

export function ModalNuevoGasto({ cerrarModal, guardarGasto, listaMiembros = [] }) {
  // Obtengo del hook useNuevoGasto toda la información y funciones necesarias
  const { datosGasto, setDatosGasto, seleccionados, alternarSeleccion, formatearImportePorPersona } = useNuevoGasto({ listaMiembros });

  // Función para actualizar el concepto cuando el usuario escribe
  function actualizarConcepto(evento) {
    setDatosGasto({ ...datosGasto, concepto: evento.target.value });
  }

  // Función para actualizar el importe cuando el usuario escribe
  function actualizarImporte(evento) {
    setDatosGasto({ ...datosGasto, importe: evento.target.value });
  }

  // Función para actualizar el campo de pagadoPor cuando el usuario selecciona un miembro
  function actualizarPagadoPor(evento) {
    setDatosGasto({ ...datosGasto, pagadoPor: evento.target.value });
  }

  // Función para actualizar la descripción cuando el usuario escribe
  function actualizarDescripcion(evento) {
    setDatosGasto({ ...datosGasto, descripcion: evento.target.value });
  }

  // Función para actualizar la categoría cuando el usuario selecciona una categoría
  function actualizarCategoria(evento) {
    setDatosGasto({ ...datosGasto, categoria: evento.target.value });
  }

  // Función para actualizar el campo de fecha cuando el usuario selecciona una fecha
  function actualizarFecha(evento) {
    setDatosGasto({ ...datosGasto, fecha: evento.target.value });
  }

  // Función para evitar que al hacer click dentro del modal se cierre
  function detenerPropagacion(evento) {
    evento.stopPropagation();
  }

  // Función para manejar el envío del formulario
  function enviarFormulario(evento) {
    evento.preventDefault();
    // Si no hay concepto, o no hay importe, o no es positivo, o no hay pagadoPor, no hago nada
    if (!datosGasto.concepto.trim() || !datosGasto.importe || Number(datosGasto.importe) <= 0 || !datosGasto.pagadoPor) {
      return;
    }
    // Si todo es correcto, creo un objeto con toda la información del gasto
    const gastoCompleto = { ...datosGasto, numParticipantes: seleccionados.size, participantes: [...seleccionados] };
    guardarGasto(gastoCompleto);
    cerrarModal();
  }

  {/* Modal de nuevo gasto */}
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={cerrarModal}>

      {/* Contenedor principal del modal */}
      <div className="w-full max-w-md rounded-2xl flex flex-col bg-(--fondo-principal) shadow-xl max-h-[90vh] overflow-y-auto" onClick={detenerPropagacion}>

        {/* Cabecera con título y botón de cerrar */}
        <div className="flex items-center justify-between px-6 pt-6 pb-5">
          <h3 className="text-base font-semibold font-montserrat text-(--texto-base)">
            Nuevo gasto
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

        {/* Formulario para crear el nuevo gasto */}
        <form onSubmit={enviarFormulario} className="px-6 py-5 flex flex-col gap-4">

          {/* Concepto del gasto */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium font-montserrat text-(--texto-base)">Concepto</label>
            <input type="text" value={datosGasto.concepto} onChange={actualizarConcepto} placeholder="Ej: Factura de luz" required
              className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5"/>
          </div>

          {/* Importe y pagado por */}
          <div className="grid grid-cols-2 gap-3">

            {/* Importe del gasto */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Importe (€)</label>
              <div className="relative">
                {/* Símbolo de euro a la izquierda del input */}
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-montserrat text-(--texto-terciario)">€</span>
                <input type="number" value={datosGasto.importe} onChange={actualizarImporte} placeholder="0.00" step="0.01" min="0.01" required
                  className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none pl-7 pr-3.5 py-2.5"/>
              </div>
            </div>

            {/* Selector del miembro que ha pagado el gasto */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Pagado por</label>
              <div className="relative">
                <select value={datosGasto.pagadoPor} onChange={actualizarPagadoPor} required
                  className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 pr-8 appearance-none cursor-pointer">
                  <option value="">Seleccionar</option>
                  {/* Recorro la lista de miembros y creo una opción para cada uno */}
                  {listaMiembros.map(miembro => <option key={miembro.id} value={miembro.id}>{miembro.nombre}</option>)}
                </select>

                {/* Flecha del select */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--texto-terciario)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Descripción del gasto */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium font-montserrat text-(--texto-base)">Descripción <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
            <textarea value={datosGasto.descripcion} onChange={actualizarDescripcion} placeholder="Añade más detalles..." rows={3}
              className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 resize-none"/>
          </div>

          {/* Dividir entre y categoría */}
          <div className="grid grid-cols-2 gap-3">

            {/* Selector de miembros para dividir el gasto */}
            {listaMiembros.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium font-montserrat text-(--texto-base)">Dividir entre</label>
                  {/* Si hay un importe y hay miembros seleccionados, muestro el importe por persona */}
                  {datosGasto.importe && (
                    <span className="text-xs font-montserrat text-(--texto-terciario)">
                      {formatearImportePorPersona(datosGasto.importe, seleccionados.size)}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  {/* Recorro la lista de miembros y creo un botón para cada uno que permita seleccionarlos o deseleccionarlos para dividir el gasto entre ellos */}
                  {listaMiembros.map(miembro => {
                    {/* Si el miembro está seleccionado, se mostrarán unos estilos, si no, otros */}
                    const activo = seleccionados.has(miembro.id);
                    return (
                      <button key={miembro.id} type="button" onClick={alternarSeleccion(miembro.id)}
                        className="flex items-center gap-2.5 cursor-pointer group">
                        <span className={`w-4 h-4 shrink-0 flex items-center justify-center rounded-sm border-2 transition-colors
                          ${activo ? 'border-(--marca-principal) bg-(--marca-principal)' : 'border-(--borde-base) bg-transparent'}`}>
                          {activo && (
                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </span>
                        <span className={`text-sm font-montserrat ${activo ? 'text-(--texto-base)' : 'text-(--texto-terciario)'}`}>
                          {miembro.nombre}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selector de la categoría del gasto */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium font-montserrat text-(--texto-base)">Categoría <span className="text-(--texto-terciario) font-normal">(opcional)</span></label>
              <div className="relative">
                <select value={datosGasto.categoria} onChange={actualizarCategoria}
                  className="w-full bg-(--fondo-principal) text-(--texto-base) text-sm font-montserrat border border-(--borde-base) focus:border-(--marca-principal) rounded-xl outline-none px-3.5 py-2.5 pr-8 appearance-none cursor-pointer">
                  <option value="">Seleccionar</option>
                  {/* Recorro el array de categorías y creo una opción para cada una */}
                  {CATEGORIAS_GASTO.map(categoria => <option key={categoria} value={categoria}>{categoria}</option>)}
                </select>

                {/* Flecha del select */}
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--texto-terciario)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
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
              <input type="date" value={datosGasto.fecha} onChange={actualizarFecha}
                className="flex-1 w-full bg-(--fondo-principal) font-montserrat text-sm pl-9 pr-3.5 py-2.5 outline-none border-none cursor-pointer"
                style={{ color: datosGasto.fecha ? 'var(--texto-base)' : 'var(--texto-terciario)' }}
              />
            </div>
          </div>

          {/* Botones para cancelar o crear el gasto */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button type="button" onClick={cerrarModal} className="px-5 py-2.5 text-sm font-medium font-montserrat rounded-xl cursor-pointer text-(--texto-base)">
              Cancelar
            </button>

            <button type="submit" className="px-5 py-2.5 text-sm font-semibold font-montserrat rounded-xl cursor-pointer bg-(--marca-principal) text-white">
              Añadir gasto
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}