/* FormConfigPiso.jsx: Pantalla para crear un piso nuevo o unirse a uno existente con un código de invitación.
Si el usuario crea un piso, se muestra el código para compartirlo. Si introduce un código, se intenta acceder al piso */
import { useNavigate } from 'react-router-dom'
import { useConfigPiso } from '../../hooks/autenticacion/useConfigPiso.js'
import { ModalPisoUnido } from './ModalPisoUnido.jsx'
import { ModalPisoCreado } from './ModalPisoCreado.jsx'

export function FormConfigPiso() {
  // Obtengo del hook useConfigPiso toda la información y funciones necesarias
  const { codigoInvitacion, setCodigoInvitacion, nombrePiso, setNombrePiso, ubicacionPiso, setUbicacionPiso,
    mensajeError, cargandoCrear, cargandoUnirse, pisoCreado, pisoUnido, crearPiso, unirseConCodigo } = useConfigPiso();

  // Hook para redirigir a otra página
  const navegar = useNavigate();

  // Función para navegar al panel principal
  function irAlPanel() {
    navegar('/panel');
  }

  // Función para actualizar el código de invitación cuando el usuario escribe en el campo
  function actualizarCodigo(e) {
    setCodigoInvitacion(e.target.value.toUpperCase());
  }

  // Función para actualizar el nombre del piso cuando el usuario escribe en el campo
  function actualizarNombrePiso(e) {
    setNombrePiso(e.target.value);
  }

  // Función para actualizar la ubicación del piso cuando el usuario escribe en el campo
  function actualizarUbicacion(e) {
    setUbicacionPiso(e.target.value);
  }

  {/* Opciones para crear un piso o unirse a uno existente */}
  return (
    <div className="flex flex-col gap-6 w-full">

      {/* Modal con el código de invitación al crear un piso */}
      {pisoCreado && (
        <ModalPisoCreado pisoCreado={pisoCreado} irAlPanel={irAlPanel} />
      )}

      {/* Modal que se muestra cuando el usuario se une a un piso existente */}
      {pisoUnido && <ModalPisoUnido nombrePiso={pisoUnido} />}

      {/* Campos de nombre y ubicación del piso */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="nombrePiso" className="text-sm font-medium text-(--texto-base)">
            Nombre del piso
          </label>
          <input id="nombrePiso" type="text" placeholder="Ej: Piso de las Flores" maxLength={60} value={nombrePiso} onChange={actualizarNombrePiso}
            className="px-4 py-2 rounded-xl border border-(--borde-base) bg-(--fondo-terciario) text-(--texto-base) placeholder:text-(--texto-sutil) text-sm outline-none focus:border-(--marca-principal) transition-colors duration-150" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ubicacionPiso" className="text-sm font-medium text-(--texto-base)">
            Ubicación
          </label>
          <input id="ubicacionPiso" type="text" placeholder="Ej: Calle Mayor 10, Madrid" maxLength={100} value={ubicacionPiso} onChange={actualizarUbicacion}
            className="px-4 py-2 rounded-xl border border-(--borde-base) bg-(--fondo-terciario) text-(--texto-base) placeholder:text-(--texto-sutil) text-sm outline-none focus:border-(--marca-principal) transition-colors duration-150" />
        </div>
      </div>

      {/* Botón para crear un nuevo piso */}
      {/* Si está cargando, el botón se deshabilita y muestra "Creando mi piso..." */}
      <button type="button" onClick={crearPiso}
        disabled={cargandoCrear}
        className="w-full bg-(--marca-principal) text-(--texto-inverso) font-medium text-sm py-3.5 rounded-xl hover:opacity-[0.88] hover:-translate-y-px transition-all duration-150 cursor-pointer mt-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0">
        {cargandoCrear ? 'Creando mi piso...' : 'Crear mi piso'}
      </button>

      {/* Separador entre las dos opciones */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-(--borde-base)" />
        <span className="text-xs text-(--texto-sutil)">o</span>
        <div className="flex-1 h-px bg-(--borde-base)" />
      </div>

      {/* Formulario para unirse a un piso con código de invitación */}
      <form onSubmit={unirseConCodigo} className="flex flex-col gap-1.5">
        <label htmlFor="codigo" className="text-sm font-medium text-(--texto-base)">
          Código de invitación
        </label>
        <div className="flex gap-2">
          <input id="codigo" type="text" placeholder="A3F9B2" maxLength={6} required value={codigoInvitacion} onChange={actualizarCodigo}
            className="flex-1 px-4 py-2 rounded-xl border border-(--borde-base) bg-(--fondo-terciario) text-(--texto-base) placeholder:text-(--texto-sutil) text-sm outline-none focus:border-(--marca-principal) transition-colors duration-150 tracking-widest uppercase"/>

          {/* Botón para unirse al piso con el código introducido */}
          {/* Si está cargando, el botón se deshabilita y muestra "Uniéndome al piso..." */}
          <button type="submit" disabled={cargandoUnirse}
            className="px-5 border border-(--borde-base) bg-(--fondo-secundario) text-(--texto-base) font-medium text-sm rounded-xl hover:bg-(--borde-base) transition-colors duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shrink-0">
            {cargandoUnirse ? 'Uniéndome al piso...' : 'Unirme al piso'}
          </button>
        </div>
      </form>

      {/* Si hay un mensaje de error, se muestra debajo del formulario */}
      {mensajeError && (
        <p className="text-sm text-(--marca-principal) font-medium text-center -mt-2">{mensajeError}</p>
      )}

    </div>
  )
}
