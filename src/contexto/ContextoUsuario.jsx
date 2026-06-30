/* ContextoUsuario: Contexto global para gestionar la sesión y los datos del usuario autenticado.
Carga el perfil, el piso y el rol del usuario desde la base de datos al iniciar la sesión */
import { createContext, useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../libreria/supabase.js'
import { ModalNuevoAdmin } from '../componentes/panel/perfil/ModalNuevoAdmin.jsx'
import { ModalAlguienSeFue } from '../componentes/panel/perfil/ModalAlguienSeFue.jsx'

/* Creo el contexto con los valores por defecto del usuario.
El contexto es como una "mochila" que guarda información y la comparte con todos los componentes */
const UsuarioContext = createContext({
  id: null,
  nombre: '',
  email: '',
  nombrePiso: '',
  ubicacionPiso: '',
  rol: '',
  cargando: true,
  setUsuario: () => {}
});

export function UsuarioProvider({ children }) {
  // Estado con los datos del usuario autenticado (nombre, email, piso, rol...)
  const [usuario, setUsuario] = useState({
    nombre: '',
    email: '',
    nombrePiso: '',
    ubicacionPiso: '',
    rol: ''
  });

  // Estado que indica si todavía estamos cargando los datos 
  const [cargando, setCargando] = useState(true);
  // Estado para saber si hay que mostrar el modal de "eres el nuevo administrador"
  const [mostrarModalNuevoAdmin, setMostrarModalNuevoAdmin] = useState(false);
  // Estado para saber si hay que mostrar el modal de "un compañero se fue del piso"
  const [mostrarModalAlguienSeFue, setMostrarModalAlguienSeFue] = useState(false);
  // Estado para guardar el nombre del compañero que abandonó el piso
  const [nombreAlguienSeFue, setNombreAlguienSeFue] = useState('');

  /* useRef guarda una lista de los miembros del piso con sus nombres.
  Lo uso para saber quién se fue sin tener que volver a consultar la base de datos en ese momento */
  const miembrosRef = useRef([]);

  // Hook para redirigir a otra página
  const navegar = useNavigate();

  // useEffect se ejecuta una sola vez cuando el componente aparece en pantalla por primera vez
  useEffect(() => {

    // Declaro estas variables aquí para poder limpiarlas cuando el componente se desmonte
    let cancelado = false;
    let alVolverALaVentana = null;
    let suscripcionRolUsuario = null;
    let suscripcionMiembrosPiso = null;

    /* ----- Función principal para cargar los datos del usuario al iniciar la sesión ----- */
    async function iniciarSesionUsuario() {
      try {

        // Obtengo el usuario autenticado
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosUsuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, mando a la página de acceso
        if (errorUsuario !== null) {
          navegar('/acceso');
          setCargando(false);
          return;
        }

        // Si el componente ya no está en pantalla, no hago nada
        if (cancelado) {
          return;
        }

        // Intento guardar el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosUsuario !== null && datosUsuario !== undefined) {
          usuarioAutenticado = datosUsuario.user;
        }

        // Si no hay ningún usuario conectado, redirijo a la página de acceso
        if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
          navegar('/acceso');
          setCargando(false);
          return;
        }

        // Consulto la base de datos para obtener el nombre del usuario
        const respuestaPerfil = await supabase
          .from('perfiles')
          .select('nombre')
          .eq('id', usuarioAutenticado.id)
          .single();

        const errorPerfil = respuestaPerfil.error;
        const perfilUsuario = respuestaPerfil.data;

        if (cancelado) {
          return;
        }

        // Si no existe el perfil del usuario, cierro sesión y mando a la página de acceso
        if (errorPerfil !== null || perfilUsuario === null || perfilUsuario === undefined) {
          await supabase.auth.signOut();
          navegar('/acceso');
          setCargando(false);
          return;
        }

        // Consulto si el usuario está en algún piso y cuál es su rol (admin o miembro)
        const respuestaMiembro = await supabase
          .from('miembros_piso')
          .select('id_usuario, id_piso, rol')
          .eq('id_usuario', usuarioAutenticado.id)
          .maybeSingle();

        const errorMiembro = respuestaMiembro.error;
        const miembroUsuario = respuestaMiembro.data;

        if (cancelado) {
          return;
        }

        // Si el usuario no pertenece a ningún piso, mando a la página de acceso
        if (errorMiembro !== null || miembroUsuario === null || miembroUsuario === undefined) {
          navegar('/acceso');
          setCargando(false);
          return;
        }

        // Consulto el nombre y la ubicación del piso al que pertenece el usuario
        const respuestaPiso = await supabase
          .from('pisos')
          .select('nombre, ubicacion')
          .eq('id', miembroUsuario.id_piso)
          .single();

        const errorPiso = respuestaPiso.error;
        const datosPiso = respuestaPiso.data;

        if (cancelado) {
          return;
        }

        // Si hubo un error al obtener el piso, mando a la página de acceso
        if (errorPiso !== null) {
          navegar('/acceso');
          setCargando(false);
          return;
        }

        // Evito que haya valores nulos o indefinidos guardando cadenas vacías en su lugar
        const nombreUsuario = perfilUsuario.nombre ?? '';
        const nombrePiso = datosPiso?.nombre ?? '';
        const ubicacionPiso = datosPiso?.ubicacion ?? '';
        const rolUsuario = miembroUsuario.rol ?? '';

        // Guardo todos los datos del usuario en el estado
        setUsuario({
          id: usuarioAutenticado.id,
          nombre: nombreUsuario,
          email: usuarioAutenticado.email,
          nombrePiso: nombrePiso,
          ubicacionPiso: ubicacionPiso,
          rol: rolUsuario,
        });

        setCargando(false);

        // Consulto el nombre de todos los miembros del piso para tenerlo guardado en la referencia
        const respuestaTodosMiembros = await supabase
          .from('miembros_piso')
          .select('id_usuario')
          .eq('id_piso', miembroUsuario.id_piso);

        const todosMiembros = respuestaTodosMiembros.data;

        // Si hay miembros en el piso, guardo sus nombres en la referencia
        if (todosMiembros !== null && todosMiembros !== undefined && todosMiembros.length > 0) {

          // Creo una lista con solo los ids de los miembros para poder buscar sus nombres
          const ids = [];
          for (let i = 0; i < todosMiembros.length; i++) {
            ids.push(todosMiembros[i].id_usuario);
          }

          // Consulto los nombres de todos esos ids en la tabla de perfiles
          const respuestaPerfiles = await supabase
            .from('perfiles')
            .select('id, nombre')
            .in('id', ids);

          const perfilesData = respuestaPerfiles.data;

          // Creo una lista combinando cada miembro con su nombre
          const miembrosConNombre = [];

          for (let i = 0; i < todosMiembros.length; i++) {
            // Busco el nombre de este miembro en la lista de perfiles
            let nombreMiembro = '';

            if (perfilesData !== null && perfilesData !== undefined) {
              for (let j = 0; j < perfilesData.length; j++) {
                if (perfilesData[j].id === todosMiembros[i].id_usuario) {
                  if (perfilesData[j].nombre !== null && perfilesData[j].nombre !== undefined) {
                    nombreMiembro = perfilesData[j].nombre;
                  }
                  break;
                }
              }
            }

            // Añado el miembro con su nombre a la lista
            miembrosConNombre.push({
              id_usuario: todosMiembros[i].id_usuario,
              nombre: nombreMiembro
            });
          }

          // Guardo la lista en la referencia para usarla cuando alguien se vaya
          miembrosRef.current = miembrosConNombre;
        }

        /* ----- Suscripción en tiempo real: detectar cuando alguien abandona el piso ----- */
        /* Esto es como estar escuchando en tiempo real si alguien se borra de la tabla miembros_piso */
        suscripcionMiembrosPiso = supabase
          .channel(`miembros-piso-${miembroUsuario.id_piso}`)
          .on(
            'postgres_changes',
            { event: 'DELETE', schema: 'public', table: 'miembros_piso' },
            function (payload) {
              // Obtengo el id del usuario que acaba de irse
              const idQueSeFue = payload.old.id_usuario;

              // Si no hay id, no hago nada
              if (idQueSeFue === null || idQueSeFue === undefined) {
                return;
              }

              // Si el que se fue soy yo mismo, no muestro el modal
              if (idQueSeFue === usuarioAutenticado.id) {
                return;
              }

              // Busco el nombre de esa persona en la lista de miembros que guardé antes
              let miembroQueSeFue = null;
              for (let i = 0; i < miembrosRef.current.length; i++) {
                if (miembrosRef.current[i].id_usuario === idQueSeFue) {
                  miembroQueSeFue = miembrosRef.current[i];
                  break;
                }
              }

              // Si no encuentro a esa persona en la lista, no hago nada
              if (miembroQueSeFue === null || miembroQueSeFue === undefined) {
                return;
              }

              // Guardo el nombre del compañero y muestro el modal de "alguien se fue"
              let nombreParaMostrar = 'Un compañero';
              if (miembroQueSeFue.nombre !== null && miembroQueSeFue.nombre !== '') {
                nombreParaMostrar = miembroQueSeFue.nombre;
              }
              setNombreAlguienSeFue(nombreParaMostrar);
              setMostrarModalAlguienSeFue(true);

              // Actualizo la lista de miembros quitando al que se fue
              const miembrosRestantes = [];
              for (let i = 0; i < miembrosRef.current.length; i++) {
                if (miembrosRef.current[i].id_usuario !== idQueSeFue) {
                  miembrosRestantes.push(miembrosRef.current[i]);
                }
              }
              miembrosRef.current = miembrosRestantes;
            }
          )
          .subscribe();

        /* ----- Suscripción en tiempo real: detectar si el usuario pasa a ser administrador ----- */
        suscripcionRolUsuario = supabase
          .channel(`rol-usuario-${usuarioAutenticado.id}`)
          .on(
            'postgres_changes',
            { event: 'UPDATE', schema: 'public', table: 'miembros_piso', filter: `id_usuario=eq.${usuarioAutenticado.id}` },
            function (payload) {
              // Compruebo si el nuevo rol es "admin"
              if (payload.new.rol === 'admin') {

                /* setUsuario puede recibir una función en lugar de un valor directo.
                Esa función recibe el estado anterior y devuelve el nuevo estado.
                Lo hago así para poder leer el rol anterior antes de cambiarlo */
                setUsuario(function (usuarioAnterior) {

                  // Si el usuario no era admin antes, muestro el modal de "eres el nuevo admin"
                  if (usuarioAnterior.rol !== 'admin') {
                    setMostrarModalNuevoAdmin(true);
                  }

                  // Devuelvo el usuario con todos sus datos igual, pero con el rol cambiado a "admin"
                  return {
                    id: usuarioAnterior.id,
                    nombre: usuarioAnterior.nombre,
                    email: usuarioAnterior.email,
                    nombrePiso: usuarioAnterior.nombrePiso,
                    ubicacionPiso: usuarioAnterior.ubicacionPiso,
                    rol: 'admin'
                  };
                });
              }
            }
          )
          .subscribe();

        /* ----- Función para comprobar si el usuario sigue en el piso al volver a la pestaña ----- */
        let verificando = false;

        async function comprobarSiSiguesEnElPiso() {
          // Si estamos en la página de configurar piso, no hace falta comprobar
          if (window.location.pathname === '/configurar-piso') {
            return;
          }

          // Si ya estamos comprobando, no lanzamos otra comprobación al mismo tiempo
          if (verificando) {
            return;
          }

          verificando = true;

          try {
            // Consulto si el usuario sigue en la tabla miembros_piso
            const respuestaVerificacion = await supabase
              .from('miembros_piso')
              .select('id_usuario')
              .eq('id_usuario', usuarioAutenticado.id)
              .maybeSingle();

            const errorVerificacion = respuestaVerificacion.error;
            const sigueEnPiso = respuestaVerificacion.data;

            // Si hay error de conexión, no redirigimos
            if (errorVerificacion !== null) {
              return;
            }

            // Si el usuario ya no aparece en ningún piso, averiguo qué pasó
            if (sigueEnPiso === null || sigueEnPiso === undefined) {

              // Si el admin está en proceso de borrar el piso, no interrumpo ese proceso
              const pisoEliminadoPorAdmin = sessionStorage.getItem('pisoEliminadoPorAdmin');
              if (pisoEliminadoPorAdmin !== null) {
                return;
              }

              // Compruebo si el piso todavía existe en la base de datos
              const respuestaPisoExiste = await supabase
                .from('pisos')
                .select('id')
                .eq('id', miembroUsuario.id_piso)
                .maybeSingle();

              const errorPisoExiste = respuestaPisoExiste.error;
              const pisoExiste = respuestaPisoExiste.data;

              if (errorPisoExiste !== null) {
                return;
              }

              // Si el piso ya no existe, fue borrado por el admin
              if (pisoExiste === null || pisoExiste === undefined) {
                navegar('/configurar-piso', { state: { pisoBorradoPorAdmin: nombrePiso } });
              } else {
                // Si el piso existe pero el usuario ya no está, fue eliminado del piso
                navegar('/configurar-piso', { state: { eliminadoDe: nombrePiso } });
              }
            }

          } finally {
            verificando = false;
          }
        }

        // Guardo la función y la registro como evento al volver a la pestaña del navegador
        alVolverALaVentana = comprobarSiSiguesEnElPiso;
        window.addEventListener('focus', alVolverALaVentana);

      } catch {
        // Si algo falla de forma inesperada, mando a la página de acceso
        if (cancelado === false) {
          setCargando(false);
          navegar('/acceso');
        }
      }
    }

    // Llamo a la función para arrancar todo el proceso
    iniciarSesionUsuario();

    /* Esta función de limpieza se ejecuta cuando el componente desaparece de la pantalla.
    Sirve para cancelar suscripciones y eventos que ya no hacen falta */
    function limpiar() {
      cancelado = true;

      // Elimino el evento de focus si lo había registrado
      if (alVolverALaVentana !== null) {
        window.removeEventListener('focus', alVolverALaVentana);
      }

      // Cierro la suscripción al cambio de rol si estaba abierta
      if (suscripcionRolUsuario !== null) {
        supabase.removeChannel(suscripcionRolUsuario);
      }

      // Cierro la suscripción a miembros si estaba abierta
      if (suscripcionMiembrosPiso !== null) {
        supabase.removeChannel(suscripcionMiembrosPiso);
      }
    }

    return limpiar;
  }, []);

  /* El Provider "envuelve" a todos los componentes hijos y les da acceso a los datos del usuario.
  Con { ...usuario, cargando, setUsuario } paso todas las propiedades del objeto usuario,
  más las variables cargando y setUsuario, como si fueran un solo objeto */
  return (
    <UsuarioContext.Provider value={{ ...usuario, cargando, setUsuario }}>
      {children}

      {/* Modal para mostrar si el usuario acaba de pasar a ser administrador del piso */}
      {mostrarModalNuevoAdmin && (
        <ModalNuevoAdmin
          nombrePiso={usuario.nombrePiso}
          cerrar={() => setMostrarModalNuevoAdmin(false)}
        />
      )}

      {/* Modal para mostrar si un compañero acaba de abandonar el piso */}
      {mostrarModalAlguienSeFue && (
        <ModalAlguienSeFue
          nombre={nombreAlguienSeFue}
          cerrar={() => setMostrarModalAlguienSeFue(false)}
        />
      )}
    </UsuarioContext.Provider>
  );
}

export { UsuarioContext };
