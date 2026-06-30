/* usePiso: Hook personalizado para gestionar los datos del piso del usuario.
Este hook se encarga de obtener los datos del piso, y proporciona funciones para abandonar el piso o eliminarlo (si el usuario es admin). 
También maneja el estado de carga y el nombre del piso abandonado para mostrar mensajes después de abandonar o eliminar el piso */
import { useState, useEffect } from 'react'
import { supabase } from '../../libreria/supabase.js'

export function usePiso() {
  // Estado para almacenar los datos del piso
  const [piso, setPiso] = useState({ id: null, codigo_invitacion: '', nombre: '', ubicacion: '', esAdmin: false });
  // Estado con el nombre del piso abandonado para mostrar un mensaje después de abandonar el piso
  const [pisoAbandonadoNombre, setPisoAbandonadoNombre] = useState(null);
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar los datos del piso del usuario desde la base de datos ----- */
    async function cargarPiso() {
      try {

        // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus datos
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosUsuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, salgo sin cargar los datos
        if (errorUsuario !== null) {
          return;
        }

        // Guardo el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosUsuario !== null && datosUsuario !== undefined) {
          usuarioAutenticado = datosUsuario.user;
        }

        // Si no hay usuario autenticado, salgo sin cargar los datos
        if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
          return;
        }

        // Consulto la tabla "miembros_piso" para obtener el id del piso y el rol del usuario
        const respuestaMiembro = await supabase
          .from('miembros_piso')
          .select('id_piso, rol')
          .eq('id_usuario', usuarioAutenticado.id)
          .single();
          
        const miembroPiso = respuestaMiembro.data;

        // Si no hay piso asignado, salgo sin cargar los datos del piso
        if (miembroPiso === null || miembroPiso === undefined) {
          return;
        }
        if (miembroPiso.id_piso === null || miembroPiso.id_piso === undefined) {
          return;
        }

        // Consulto la tabla "pisos" para obtener los datos del piso
        const respuestaDatosPiso = await supabase
          .from('pisos')
          .select('codigo_invitacion, id, nombre, ubicacion')
          .eq('id', miembroPiso.id_piso)
          .single();

        const datosPiso = respuestaDatosPiso.data;

        // Guardo los datos del piso en el estado
        setPiso({
          id: datosPiso?.id ?? null,
          codigo_invitacion: datosPiso?.codigo_invitacion ?? '',
          nombre: datosPiso?.nombre ?? '',
          ubicacion: datosPiso?.ubicacion ?? '',
          esAdmin: miembroPiso.rol === 'admin',
        });

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar el piso
    cargarPiso();
  }, []);

  /* ----- Función para abandonar el piso actual ----- */
  async function abandonarPiso() {

    // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus datos
    const respuestaUsuario = await supabase.auth.getUser();
    const datosUsuario = respuestaUsuario.data;

    // Guardo el usuario autenticado en una variable
    let usuarioAutenticado = null;
    if (datosUsuario !== null && datosUsuario !== undefined) {
      usuarioAutenticado = datosUsuario.user;
    }

    // Si no hay usuario autenticado, no hago nada
    if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
      return;
    }

    // Consulto la tabla "miembros_piso" para obtener el id del piso y el rol del usuario
    const respuestaMiembro = await supabase
      .from('miembros_piso')
      .select('id_piso, rol')
      .eq('id_usuario', usuarioAutenticado.id)
      .single();

    const miembroPiso = respuestaMiembro.data;

    // Si no pertenece a ningún piso, no se hace nada
    if (miembroPiso === null || miembroPiso === undefined) {
      return;
    }

    // Consulto la tabla "miembros_piso" para obtener los demás miembros del piso
    const respuestaOtrosMiembros = await supabase
      .from('miembros_piso')
      .select('id_usuario')
      .eq('id_piso', miembroPiso.id_piso)
      .neq('id_usuario', usuarioAutenticado.id);

    const otrosMiembros = respuestaOtrosMiembros.data;

    // Si no hay otros miembros, elimino todos los datos del piso antes de borrarlo
    if (otrosMiembros === null || otrosMiembros === undefined || otrosMiembros.length === 0) {
      const idPiso = miembroPiso.id_piso;

      /* Uso Promise.all para eliminar en paralelo los datos de las tablas relacionadas con el piso
      (gastos, tareas, lista_compra, notas, reglas y turnos_limpieza) antes de eliminar el piso */
      await Promise.all([
        supabase
          .from('gastos')
          .delete()
          .eq('id_piso', idPiso),
        supabase
          .from('tareas')
          .delete()
          .eq('id_piso', idPiso),
        supabase
          .from('lista_compra')
          .delete()
          .eq('id_piso', idPiso),
        supabase
          .from('notas')
          .delete()
          .eq('id_piso', idPiso),
        supabase
          .from('reglas')
          .delete()
          .eq('id_piso', idPiso),
        supabase
          .from('turnos_limpieza')
          .delete()
          .eq('id_piso', idPiso),
      ]);

      // Después de eliminar los datos relacionados, elimino el piso
      const respuestaBorrarPiso = await supabase
        .from('pisos')
        .delete()
        .eq('id', idPiso)
        .select();

      const errorPiso = respuestaBorrarPiso.error;
      const pisoBorrado = respuestaBorrarPiso.data;

      // Si hubo un error al borrar el piso, salgo sin abandonar y muestro un mensaje de error
      if (errorPiso !== null) {
        alert('No se pudo eliminar el piso. Comprueba los permisos en Supabase.');
        return false;
      }
      if (pisoBorrado === null || pisoBorrado === undefined || pisoBorrado.length === 0) {
        alert('No se pudo eliminar el piso. Comprueba los permisos en Supabase.');
        return false;
      }

      // Después de eliminar el piso, elimino la membresía del usuario (tabla "miembros_piso")
      await supabase
        .from('miembros_piso')
        .delete()
        .eq('id_usuario', usuarioAutenticado.id)
        .eq('id_piso', idPiso);

      // Guardo el nombre del piso abandonado para mostrar un mensaje después de abandonar
      let nombrePisoAbandonado = 'tu piso';
      if (piso.nombre !== '') {
        nombrePisoAbandonado = piso.nombre;
      }
      setPisoAbandonadoNombre(nombrePisoAbandonado);
      return true;

    // Si el usuario es admin, transfiero el rol de admin a otro miembro antes de abandonarlo para que el piso no se quede sin admin
    } else if (miembroPiso.rol === 'admin') {
      // Transfiero el rol de admin al primer miembro que encuentre (puede ser cualquier otro miembro, no tiene que ser un orden específico)
      const respuestaTransferencia = await supabase
        .from('miembros_piso')
        .update({ rol: 'admin' })
        .eq('id_usuario', otrosMiembros[0].id_usuario)
        .eq('id_piso', miembroPiso.id_piso)
        .select();

      const errorTransferencia = respuestaTransferencia.error;
      const transferido = respuestaTransferencia.data;

      // Si hubo un error al transferir el rol de admin, salgo sin abandonar y muestro un mensaje de error
      if (errorTransferencia !== null) {
        alert('No se pudo transferir el rol de admin. Revisa las políticas RLS de la tabla miembros_piso en Supabase.');
        return false;
      }
      if (transferido === null || transferido === undefined || transferido.length === 0) {
        alert('No se pudo transferir el rol de admin. Revisa las políticas RLS de la tabla miembros_piso en Supabase.');
        return false;
      }
    }

    // Después de transferir el rol de admin, elimino la membresía del usuario (tabla "miembros_piso")
    const respuestaAbandonar = await supabase
      .from('miembros_piso')
      .delete()
      .eq('id_usuario', usuarioAutenticado.id)
      .eq('id_piso', miembroPiso.id_piso)
      .select();

    const errorAbandonar = respuestaAbandonar.error;
    const borrado = respuestaAbandonar.data;

    // Si hubo un error al abandonar el piso, salgo sin abandonar y muestro un mensaje de error
    if (errorAbandonar !== null) {
      alert('No se pudo abandonar el piso. Comprueba los permisos en Supabase.');
      return false;
    }
    if (borrado === null || borrado === undefined || borrado.length === 0) {
      alert('No se pudo abandonar el piso. Comprueba los permisos en Supabase.');
      return false;
    }

    // Guardo el nombre del piso abandonado para mostrar un mensaje después de abandonar
    let nombrePisoAbandonado = 'tu piso';
    if (piso.nombre !== '') {
      nombrePisoAbandonado = piso.nombre;
    }
    setPisoAbandonadoNombre(nombrePisoAbandonado);
    return true;
  }

  /* ----- Función para eliminar el piso completo (solo el administrador) ----- */
  async function eliminarPiso() {

    // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus datos, y comprobar que es admin para permitirle eliminar el piso
    const respuestaUsuario = await supabase.auth.getUser();
    const datosUsuario = respuestaUsuario.data;

    // Guardo el usuario autenticado en una variable
    let usuarioAutenticado = null;
    if (datosUsuario !== null && datosUsuario !== undefined) {
      usuarioAutenticado = datosUsuario.user;
    }

    // Si no hay usuario autenticado, no hago nada
    if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
      return false;
    }

    // Consulto la tabla "miembros_piso" para obtener el id del piso y el rol del usuario
    const respuestaMiembro = await supabase
      .from('miembros_piso')
      .select('id_piso, rol')
      .eq('id_usuario', usuarioAutenticado.id)
      .single();

    const miembroPiso = respuestaMiembro.data;

    // Si no es administrador, no puede eliminar el piso
    if (miembroPiso === null || miembroPiso === undefined) {
      return false;
    }
    if (miembroPiso.rol !== 'admin') {
      return false;
    }

    const idPiso = miembroPiso.id_piso;

    // Guardo el nombre del piso eliminado para mostrar un mensaje después de eliminar el piso
    sessionStorage.setItem('pisoEliminadoPorAdmin', piso.nombre || '');

    /* Uso Promise.all para eliminar en paralelo los datos de las tablas relacionadas con el piso
    (gastos, tareas, lista_compra, notas, reglas y turnos_limpieza) antes de eliminar el piso */
    await Promise.all([
      supabase
        .from('gastos')
        .delete()
        .eq('id_piso', idPiso),
      supabase
        .from('tareas')
        .delete()
        .eq('id_piso', idPiso),
      supabase
        .from('lista_compra')
        .delete()
        .eq('id_piso', idPiso),
      supabase
        .from('notas')
        .delete()
        .eq('id_piso', idPiso),
      supabase
        .from('reglas')
        .delete()
        .eq('id_piso', idPiso),
      supabase
        .from('turnos_limpieza')
        .delete()
        .eq('id_piso', idPiso),
    ]);

    // Después de eliminar los datos relacionados, elimino a los demás miembros del piso para que el admin siga siendo miembro
    await supabase.from('miembros_piso')
      .delete()
      .eq('id_piso', idPiso)
      .neq('id_usuario', usuarioAutenticado.id);

    // Por último, elimino el piso
    const respuestaBorrarPiso = await supabase
      .from('pisos')
      .delete()
      .eq('id', idPiso)
      .select();

    const errorBorrarPiso = respuestaBorrarPiso.error;
    const pisoBorrado = respuestaBorrarPiso.data;

    // Si hubo un error al borrar el piso, salgo sin eliminar y muestro un mensaje de error
    if (errorBorrarPiso !== null) {
      sessionStorage.removeItem('pisoEliminadoPorAdmin');
      alert('No se pudo eliminar el piso. Comprueba los permisos en Supabase.');
      return false;
    }
    if (pisoBorrado === null || pisoBorrado === undefined || pisoBorrado.length === 0) {
      sessionStorage.removeItem('pisoEliminadoPorAdmin');
      alert('No se pudo eliminar el piso. Comprueba los permisos en Supabase.');
      return false;
    }

    // Después de eliminar el piso, elimino la membresía del usuario (tabla "miembros_piso")
    await supabase.from('miembros_piso')
      .delete()
      .eq('id_usuario', usuarioAutenticado.id)
      .eq('id_piso', idPiso);

    return true;
  }

  // Devuelvo los datos del piso, el estado de carga y las funciones
  return { piso, pisoAbandonadoNombre, cargando, abandonarPiso, eliminarPiso };
}
