/* ConfigPiso.jsx: Página para que el usuario cree un piso nuevo o se una a uno existente con código de invitación */
import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FormConfigPiso } from '../../componentes/autenticacion/FormConfigPiso.jsx'
import { ModalEliminadoDePiso } from '../../componentes/autenticacion/ModalEliminadoDePiso.jsx'
import { ModalPisoAbandonado } from '../../componentes/panel/perfil/ModalPisoAbandonado.jsx'
import { useModalesConfigPiso } from '../../hooks/autenticacion/useModalesConfigPiso.js'
import logo from '../../recursos/iconos/logo.svg'
import video from '../../recursos/videos/video-panel.mp4'

export function ConfigPiso() {

  // Hook para obtener la ruta actual
  const localizacion = useLocation();

  // Obtengo el state, contiene información sobre el piso eliminado o abandonado
  const { state } = localizacion;

  // Hook para redirigir a otra página, lo usaré para limpiar el state
  const navegar = useNavigate();

  // Obtengo del hook useModalesConfigPiso toda la información y funciones necesarias
  const { nombrePisoEliminado, nombrePisoAbandonado, nombrePisoEliminadoAdmin, nombrePisoBorradoPorAdmin,
    cerrarModalEliminadoDePiso, cerrarModalPisoAbandonado, cerrarModalPisoEliminadoPorAdmin, cerrarModalPisoBorradoPorAdmin } = useModalesConfigPiso();

  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Configura tu piso - Convive'

    // Limpio el state para que no se muestren los modales al recargar la página
    if (state) {
      navegar(localizacion.pathname, { replace: true, state: null })
    }
  }, []);

  return (
    <div className="min-h-screen flex bg-(--fondo-principal)">

      {/* Modal que se muestra si el usuario ha sido eliminado de un piso */ }
      {nombrePisoEliminado && (
        <ModalEliminadoDePiso nombrePiso={nombrePisoEliminado} cerrar={cerrarModalEliminadoDePiso} />
      )}

      {/* Modal que se muestra si el usuario ha abandonado un piso */ }
      {nombrePisoAbandonado && (
        <ModalPisoAbandonado nombrePiso={nombrePisoAbandonado} configurar={cerrarModalPisoAbandonado} titulo="Has abandonado el piso" descripcion="Ya no tienes acceso a los gastos, tareas y lista de la compra compartidos." />
      )}

      {/* Modal que se muestra si el admin (usuario actual) ha eliminado el piso */ }
      {nombrePisoEliminadoAdmin && (
        <ModalPisoAbandonado nombrePiso={nombrePisoEliminadoAdmin} configurar={cerrarModalPisoEliminadoPorAdmin} titulo="Has eliminado el piso" descripcion="El piso y todos sus datos han sido eliminados permanentemente." />
      )}

      {/* Modal que se muestra si el administrador ha eliminado el piso al que pertenecía el usuario */ }
      {nombrePisoBorradoPorAdmin && (
        <ModalPisoAbandonado nombrePiso={nombrePisoBorradoPorAdmin} configurar={cerrarModalPisoBorradoPorAdmin} titulo="El administrador ha eliminado el piso" descripcion="El administrador ha eliminado el piso. Ya no tienes acceso a los gastos, tareas y lista de la compra compartidos." />
      )}

      {/* Formulario, al lado izquierdo */}
      <div className="flex-1 flex flex-col px-4 lg:px-12 pt-6">

        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="Logo Convive" className="w-20 h-auto block" />
        </Link>

        <div className="flex flex-col justify-center flex-1">

          {/* Contenido principal */}
          <div className="flex flex-col max-w-100 w-full mx-auto">

            {/* Cabecera */}
            <div className="mb-8">
              <h1 className="font-gelica font-light text-3xl text-(--texto-base) leading-tight mb-2">
                ¿Cómo quieres empezar?
              </h1>
              <p className="text-sm text-(--texto-secundario) font-normal leading-relaxed">
                Crea un piso nuevo o únete al de tus compañeros con un código de invitación.
              </p>
            </div>

            {/* Formulario */}
            <FormConfigPiso />

          </div>

        </div>

      </div>

      {/* Video del panel, solo visible en pantallas grandes */}
      <div className="hidden lg:flex lg:w-1/2 bg-(--fondo-secundario) rounded-l-3xl my-4 items-center justify-center p-10">
        <div className="w-full rounded-2xl overflow-hidden shadow-lg shadow-black/20">
          <video src={video} autoPlay muted loop playsInline className="w-full h-auto block" />
        </div>
      </div>

    </div>
  );
}
