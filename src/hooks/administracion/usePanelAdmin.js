/* usePanelAdmin.js: Hook para el panel de administración.
Comprueba si el usuario es la administradora y carga los datos del panel */
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../libreria/supabase.js'
import { calcularDatosAdmin } from '../../utilidades/calcularDatosAdmin.js'

// Correo de la administradora guardado en el archivo .env
const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

export function usePanelAdmin() {
  // Hook para navegar a otras páginas
  const navegar = useNavigate();

  // Estado para guardar los datos del panel (empieza vacío)
  const [datos, setDatos] = useState(null);
  // Estado para saber si todavía estamos cargando los datos
  const [cargando, setCargando] = useState(true);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {
    // Esta variable me ayuda a evitar errores si el componente se cierra antes de terminar
    let activo = true;

    /* ----- Función que comprueba si el usuario es admin, carga los datos y los guarda ----- */
    async function comprobarAdminYCargarDatos() {
      
      // Consulto quién es el usuario que ha iniciado sesión actualmente
      const respuestaUsuario = await supabase.auth.getUser();
      const usuarioActual = respuestaUsuario.data.user;

      // Si no hay usuario iniciado, redirijo a la página de acceso de admin
      if (usuarioActual === null || usuarioActual === undefined) {
        if (activo) { setCargando(false); }
        navegar('/admin/acceso');
        return;
      }

      // Si el email no es el de la administradora, también redirijo a la página de acceso de admin
      if (usuarioActual.email !== ADMIN_EMAIL) {
        if (activo) { setCargando(false); }
        navegar('/admin/acceso');
        return;
      }

      /* Uso promise.all para hacer las tres consultas a la base de datos al mismo tiempo y esperar a que todas terminen.
      Mejora el rendimiento al evitar esperar a que cada consulta termine por separado */
      const [{ data: pisos }, { data: miembros }, { data: perfiles }] = await Promise.all([
        supabase.from('pisos').select('*'),
        supabase.from('miembros_piso').select('*'),
        supabase.from('perfiles').select('*'),
      ]);

      // Si las consultas no devuelven datos, uso un array vacío para no tener errores
      let listaPisos = [];
      if (pisos !== null && pisos !== undefined) {
        listaPisos = pisos;
      }

      let listaMiembros = [];
      if (miembros !== null && miembros !== undefined) {
        listaMiembros = miembros;
      }

      let listaPerfiles = [];
      if (perfiles !== null && perfiles !== undefined) {
        listaPerfiles = perfiles;
      }

      // Si el componente sigue activo, calculo los datos para el panel de admin y los guardo en el estado
      if (activo) {
        setDatos(calcularDatosAdmin(listaPisos, listaMiembros, listaPerfiles));
        setCargando(false);
      }
    }

    // Ejecuto la función principal
    comprobarAdminYCargarDatos();

    // Cuando el componente se desmonta, marco activo como false para evitar errores
    return function limpiar() {
      activo = false;
    };
  }, [navegar]);

  // ----- Función para cerrar sesión ----- */
  async function cerrarSesion() {
    await supabase.auth.signOut();
    navegar('/admin/acceso');
  }

  // Devuelvo los datos del panel, el estado de carga y la función para cerrar sesión
  return { datos, cargando, cerrarSesion };
}
