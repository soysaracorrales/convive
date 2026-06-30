/* useAcceso.js: Hook para gestionar el inicio de sesión.
Guarda los datos del formulario, controla los errores, comprueba el usuario en la base de datos
y lo redirige según si ya tiene piso o no */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../libreria/supabase.js'

export function useAcceso() {
  // Hook para navegar a otras páginas
  const navegar = useNavigate();

  // Estado para guardar lo que escribe el usuario en el campo de correo
  const [email, setEmail] = useState('');
  // Estado para guardar lo que escribe el usuario en el campo de contraseña
  const [contrasena, setContrasena] = useState('');
  // Estado para guardar el mensaje de error si algo falla
  const [mensajeError, setMensajeError] = useState('');
  // Estado para saber si estamos esperando respuesta del servidor
  const [cargando, setCargando] = useState(false);

  /* ----- Función que se ejecuta al pulsar el botón de iniciar sesión ----- */
  async function iniciarSesion(event) {

    // Evito que el formulario recargue la página (comportamiento por defecto del navegador)
    event.preventDefault();
    // Activo el estado de carga para mostrar el indicador mientras esperamos
    setCargando(true);
    // Limpio cualquier mensaje de error anterior
    setMensajeError('');

    // Intento iniciar sesión con el correo y la contraseña introducidos por el usuario
    const respuesta = await supabase.auth.signInWithPassword({
      email: email,
      password: contrasena
    });

    // Guardo el posible error y los datos del usuario en variables separadas
    const errorAutenticacion = respuesta.error;
    const datosDelUsuario = respuesta.data;

    // Si hubo un error al iniciar sesión, muestro un mensaje según el tipo de error
    if (errorAutenticacion !== null) {
      // Convierto el mensaje de error a minúsculas para poder compararlo más fácilmente
      const mensajeDeError = errorAutenticacion.message.toLowerCase();

      if (mensajeDeError.includes('invalid login') || mensajeDeError.includes('invalid credentials')) {
        setMensajeError('El correo o la contraseña no son correctos, por favor compruébalo e inténtalo de nuevo.');
      } else {
        setMensajeError('Ha ocurrido un error, inténtalo de nuevo.');
      }

      setCargando(false);
      return;
    }

    // Guardo el id del usuario que acaba de iniciar sesión
    const idDelUsuario = datosDelUsuario.user.id;

    // Compruebo que los datos del usuario existen
    const respuestaPerfil = await supabase
      .from('perfiles')
      .select('id')
      .eq('id', idDelUsuario)
      .maybeSingle();

    const perfilDelUsuario = respuestaPerfil.data;

    // Si no existe el perfil, cierro la sesión y muestro un mensaje de error
    if (perfilDelUsuario === null || perfilDelUsuario === undefined) {
      await supabase.auth.signOut();
      setMensajeError('Tu cuenta ha sido desactivada. Contacta con el administrador.');
      setCargando(false);
      return;
    }

    // Compruebo si el usuario que ha iniciado sesión es miembro de algún piso
    const respuestaMiembro = await supabase
      .from('miembros_piso')
      .select('id_usuario')
      .eq('id_usuario', idDelUsuario)
      .maybeSingle();

    const miembroDelUsuario = respuestaMiembro.data;
    const errorMiembro = respuestaMiembro.error;

    // Si hay un error en la consulta, muestro un mensaje
    if (errorMiembro !== null) {
      setMensajeError('Ha ocurrido un error, inténtalo de nuevo.');
      setCargando(false);
      return;
    }

    // Si el usuario ya tiene piso, lo mando al panel. Si no, a configurar piso
    setCargando(false);
    if (miembroDelUsuario !== null && miembroDelUsuario !== undefined) {
      navegar('/panel');
    } else {
      navegar('/configurar-piso');
    }
  }

  // Devuelvo todo lo que necesita el componente del formulario
  return { email, setEmail, contrasena, setContrasena, mensajeError, cargando, iniciarSesion };
}
