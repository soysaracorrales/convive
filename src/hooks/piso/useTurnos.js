/* useTurnos: Hook personalizado para gestionar los turnos de limpieza del piso. Carga los turnos desde la base de datos,
y crea las funciones para crear, completar, y eliminar turnos.
Primero se actualizan los datos localmente para que los cambios se vean de forma inmediata, y luego se sincronizan con la base de datos */
import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../libreria/supabase.js'

/* ----- Función para convertir el formato de un turno obtenido de la base de datos al formato que se usa en la web ----- */
function convertirFormatoTurno(turnoBaseDatos) {
  return {
    id: turnoBaseDatos.id,
    titulo: turnoBaseDatos.titulo,
    descripcion: turnoBaseDatos.descripcion ?? '',
    asignadoA: turnoBaseDatos.persona_asignada ?? '',
    categoria: turnoBaseDatos.categoria ?? '',
    prioridad: turnoBaseDatos.prioridad ?? 'Media',
    fechaLimite: turnoBaseDatos.fecha_limite ?? '',
    completado: turnoBaseDatos.completado ?? false,
    fechaCreacion: turnoBaseDatos.fecha_creacion ?? '',
    creadoPor: turnoBaseDatos.creado_por ?? '',
  };
}

export function useTurnos() {
  // Estado para almacenar la lista de turnos del piso
  const [turnos, setTurnos] = useState([]);
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);
  // Referencia al id del piso del usuario, para las consultas a la base de datos
  const referenciaIdPiso = useRef(null);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar los turnos del piso desde la base de datos ----- */
    async function cargarTurnos() {
      try {

        // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus turnos
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosUsuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, salgo sin cargar los turnos
        if (errorUsuario !== null) {
          return;
        }

        // Guardo el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosUsuario !== null && datosUsuario !== undefined) {
          usuarioAutenticado = datosUsuario.user;
        }

        // Si no hay usuario autenticado, salgo sin cargar los turnos
        if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
          return;
        }

        // Consulto la tabla "miembros_piso" para obtener el id del piso del usuario
        const respuestaPiso = await supabase
          .from('miembros_piso')
          .select('id_piso')
          .eq('id_usuario', usuarioAutenticado.id)
          .single();

        const errorPiso = respuestaPiso.error;
        const pisoUsuario = respuestaPiso.data;

        // Si hubo un error o no hay piso asignado, salgo sin cargar los turnos
        if (errorPiso !== null) {
          return;
        }
        if (pisoUsuario === null || pisoUsuario === undefined) {
          return;
        }
        if (pisoUsuario.id_piso === null || pisoUsuario.id_piso === undefined) {
          return;
        }

        // Guardo el id del piso en la referencia para usarlo en las demás funciones
        referenciaIdPiso.current = pisoUsuario.id_piso;

        // Consulto la tabla "turnos_limpieza" para obtener los turnos del piso, ordenados de los más recientes a los más antiguos
        const respuestaTurnos = await supabase
          .from('turnos_limpieza')
          .select('*')
          .eq('id_piso', referenciaIdPiso.current)
          .order('fecha_creacion', {
            ascending: false
          });

        const errorTurnos = respuestaTurnos.error;
        const turnosObtenidos = respuestaTurnos.data;

        // Si hubo un error al obtener los turnos, salgo sin guardar nada
        if (errorTurnos !== null) {
          return;
        }

        // Si hay turnos, los convierto al formato de la web y los guardo en el estado
        if (turnosObtenidos !== null && turnosObtenidos !== undefined) {
          const turnosFormateados = [];
          for (let i = 0; i < turnosObtenidos.length; i++) {
            turnosFormateados.push(convertirFormatoTurno(turnosObtenidos[i]));
          }
          setTurnos(turnosFormateados);
        }

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar los turnos
    cargarTurnos();
  }, []);

  /* ----- Función para crear un nuevo turno ----- */
  async function crearTurno(formularioTurno) {

    // Si no hay id del piso, no se puede crear el turno
    if (referenciaIdPiso.current === null || referenciaIdPiso.current === undefined) {
      return;
    }

    // Inserto en la tabla "turnos_limpieza" un nuevo turno con los datos del formulario
    const respuestaCrear = await supabase
      .from('turnos_limpieza')
      .insert({
        id_piso: referenciaIdPiso.current,
        titulo: formularioTurno.titulo,
        descripcion: formularioTurno.descripcion || null,
        persona_asignada: formularioTurno.asignadoA || null,
        categoria: formularioTurno.categoria || null,
        prioridad: formularioTurno.prioridad,
        fecha_limite: formularioTurno.fechaLimite || null,
        creado_por: formularioTurno.creadoPor || null,
        completado: false,
      })
      .select()
      .single();

    const errorCrear = respuestaCrear.error;
    const turnoCreado = respuestaCrear.data;

    // Si el turno se crea correctamente, lo añado al principio de la lista para que aparezca arriba
    if (errorCrear === null && turnoCreado !== null && turnoCreado !== undefined) {
      /* ----- Función para agregar el nuevo turno al principio de la lista de turnos ----- */
      function agregarTurnoAlPrincipio(turnosAnteriores) {
        const nuevosTurnos = [convertirFormatoTurno(turnoCreado)];
        for (let i = 0; i < turnosAnteriores.length; i++) {
          nuevosTurnos.push(turnosAnteriores[i]);
        }
        return nuevosTurnos;
      }
      setTurnos(agregarTurnoAlPrincipio);
    }
  }

  /* ----- Función para marcar un turno como completado o pendiente ----- */
  async function completarTurno(idTurno) {

    // Busco el turno en el estado local para obtener su estado actual de completado
    let turnoEncontrado = null;
    for (let i = 0; i < turnos.length; i++) {
      if (turnos[i].id === idTurno) {
        turnoEncontrado = turnos[i];
        break;
      }
    }

    // Si no encuentro el turno, no hago nada
    if (turnoEncontrado === null || turnoEncontrado === undefined) {
      return;
    }

    // Calculo el nuevo estado de completado al contrario del actual
    const nuevoEstadoCompletado = !turnoEncontrado.completado;

    /* ----- Función para actualizar el estado de completado del turno en la lista ----- */
    function actualizarCompletado(turnosAnteriores) {
      const turnosActualizados = [];
      for (let i = 0; i < turnosAnteriores.length; i++) {
        if (turnosAnteriores[i].id === idTurno) {
          turnosActualizados.push({ ...turnosAnteriores[i], completado: nuevoEstadoCompletado });
        } else {
          turnosActualizados.push(turnosAnteriores[i]);
        }
      }
      return turnosActualizados;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setTurnos(actualizarCompletado);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('turnos_limpieza')
      .update({ completado: nuevoEstadoCompletado })
      .eq('id', idTurno);
  }

  /* ----- Función para eliminar un turno ----- */
  async function eliminarTurno(idTurno) {

    /* ----- Función para quitar un turno de la lista de turnos ----- */
    function quitarTurno(turnosAnteriores) {
      const turnosRestantes = [];
      for (let i = 0; i < turnosAnteriores.length; i++) {
        if (turnosAnteriores[i].id !== idTurno) {
          turnosRestantes.push(turnosAnteriores[i]);
        }
      }
      return turnosRestantes;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setTurnos(quitarTurno);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('turnos_limpieza')
      .delete()
      .eq('id', idTurno);
  }

  // Devuelvo los turnos, el estado de carga y las funciones para gestionarlos
  return { turnos, cargando, crearTurno, completarTurno, eliminarTurno };
}