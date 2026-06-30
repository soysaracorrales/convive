/* TarjetaProducto.jsx: Tarjeta individual que muestra la información de un producto de la lista de la compra, 
con opciones para marcar como comprado o eliminar */
import { useState } from 'react'
import { fechaLimiteTarjeta } from '../../../utilidades/fechaLimiteTarjeta.js'
import { ModalEliminarProducto } from './ModalEliminarProducto.jsx'

// Objeto para asignar colores según la prioridad del producto
const PRIORIDAD_CLASES = {
  Alta: 'bg-red-100 text-red-700',
  Media: 'bg-orange-100 text-orange-700',
  Baja: 'bg-green-100 text-green-700',
}

// Objeto para asignar colores según la categoría del producto
const CATEGORIA_CLASES = {
  'Lácteos': 'bg-blue-100 text-blue-700',
  'Limpieza': 'bg-purple-100 text-purple-700',
  'Frutas': 'bg-green-100 text-green-700',
  'Verduras': 'bg-emerald-100 text-emerald-700',
  'Carnes': 'bg-red-100 text-red-700',
  'Panadería': 'bg-yellow-100 text-yellow-700',
  'Bebidas': 'bg-cyan-100 text-cyan-700',
  'Congelados': 'bg-indigo-100 text-indigo-700',
  'Higiene': 'bg-pink-100 text-pink-700',
  'Otros': 'bg-stone-100 text-stone-600',
}

// Tarjeta individual de producto
export function TarjetaProducto({ producto, completar, eliminar }) {
  // Estado para controlar si el modal de eliminación está abierto o cerrado
  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false);

  // Obtengo el color según la prioridad del producto
  const prioridadClase = PRIORIDAD_CLASES[producto.prioridad] || PRIORIDAD_CLASES.Media;

  // Obtengo el color según la categoría del producto
  const categoriaClase = CATEGORIA_CLASES[producto.categoria] || CATEGORIA_CLASES['Otros'];

  // Obtengo la fecha actual para comparar con la fecha límite del producto y mostrar si vence hoy o está retrasado
  const hoy = new Date().toISOString().split('T')[0];
  const productoVenceHoy = !producto.comprado && producto.fechaLimite === hoy;
  const productoRetrasado = !producto.comprado && producto.fechaLimite && producto.fechaLimite < hoy;

  // Función para marcar un producto como comprado o pendiente
  function completarProducto() {
    completar(producto.id);
  }

  // Función para confirmar la eliminación del producto desde el modal
  function confirmarEliminar() {
    eliminar(producto.id);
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

{/* Tarjeta individual de producto */}
  return (
    <>
      {/* Modal de confirmación para eliminar el producto */}
      {modalEliminarAbierto && (
        <ModalEliminarProducto producto={producto} eliminarProducto={confirmarEliminar} cancelar={cancelarEliminar} />
      )}

      {/* Si el producto está comprado, usa un color de fondo, si no, otro color */}
      <div className={`rounded-2xl border border-(--borde-base) relative transition-colors ${producto.comprado ? 'bg-(--fondo-principal)' : 'bg-(--fondo-terciario)'}`}>

        {/* Cabecera */}
        <div className="flex items-start gap-3 px-5 pt-4 pb-3">

          {/* Checkbox para marcar como comprado */}
          <button onClick={completarProducto}
            className={`mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center cursor-pointer border-2 rounded-[5px] transition-colors
            ${producto.comprado ? 'border-(--marca-principal) bg-(--marca-principal)' : 'border-(--borde-base) bg-transparent'}`}>

            {/* Si está comprado, se muestra un check, si no, nada */}
            {producto.comprado && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>

          {/* Nombre y descripción */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">

              {/* Si está comprado, se muestra con un color, si no, con otro color */}
              <p className={`text-sm font-semibold font-montserrat leading-snug ${producto.comprado ? 'line-through text-(--texto-terciario)' : 'text-(--texto-base)'}`}>
                {producto.nombre}
              </p>

              {/* Si el producto está comprado, se muestra una etiqueta de "Comprado" */}
              {producto.comprado && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                  Comprado
                </span>
              )}

              {/* Si el producto vence hoy, se muestra una etiqueta de "Para hoy" */}
              {productoVenceHoy && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                  Para hoy
                </span>
              )}

              {/* Si el producto está retrasado, se muestra una etiqueta de "Retrasado" */}
              {productoRetrasado && (
                <span className="text-[10px] font-semibold font-montserrat px-2 py-0.5 rounded-full bg-red-100 text-(--marca-principal)">
                  Retrasado
                </span>
              )}
            </div>

            {/* Descripción del producto */}
            {producto.descripcion && (
              <p className="text-xs font-montserrat mt-0.5 text-(--texto-terciario)">
                {producto.descripcion}
              </p>
            )}
          </div>

          {/* Botón de eliminar un producto */}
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

        {/* Pie de la tarjeta, con información sobre quién añadió el producto, la categoría, cantidad y fecha límite */}
        <div className="flex items-center gap-3 px-5 py-3 flex-wrap">

          {/* Añadido por */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Añadido por</span>
            <div className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center bg-(--marca-principal)">
              <span className="text-white font-bold font-montserrat text-[8px]">{producto.añadidoPor?.charAt(0).toUpperCase() ?? '?'}</span>
            </div>
            {/* Si está comprado, se muestra con un color, si no, con el color normal */}
            <span className={`text-xs font-montserrat font-semibold ${producto.comprado ? 'text-(--texto-terciario)' : 'text-(--texto-base)'}`}>{producto.añadidoPor}</span>
          </div>

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Categoría del producto */}
          {producto.categoria ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Categoría</span>
              {/* Según la categoría del producto, se muestra con un color u otro */}
              <span className={`text-xs font-semibold font-montserrat px-2 py-0.5 rounded-full ${categoriaClase}`}>
                {producto.categoria}
              </span>
            </div>
          ) : (
            /* Si no tiene categoría, se muestra "Sin categoría" */
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Sin categoría</span>
          )}

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Cantidad */}
          {producto.cantidad ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Cantidad</span>
              {/* Si el producto está comprado, se muestra con un color, si no, con el color normal */}
              <span className={`text-xs font-montserrat font-semibold ${producto.comprado ? 'text-(--texto-terciario)' : 'text-(--texto-base)'}`}>
                {producto.cantidad}
              </span>
            </div>
          ) : (
            /* Si no tiene cantidad, se muestra "Sin cantidad" */
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Sin cantidad</span>
          )}

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Fecha límite */}
          {producto.fechaLimite ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Fecha límite</span>
              {/* Icono de fecha límite */}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              /* Si está retrasado, se muestra el icono en rojo, si no, con otro */
              className={productoRetrasado ? 'text-(--marca-principal)' : 'text-(--texto-terciario)'}>
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>

              {/* Si está comprado, se muestra con un color, si no, con otro. Si está retrasado, se muestra en rojo */}
              <span className={`text-xs font-montserrat font-semibold ${producto.comprado ? 'text-(--texto-terciario)' : productoRetrasado ? 'text-(--marca-principal)' : 'text-(--texto-base)'}`}>
                {fechaLimiteTarjeta(producto.fechaLimite)}
              </span>
            </div>
          ) : (
            /* Si no tiene fecha límite, se muestra "Sin fecha límite" */
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Sin fecha límite</span>
          )}

          {/* Separador */}
          <div className="w-px h-3 bg-(--borde-base)" />

          {/* Prioridad */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-montserrat font-medium uppercase tracking-wide text-(--texto-terciario)">Prioridad</span>
            {/* Según la prioridad del producto, se muestra con un color u otro */}
            <span className={`text-xs font-semibold font-montserrat px-2 py-0.5 rounded-full ${prioridadClase}`}>
              {producto.prioridad}
            </span>
          </div>

        </div>
      </div>
    </>
  )
}
