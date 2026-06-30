/* useRegistro.js: Hook para gestionar el registro de nuevos usuarios.
Guarda los datos del formulario, controla los errores,
crea la cuenta en la base de datos y redirige a la página de configuración del piso */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../libreria/supabase.js'

export function useRegistro() {
  // Hook para navegar a otras páginas
  const navegar = useNavigate();

  // Estado para guardar el nombre que escribe el usuario
  const [nombre, setNombre] = useState('');
  // Estado para guardar el correo que escribe el usuario
  const [email, setEmail] = useState('');
  // Estado para guardar la contraseña que escribe el usuario
  const [contrasena, setContrasena] = useState('');
  // Estado para guardar el mensaje de error si algo falla
  const [mensajeError, setMensajeError] = useState('');
  // Estado para saber si estamos esperando respuesta del servidor
  const [cargando, setCargando] = useState(false);

  /* ----- Función que se ejecuta al pulsar el botón de registrarse ----- */
  async function crearCuenta(event) {

    // Evito que el formulario recargue la página (comportamiento por defecto del navegador)
    event.preventDefault();
    // Activo el estado de carga para mostrar el indicador mientras esperamos
    setCargando(true);
    // Limpio cualquier mensaje de error anterior
    setMensajeError('');

    // Intento crear la cuenta con el correo y la contraseña que introdujo el usuario
    const respuesta = await supabase.auth.signUp({
      email: email,
      password: contrasena
    });

    // Guardo el posible error y los datos del usuario en variables separadas
    const errorAutenticacion = respuesta.error;
    const datosDelUsuario = respuesta.data;

    // Si hubo un error al crear la cuenta, muestro un mensaje según el tipo de error
    if (errorAutenticacion !== null) {
      // Convierto el mensaje de error a minúsculas para poder compararlo más fácilmente
      const mensajeDeError = errorAutenticacion.message.toLowerCase();

      if (mensajeDeError.includes('already registered') || mensajeDeError.includes('user already exists')) {
        setMensajeError('Este correo ya está registrado. Por favor, inicia sesión.');
      } else {
        setMensajeError('Ha ocurrido un error, inténtalo de nuevo.');
      }

      setCargando(false);
      return;
    }

    // Guardo el id del usuario que acaba de crearse
    const usuarioId = datosDelUsuario.user.id;

    // Inserto el perfil del usuario en la tabla "perfiles" con su nombre
    const respuestaPerfil = await supabase
      .from('perfiles')
      .insert({
        id: usuarioId,
        nombre: nombre
      });

    const errorPerfil = respuestaPerfil.error;

    // Si hubo un error al guardar el perfil, muestro un mensaje
    if (errorPerfil !== null) {
      setMensajeError('Ha ocurrido un error al guardar tu perfil, inténtalo de nuevo.');
      setCargando(false);
      return;
    }

    // Si todo ha ido bien, redirijo al usuario a la página de configuración del piso
    setCargando(false);
    navegar('/configurar-piso');
  }

  // Devuelvo todo lo que necesita el componente del formulario
  return { nombre, setNombre, email, setEmail, contrasena, setContrasena, mensajeError, cargando, crearCuenta };
}
