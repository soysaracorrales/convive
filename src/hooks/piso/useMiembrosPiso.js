/* useMiembrosPiso: Hook personalizado para gestionar los miembros del piso.
Proporciona la lista de compañeros del piso, el estado de carga y una función para eliminar compañeros (solo para administradores) */
import { useState, useEffect } from 'react'
import { supabase } from '../../libreria/supabase.js'
import { obtenerIds } from '../../utilidades/obtenerIds.js'

export function useMiembrosPiso() {
  // Estado para almacenar la lista de compañeros del piso
  const [companeros, setCompaneros] = useState([]);
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar la lista de compañeros del piso ----- */
    async function cargarMiembros() {
      try {

        // Obtengo el usuario autenticado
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

        // Consulto la tabla "miembros_piso" para obtener el id del piso del usuario
        const respuestaMiembro = await supabase
          .from('miembros_piso')
          .select('id_piso')
          .eq('id_usuario', usuarioAutenticado.id)
          .single();
          
        const miembroPiso = respuestaMiembro.data;

        // Si no hay piso asignado, salgo sin cargar los datos
        if (miembroPiso === null || miembroPiso === undefined) {
          return;
        }
        if (miembroPiso.id_piso === null || miembroPiso.id_piso === undefined) {
          return;
        }

        // Consulto todos los miembros del piso con su rol
        const respuestaMiembros = await supabase
          .from('miembros_piso')
          .select('id_usuario, rol')
          .eq('id_piso', miembroPiso.id_piso);

        const miembros = respuestaMiembros.data;

        // Si no hay miembros, salgo sin cargar los datos
        if (miembros === null || miembros === undefined || miembros.length === 0) {
          return;
        }

        // Consulto la tabla "perfiles" para obtener el nombre y cumpleaños de cada miembro
        const respuestaPerfiles = await supabase
          .from('perfiles')
          .select('id, nombre, fecha_cumpleanos')
          .in('id', obtenerIds(miembros));

        const perfiles = respuestaPerfiles.data;

        // Construyo la lista de compañeros con su id, nombre, rol, cumpleaños y si es el usuario actual
        const listaCompaneros = [];
        for (let i = 0; i < miembros.length; i++) {
          const miembro = miembros[i];

          // Busco el nombre y el cumpleaños del miembro en los perfiles
          let nombreMiembro = '';
          let fechaCumpleanosMiembro = null;

          // Si hay perfiles, busco el perfil que coincide con el id del miembro
          if (perfiles !== null && perfiles !== undefined) {
            for (let j = 0; j < perfiles.length; j++) {
              if (perfiles[j].id === miembro.id_usuario) {
                nombreMiembro = perfiles[j].nombre;
                fechaCumpleanosMiembro = perfiles[j].fecha_cumpleanos;
                break;
              }
            }
          }
          
          // Agrego el compañero a la lista con su id, nombre, rol, cumpleaños y si es el usuario actual
          listaCompaneros.push({
            id: miembro.id_usuario,
            nombre: nombreMiembro,
            rol: miembro.rol,
            fecha_cumpleanos: fechaCumpleanosMiembro,
            esUsuarioActual: miembro.id_usuario === usuarioAutenticado.id,
          });
        }
        setCompaneros(listaCompaneros);

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar los miembros
    cargarMiembros();
  }, []);

  /* ----- Función para eliminar un compañero del piso (solo los administradores) ----- */
  async function eliminarCompanero(idCompanero, nombrePiso) {

    // Obtengo el usuario autenticado para comprobar si tiene permisos de administrador 
    const respuestaUsuario = await supabase.auth.getUser();
    const datosusuario = respuestaUsuario.data;

    // Guardo el usuario autenticado en una variable
    let usuarioAutenticado = null;
    if (datosusuario !== null && datosusuario !== undefined) {
      usuarioAutenticado = datosusuario.user;
    }

    // Si no hay usuario autenticado, no hago nada
    if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
      return;
    }

    // Si el id es el mismo que el del usuario autenticado, no se puede eliminar a sí mismo
    if (idCompanero === usuarioAutenticado.id) {
      return;
    }

    // Consulto la tabla "miembros_piso" para obtener el id del piso y el rol del usuario autenticado
    const respuestaMiembro = await supabase
      .from('miembros_piso')
      .select('id_piso, rol')
      .eq('id_usuario', usuarioAutenticado.id)
      .single();

    const miembroPiso = respuestaMiembro.data;

    // Si no pertenece a ningún piso o no es administrador, no se puede eliminar a compañeros
    if (miembroPiso === null || miembroPiso === undefined) {
      return;
    }
    if (miembroPiso.rol !== 'admin') {
      return;
    }

    // Guardo el nombre del piso en el perfil del compañero eliminado
    await supabase
      .from('perfiles')
      .update({ nombre_piso_eliminado: nombrePiso || '' })
      .eq('id', idCompanero);

    // Elimino al compañero de la tabla "miembros_piso"
    const respuestaEliminar = await supabase
      .from('miembros_piso')
      .delete()
      .eq('id_usuario', idCompanero)
      .eq('id_piso', miembroPiso.id_piso);

    const errorEliminarCompanero = respuestaEliminar.error;

    // Si hubo un error al eliminar al compañero, salgo sin eliminar y muestro un mensaje de error
    if (errorEliminarCompanero !== null) {
      return false;
    }

    /* ----- Función para quitar un compañero de la lista de compañeros ----- */
    function quitarCompanero(companerosAnteriores) {
      const companerosRestantes = [];
      for (let i = 0; i < companerosAnteriores.length; i++) {
        if (companerosAnteriores[i].id !== idCompanero) {
          companerosRestantes.push(companerosAnteriores[i]);
        }
      }
      return companerosRestantes;
    }
    setCompaneros(quitarCompanero);
    return true;
  }

  // Devuelvo los compañeros, el estado de carga y la función para eliminar compañeros
  return { companeros, cargando, eliminarCompanero };
}
