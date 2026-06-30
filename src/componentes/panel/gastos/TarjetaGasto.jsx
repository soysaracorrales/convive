/* TarjetaGasto.jsx: Tarjeta individual que muestra la información de un gasto, 
con opciones para marcar como pagado o eliminar */
import { useState } from 'react'
import { fechaLimiteTarjeta } from '../../../utilidades/fechaLimiteTarjeta.js'
import { formatearImporte } from '../../../utilidades/formatearImporte.js'
import { ModalEliminarGasto } from './ModalEliminarGasto.jsx'

// Objeto para asignar colores según la categoría del gasto
const CATEGORIA_CLASES = {
  'Alquiler': 'bg-purple-100 text-purple-700',
  'Electricidad': 'bg-yellow-100 text-yellow-700',
  'Agua': 'bg-blue-100 text-blue-700',
  'Internet': 'bg-cyan-100 text-cyan-700',
  'Limpieza': 'bg-green-100 text-green-700',
  'Alimentación': 'bg-orange-100 text-orange-700',
  'Ocio': 'bg-pink-100 text-pink-700',
  'Transporte': 'bg-indigo-100 text-indigo-700',
  'Otros': 'bg-stone-100 text-stone-600',
}

/* Función para obtener la lista de personas que deben pagar el gasto, 
filtrando según los participantes si se especifican, o mostrando a todos excepto el pagador si no se especifican participantes */
function obtenerDeudores(gasto, companeros) {
  return gasto.participantes
    ? companeros.filter(companero => gasto.participantes.includes(companero.id) && companero.nombre !== gasto.pagadoPor)
    : companeros.filter(companero => companero.nombre !== gasto.pagadoPor);
}

/* Función para formatear el importe que corresponde pagar a cada persona, 
dividiendo el importe total entre el número de participantes y formateándolo */
function formatearImportePorPersona(importe, numParticipantes) {
  const importePorPersona = Number(importe) / numParticipantes;
  return formatearImporte(importePorPersona);
}

// Tarjeta individual de gasto
export function TarjetaGasto({ gasto, pagar, pagarPersona, eliminar, companeros = [], usuarioId }) {
  // Estado para controlar si el modal de eliminación está abierto o cerrado
  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false);

  // Obtengo el color según la categoría del gasto
  const categoriaClase = CATEGORIA_CLASES[gasto.categoria] || CATEGORIA_CLASES['Otros'];

  // Obtengo la lista de personas que deben pagar el gasto
  const deudores = obtenerDeudores(gasto, companeros);

  // Obtengo la fecha actual para comparar con la fecha límite del gasto y mostrar si vence hoy o está retrasado
  const hoy = new Date().toISOString().split('T')[0];
  const gastoVenceHoy = !gasto.pagado && gasto.fecha === hoy;
  const gastoRetrasado = !gasto.pagado && gasto.fecha && gasto.fecha < hoy;

  // Indica si el usuario actual debe pagar el gasto
  const soyDeudor = deudores.some(deudor => deudor.id === usuarioId);

  // Indica si el usuario actual ya ha marcado su parte como pagada
  const yoPague = gasto.pagadosPor?.includes(usuarioId);

  // Función para marcar el gasto completo como pagado o pendiente
  function pagarGasto() {
    pagar(gasto.id);
  }

  // Función para confirmar la eliminación del gasto desde el modal
  function confirmarEliminar() {
    eliminar(gasto.id);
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

  /* Función para que el usuario marque su parte del gasto como pagada, 
  y si con eso se completa el pago de todos, marcar el gasto completo como pagado */
  function marcarMiPartePagada() {
    pagarPersona(gasto.id, usuarioId);
    if (!yoPague) {
      const pagadosTrasMi = [...(gasto.pagadosPor ?? []), usuarioId];
      const todosHanPagado = deudores.every(deudor => pagadosTrasMi.includes(deudor.id));
      if (todosHanPagado && !gasto.pagado) {
        pagar(gasto.id);
      }
    } else {
      if (gasto.pagado) {
        pagar(gasto.id);
      }
    }
  }

{/* Tarjeta individual de gasto */}
  return (
    <>
      {/* Modal de confirmación para eliminar el gasto */}
      {modalEliminarAbierto && (
        <ModalEliminarGasto gasto={gasto} eliminarGasto={confirmarEliminar} cancelar={cancelarEliminar} />
      )}

      {/* Si el gasto está pagado, se muestra con un fondo, si no, con otro */}
      <div className={`rounded-2xl border border-(--borde-base) relative transition-colors ${gasto.pagado ? 'bg-(--fondo-principal)' : 'bg-(--fondo-terciario)'}`}>

        {/* Cabecera */}
        <div className="flex items-start gap-3 px-5 pt-4 pb-3">

          {/* Checkbox para marcar el gasto como pagado */}
          <button onClick={pagarGasto}
            className={`mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center cursor-pointer border-2 rounded-[5px] transition-colors
            ${gasto.pagado ? 'border-(--marca-principal) bg-(--marca-principal)' : 'border-(--borde-base) bg-transparent'}`}>

            {/* Si está pagado, se muestra un check, si no, nada */}
            {gasto.pagado && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>

          {/* Concepto y descripción */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">

              {/* Si el gasto está pagado, se muestra con un tachado y otro color */}
              <p className={`text-sm font-semibold font-montserrat leading-snug ${gasto.pagado ? 'line-through text-(--texto-terciario)' : 'text-(--texto-base)'}`}>
                {gasto.concepto}
              </p>

              {/* Si el gasto está pagado, se muestra una etiqueta de "Pagado por todos" */}
              {gasto.pagado && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                  Pagado por todos
                </span>
              )}

              {/* Si el gasto vence hoy, se muestra una etiqueta de "Para hoy" */}
              {gastoVenceHoy && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                  Para hoy
                </span>
              )}

              {/* Si el gasto está retrasado, se muestra una etiqueta de "Retrasado" */}
              {gastoRetrasado && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-red-100 text-(--marca-principal)">
                  Retrasado
                </span>
              )}
            </div>

            {/* Descripción del gasto */}
            {gasto.descripcion && (
              <p className="text-xs font-montserrat mt-0.5 text-(--texto-terciario)">
                {gasto.descripcion}
              </p>
            )}
          </div>

          {/* Importe total del gasto */}
          <span className={`text-base font-semibold font-montserrat shrink-0 mr-1 ${gasto.pagado ? 'text-(--texto-terciario)' : 'text-(--texto-base)'}`}>
            {formatearImporte(gasto.importe)}
          </span>

          {/* Botón de eliminar el gasto */}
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

        {/* Pie de la tarjeta con información sobre quién pagó, categoría, fecha límite y participantes */}
        <div className="flex items-center gap-3 px-5 py-3 flex-wrap">

          {/* Pagado por */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Pagado por</span>
            <div className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center bg-(--marca-principal)">
              <span className="text-white font-bold font-montserrat text-[9px]">{gasto.pagadoPor?.charAt(0).toUpperCase()}</span>
            </div>
            <span className={`text-xs font-montserrat font-semibold ${gasto.pagado ? 'text-(--texto-terciario)' : 'text-(--texto-base)'}`}>{gasto.pagadoPor}</span>
          </div>

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Categoría del gasto */}
          {gasto.categoria ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Categoría</span>
              {/* Según la categoría del gasto, se muestra con un color u otro */}
              <span className={`text-xs font-semibold font-montserrat px-2 py-0.5 rounded-full ${categoriaClase}`}>
                {gasto.categoria}
              </span>
            </div>
          ) : (
            /* Si no tiene categoría, se muestra "Sin categoría" */
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Sin categoría</span>
          )}

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Fecha límite */}
          {gasto.fecha ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Fecha límite</span>
              {/* Icono de calendario: rojo si el gasto está retrasado */}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className={gastoRetrasado ? 'text-(--marca-principal)' : 'text-(--texto-terciario)'}>
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>

              {/* Si está pagado, se muestra con un color, si no, con otro. Si está retrasado, se muestra en rojo */}
              <span className={`text-xs font-montserrat font-semibold ${gasto.pagado ? 'text-(--texto-terciario)' : gastoRetrasado ? 'text-(--marca-principal)' : 'text-(--texto-base)'}`}>
                {fechaLimiteTarjeta(gasto.fecha)}
              </span>
            </div>
          ) : (
             /* Si no tiene fecha límite, se muestra "Sin fecha límite" */
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Sin fecha límite</span>
          )}

          {/* Lista de personas que deben pagar el gasto, mostrando si cada una ya ha pagado su parte o no, y el importe que corresponde pagar a cada persona */}
          {deudores.length > 0 && (
            <>
              <div className="w-px h-3 bg-(--borde-base)" />
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Deben pagar</span>
                {/* Recorro la lista de deudores y muestro su nombre, aplicando un estilo si ya han pagado su parte o no */}
                {deudores.map((deudor, i) => {
                  const haPagado = gasto.pagadosPor?.includes(deudor.id);
                  return (
                    <span key={deudor.id} className={`text-xs font-semibold font-montserrat ${haPagado ? 'line-through text-(--texto-terciario)' : gasto.pagado ? 'text-(--texto-terciario)' : 'text-(--texto-base)'}`}>
                      {deudor.nombre}{i < deudores.length - 1 ? ',' : ''}
                    </span>
                  );
                })}
                <span className="text-(--texto-terciario) text-xs font-montserrat">-</span>
                {/* Muestro el importe que corresponde pagar a cada persona, formateado y dividido entre el número de compañeros */}
                <span className={`text-xs font-semibold font-montserrat ${gasto.pagado ? 'text-(--texto-terciario)' : 'text-(--texto-base)'}`}>
                  {formatearImportePorPersona(gasto.importe, gasto.numParticipantes > 0 ? gasto.numParticipantes : companeros.length || 1)} c/u
                </span>
              </div>

              {/* Botón para que el usuario actual marque su propia parte como pagada */}
              {/* Si el usuario actual es uno de los deudores, muestro un botón para que marque su parte como pagada, y si ya la ha marcado, para desmarcarla */}
              {soyDeudor && (
                <button onClick={marcarMiPartePagada}
                  className={`self-start flex items-center gap-1.5 text-xs font-semibold border rounded-full font-montserrat px-2 py-0.5 cursor-pointer transition-colors
                    ${yoPague
                      ? 'bg-green-100 text-green-700'
                      : 'border-(--marca-principal) text-(--marca-principal) bg-transparent hover:bg-(--marca-principal) hover:text-white'}`}>
                  {yoPague ? (
                    <>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Pagado
                    </>
                  ) : 'Marcar como pagado'}
                </button>
              )}
            </>
          )}

        </div>
      </div>

    </>
  )
}
