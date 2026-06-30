/* usePerfil: Hook personalizado para gestionar los datos del perfil del usuario.
Carga el nombre, email y cumpleaños del usuario desde la base de datos, y permite actualizar el cumpleaños */
import { useState, useEffect } from 'react'
import { supabase } from '../../libreria/supabase.js'

export function usePerfil() {
  // Estado para almacenar los datos del usuario autenticado
  const [usuario, setUsuario] = useState({ nombre: '', email: '', fecha_cumpleanos: null });
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar los datos del perfil del usuario ----- */
    async function cargarPerfil() {
      try {

        // Obtengo el usuario autenticado para saber su nombre, email y cumpleaños
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosusuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, salgo sin cargar los datos
        if (errorUsuario !== null) {
          return;
        }

        // Guardo el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosusuario !== null && datosusuario !== undefined) {
          usuarioAutenticado = datosusuario.user;
        }

        // Si no hay usuario autenticado, salgo sin cargar los datos
        if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
          return;
        }

        // Consulto la tabla "perfiles" para obtener el nombre y cumpleaños del usuario
        const respuestaPerfil = await supabase
          .from('perfiles')
          .select('nombre, fecha_cumpleanos')
          .eq('id', usuarioAutenticado.id)
          .single();
          
        const perfil = respuestaPerfil.data;

        // Extraigo el nombre del usuario del perfil
        let nombreUsuario = '';
        if (perfil !== null && perfil !== undefined && perfil.nombre !== null && perfil.nombre !== undefined) {
          nombreUsuario = perfil.nombre;
        }

        // Extraigo la fecha de cumpleaños del usuario del perfil
        let fechaCumpleanosUsuario = null;
        if (perfil !== null && perfil !== undefined && perfil.fecha_cumpleanos !== null && perfil.fecha_cumpleanos !== undefined) {
          fechaCumpleanosUsuario = perfil.fecha_cumpleanos;
        }

        // Guardo el nombre, email y cumpleaños del usuario en el estado
        setUsuario({
          nombre: nombreUsuario,
          email: usuarioAutenticado.email,
          fecha_cumpleanos: fechaCumpleanosUsuario,
        });

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar el perfil
    cargarPerfil();
  }, []);

  /* ----- Función para guardar o actualizar la fecha de cumpleaños del usuario ----- */
  async function actualizarCumpleanos(fecha) {

    // Obtengo el usuario autenticado para saber a qué perfil actualizar la fecha de cumpleaños
    const respuestaUsuario = await supabase.auth.getUser();
    const datosusuario = respuestaUsuario.data;

    // Guardo el usuario autenticado en una variable
    let usuarioAutenticado = null;
    if (datosusuario !== null && datosusuario !== undefined) {
      usuarioAutenticado = datosusuario.user;
    }

    // Si no hay usuario autenticado, no hago nada
    if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
      return false;
    }

    // Actualizo la fecha de cumpleaños en la base de datos
    const respuestaActualizar = await supabase
      .from('perfiles')
      .update({ fecha_cumpleanos: fecha || null })
      .eq('id', usuarioAutenticado.id)
      .select();

    const errorActualizar = respuestaActualizar.error;

    // Si hubo un error, salgo sin actualizar el estado local
    if (errorActualizar !== null) {
      return false;
    }

    /* ----- Función para actualizar la fecha de cumpleaños del usuario en el estado ----- */
    function actualizarFechaUsuario(usuarioAnterior) {
      // Object.assign para crear un nuevo objeto con los mismos datos que el usuario anterior, pero con la fecha de cumpleaños actualizada
      const usuarioActualizado = Object.assign({}, usuarioAnterior);
      usuarioActualizado.fecha_cumpleanos = fecha || null;
      return usuarioActualizado;
    }
    setUsuario(actualizarFechaUsuario);
    return true;
  }

  // Devuelvo los datos del usuario, el estado de carga y la función para actualizar el cumpleaños
  return { usuario, cargando, actualizarCumpleanos };
}
