/* TarjetaDatosDePiso.jsx: Tarjeta que muestra los datos del piso y el código de invitación,
con opción para copiarlo al portapapeles si el usuario es administrador */
import { useState } from 'react'

// Tarjeta de datos del piso
export function TarjetaDatosDePiso({ piso }) {
  // Estado para controlar si el código acaba de copiarse al portapapeles
  const [copiado, setCopiado] = useState(false);

  // Si el usuario es administrador, muestro el código, si no, puntos para ocultarlo
  const codigoInvitacion = piso.esAdmin ? piso.codigo_invitacion : '••••••';

  // Función para deshabilitar el botón de copiar si no es administrador o si no hay código de invitación
  function sinCodigo() {
    return !piso.codigo_invitacion;
  }

  // Función para copiar el código de invitación al portapapeles
  function copiarCodigo() {
    // Si no hay código, no hace nada
    if (!piso.codigo_invitacion) {
      return;
    }
    // Copio el código al portapapeles y activo el estado de copiado durante 2 segundos (para mostrar el mensaje de "Copiado")
    navigator.clipboard.writeText(piso.codigo_invitacion).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    });
  }

{/* Tarjeta de datos del piso */}
  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-6 flex flex-col gap-5">

      {/* Título con icono */}
      <div className="flex items-center gap-3">
        <span className="text-(--marca-principal)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </span>
        <h2 className="text-base font-semibold font-montserrat text-(--texto-base)">Datos del piso</h2>
      </div>

      {/* Nombre del piso */}
      <div className="flex items-center gap-3">
        <span className="text-(--texto-terciario) shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </span>
        <div className="flex flex-col gap-0.5 min-w-0">
          <p className="text-xs font-medium font-montserrat text-(--texto-terciario)">Nombre</p>
          <p className="text-sm font-montserrat text-(--texto-base) truncate">{piso.nombre || <span className="text-(--texto-terciario) italic">Sin nombre</span>}</p>
        </div>
      </div>

      {/* Ubicación del piso */}
      <div className="flex items-center gap-3">
        <span className="text-(--texto-terciario) shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </span>
        <div className="flex flex-col gap-0.5 min-w-0">
          <p className="text-xs font-medium font-montserrat text-(--texto-terciario)">Ubicación</p>
          <p className="text-sm font-montserrat text-(--texto-base) truncate">{piso.ubicacion || <span className="text-(--texto-terciario) italic">Sin ubicación</span>}</p>
        </div>
      </div>

      {/* Código de invitación */}
      <div className="flex flex-col gap-2">
        {/* Si el usuario es administrador, muestro un aviso para compartir el código con los compañeros */}
        {piso.esAdmin && (
          <p className="text-xs font-montserrat text-(--texto-secundario) leading-relaxed">
            Comparte este código con tus compañeros para que se unan a tu piso.
          </p>
        )}

        {/* Si el usuario no es administrador, muestro un aviso de que solo el administrador puede ver y compartir el código */}
        {!piso.esAdmin && (
          <p className="text-xs font-montserrat text-(--texto-terciario) bg-(--fondo-secundario) rounded-xl px-3 py-2">Solo el administrador del piso puede ver y compartir el código.</p>
        )}

        {/* Código de invitación y botón para copiarlo */}
        <div className="flex items-center gap-3 mt-1">

          {/* Caja que muestra el código o los puntos ocultos */}
          <div className="flex-1 bg-(--fondo-secundario) border border-(--borde-base) rounded-xl px-4 py-3">
            <span className="text-base font-semibold font-montserrat tracking-widest text-(--texto-base)">
              {codigoInvitacion}
            </span>
          </div>

          {/* Botón para copiar el código, solo es visible para el administrador */}
          {piso.esAdmin && (
            <button onClick={copiarCodigo} disabled={sinCodigo()}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium font-montserrat transition-all duration-200 cursor-pointer bg-(--marca-principal) text-(--texto-inverso) hover:opacity-85 disabled:opacity-40 disabled:cursor-not-allowed shrink-0">

              {/* Si ya está copiado, muestro un check y el texto "Copiado", si no, el icono de copiar y el texto "Copiar" */}
              {copiado ? (
                <>
                  {/* Icono de check */}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Copiado
                </>
              ) : (
                <>
                  {/* Icono de copiar */}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                  </svg>
                  Copiar
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
