/* useAccesoAdmin.js: Hook para gestionar el acceso al panel de administración.
Guarda los datos del formulario, verifica que el usuario sea la administradora y lo redirige al panel */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../libreria/supabase.js'

// Correo de la administradora guardado en el archivo .env
const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

export function useAccesoAdmin() {
  // Hook para navegar a otras páginas
  const navegar = useNavigate();

  // Estado para guardar lo que escribe el usuario en el campo de correo
  const [email, setEmail] = useState('');
  // Estado para guardar lo que escribe el usuario en el campo de contraseña
  const [contrasena, setContrasena] = useState('');
  // Estado para guardar el mensaje de error que se muestra si algo falla
  const [mensajeError, setMensajeError] = useState('');
  // Estado para saber si estamos esperando respuesta del servidor
  const [cargando, setCargando] = useState(false);

  /* ----- Función que se ejecuta al pulsar el botón de iniciar sesión ----- */
  async function inicioSesionAdmin(event) {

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

    // Compruebo si hubo un error al iniciar sesión
    if (errorAutenticacion !== null) {
      setMensajeError('Credenciales incorrectas. Por favor, comprueba el correo y la contraseña e inténtalo de nuevo.');
      setCargando(false);
      return;
    }

    // Extraigo el usuario de los datos para comprobar que existe
    let usuarioAutenticado = null;
    if (datosDelUsuario !== null && datosDelUsuario !== undefined) {
      usuarioAutenticado = datosDelUsuario.user;
    }

    // Compruebo que el usuario existe
    if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
      setMensajeError('Credenciales incorrectas. Por favor, comprueba el correo y la contraseña e inténtalo de nuevo.');
      setCargando(false);
      return;
    }

    // Guardo el email del usuario que acaba de iniciar sesión
    const emailDelUsuario = usuarioAutenticado.email;

    // Si el correo no es el de la administradora, cierro sesión y muestro un error
    if (emailDelUsuario !== ADMIN_EMAIL) {
      await supabase.auth.signOut();
      setMensajeError('No tienes acceso a este panel. Si crees que esto es un error, contacta con el administrador del sitio.');
      setCargando(false);
      return;
    }

    // Si todo es correcto, redirijo al panel de administración
    navegar('/admin/panel');
  }

  // Devuelvo todo lo que necesita el componente del formulario
  return { email, setEmail, contrasena, setContrasena, mensajeError, cargando, inicioSesionAdmin };
}
