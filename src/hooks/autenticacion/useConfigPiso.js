/* useConfigPiso.js: Hook para gestionar la configuración del piso.
Permite crear un piso nuevo o unirse a uno existente con un código de invitación,
controla los errores y redirige al panel */
import { useState } from 'react'
import { supabase } from '../../libreria/supabase.js'
import { generarCodigo } from '../../utilidades/generarCodigo.js'

export function useConfigPiso() {
  // Estado para guardar el código de invitación que escribe el usuario
  const [codigoInvitacion, setCodigoInvitacion] = useState('');
  // Estado para guardar el nombre del piso que escribe el usuario
  const [nombrePiso, setNombrePiso] = useState('');
  // Estado para guardar la ubicación del piso que escribe el usuario
  const [ubicacionPiso, setUbicacionPiso] = useState('');
  // Estado para guardar el mensaje de error si algo falla
  const [mensajeError, setMensajeError] = useState('');
  // Estado de carga para el botón de crear piso
  const [cargandoCrear, setCargandoCrear] = useState(false);
  // Estado de carga para el botón de unirse con código
  const [cargandoUnirse, setCargandoUnirse] = useState(false);
  // Estado para guardar los datos del piso creado (para mostrar el código al usuario)
  const [pisoCreado, setPisoCreado] = useState(null);
  // Estado para guardar el nombre del piso al que se une el usuario
  const [pisoUnido, setPisoUnido] = useState(null);

  /* ------ Función que se ejecuta al pulsar el botón de crear mi piso ------ */
  async function crearPiso() {

    // Activo el estado de carga
    setCargandoCrear(true);
    // Limpio cualquier mensaje de error anterior
    setMensajeError('');

    // Quito los espacios del principio y del final del nombre y la ubicación
    const nombreSinEspacios = nombrePiso.trim();
    const ubicacionSinEspacios = ubicacionPiso.trim();

    // Compruebo que el nombre y la ubicación no estén vacíos
    if (nombreSinEspacios === '' || ubicacionSinEspacios === '') {
      setMensajeError('El nombre y la ubicación del piso son obligatorios.');
      setCargandoCrear(false);
      return;
    }

    // Consulto quién es el usuario que ha iniciado sesión
    const respuestaUsuario = await supabase.auth.getUser();
    const errorAutenticacion = respuestaUsuario.error;
    const datosDelUsuario = respuestaUsuario.data;

    // Si hay un error o no hay sesión activa, muestro un mensaje
    if (errorAutenticacion !== null) {
      setMensajeError('No hay sesión activa. Vuelve a iniciar sesión.');
      setCargandoCrear(false);
      return;
    }

    if (datosDelUsuario.user === null || datosDelUsuario.user === undefined) {
      setMensajeError('No hay sesión activa. Vuelve a iniciar sesión.');
      setCargandoCrear(false);
      return;
    }

    // Llamo a la función para generar un código de invitación único para el piso
    const codigoGenerado = generarCodigo();

    // Guardo el id del usuario
    const usuarioId = datosDelUsuario.user.id;

    // Inserto el nuevo piso en la tabla "pisos" con el código generado
    const respuestaPiso = await supabase
      .from('pisos')
      .insert({
        codigo_invitacion: codigoGenerado,
        creado_por: usuarioId,
        nombre: nombreSinEspacios,
        ubicacion: ubicacionSinEspacios
      })
      .select()
      .single();

    const errorPiso = respuestaPiso.error;
    const pisoCreadoEnBD = respuestaPiso.data;

    // Si hay un error al crear el piso, muestro un mensaje
    if (errorPiso !== null) {
      setMensajeError('Ha ocurrido un error al crear el piso, inténtalo de nuevo.');
      setCargandoCrear(false);
      return;
    }

    if (pisoCreadoEnBD === null || pisoCreadoEnBD === undefined) {
      setMensajeError('Ha ocurrido un error al crear el piso, inténtalo de nuevo.');
      setCargandoCrear(false);
      return;
    }

    // Guardo el id del piso creado
    const pisoId = pisoCreadoEnBD.id;

    // Inserto al usuario en la tabla "miembros_piso" como administrador del piso
    const respuestaAdmin = await supabase
      .from('miembros_piso')
      .insert({
        id_piso: pisoId,
        id_usuario: usuarioId,
        rol: 'admin'
      });

    const errorAdmin = respuestaAdmin.error;

    // Si hay un error al asignar el rol de administrador, elimino el piso que acabo de crear
    if (errorAdmin !== null) {
      await supabase.from('pisos').delete().eq('id', pisoId);
      setMensajeError('Ha ocurrido un error al asignar el rol de administrador, inténtalo de nuevo.');
      setCargandoCrear(false);
      return;
    }

    // Si todo ha ido bien, guardo el piso creado para mostrar el código de invitación al usuario
    setPisoCreado(pisoCreadoEnBD);
    setCargandoCrear(false);
  }

  /* ------ Función que se ejecuta al pulsar el botón de unirse con código ------ */
  async function unirseConCodigo(event) {

    // Evito que el formulario recargue la página
    event.preventDefault();
    // Activo el estado de carga
    setCargandoUnirse(true);
    // Limpio cualquier mensaje de error anterior
    setMensajeError('');

    // Consulto quién es el usuario que ha iniciado sesión
    const respuestaUsuario = await supabase.auth.getUser();
    const errorAutenticacion = respuestaUsuario.error;
    const datosDelUsuario = respuestaUsuario.data;

    // Si hay un error o no hay sesión activa, muestro un mensaje
    if (errorAutenticacion !== null) {
      setMensajeError('No hay sesión activa. Vuelve a iniciar sesión.');
      setCargandoUnirse(false);
      return;
    }

    if (datosDelUsuario.user === null || datosDelUsuario.user === undefined) {
      setMensajeError('No hay sesión activa. Vuelve a iniciar sesión.');
      setCargandoUnirse(false);
      return;
    }

    // Quito espacios y pongo el código en mayúsculas para buscarlo en la base de datos
    const codigoLimpio = codigoInvitacion.trim().toUpperCase();

    // Busco en la tabla "pisos" el piso que tiene ese código de invitación
    const respuestaPiso = await supabase
      .from('pisos')
      .select('id, codigo_invitacion, nombre')
      .eq('codigo_invitacion', codigoLimpio)
      .maybeSingle();

    const errorPiso = respuestaPiso.error;
    const pisoEncontrado = respuestaPiso.data;

    // Si hay un error o no se encuentra el piso, muestro un mensaje
    if (errorPiso !== null) {
      setMensajeError('El código introducido no es correcto, compruébalo e inténtalo de nuevo.');
      setCargandoUnirse(false);
      return;
    }

    if (pisoEncontrado === null || pisoEncontrado === undefined) {
      setMensajeError('El código introducido no es correcto, compruébalo e inténtalo de nuevo.');
      setCargandoUnirse(false);
      return;
    }

    // Guardo el id del usuario y del piso encontrado
    const usuarioId = datosDelUsuario.user.id;
    const pisoId = pisoEncontrado.id;

    // Elimino cualquier relación que tenga el usuario con otros pisos para evitar que esté en varios pisos a la vez
    await supabase
      .from('miembros_piso')
      .delete()
      .eq('id_usuario', usuarioId);

    // Inserto al usuario como miembro del piso encontrado
    const respuestaMiembro = await supabase
      .from('miembros_piso')
      .insert({
        id_piso: pisoId,
        id_usuario: usuarioId,
        rol: 'miembro'
      });

    const errorMiembro = respuestaMiembro.error;

    // Si hay un error al unirse al piso, muestro un mensaje
    if (errorMiembro !== null) {
      setMensajeError('Ha ocurrido un error, inténtalo de nuevo');
      setCargandoUnirse(false);
      return;
    }

    // Si todo ha ido bien, muestro el modal de bienvenida con el nombre del piso
    setCargandoUnirse(false);
    setPisoUnido(pisoEncontrado.nombre);
  }

  // Devuelvo todo lo que necesita el componente del formulario
  return { codigoInvitacion, setCodigoInvitacion, nombrePiso, setNombrePiso, ubicacionPiso, setUbicacionPiso,
  mensajeError, cargandoCrear, cargandoUnirse, pisoCreado, pisoUnido, crearPiso, unirseConCodigo };
}
