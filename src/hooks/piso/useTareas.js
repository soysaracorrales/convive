/* useTareas: Hook personalizado para gestionar las tareas del piso. Carga las tareas desde la base de datos,
y crea las funciones para crear, completar, y eliminar tareas.
Primero se actualizan los datos localmente para que los cambios se vean de forma inmediata, y luego se sincronizan con la base de datos */
import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../libreria/supabase.js'

/* ----- Función para convertir el formato de una tarea obtenida de la base de datos al formato que se usa en la web ----- */
function convertirFormatoTarea(tareaBaseDatos) {
  return {
    id: tareaBaseDatos.id,
    titulo: tareaBaseDatos.titulo,
    descripcion: tareaBaseDatos.descripcion ?? '',
    asignadoA: tareaBaseDatos.asignado_a ?? '',
    creadoPor: tareaBaseDatos.creado_por ?? '',
    categoria: tareaBaseDatos.categoria ?? '',
    prioridad: tareaBaseDatos.prioridad ?? 'Media',
    fechaLimite: tareaBaseDatos.fecha_limite ?? '',
    completada: tareaBaseDatos.completada ?? false,
    fechaCreacion: tareaBaseDatos.fecha_creacion ?? '',
  };
}

export function useTareas() {
  // Estado para almacenar la lista de tareas del piso
  const [tareas, setTareas] = useState([]);
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);
  // Referencia al id del piso del usuario, para las consultas a la base de datos
  const referenciaIdPiso = useRef(null);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar las tareas del piso desde la base de datos ----- */
    async function cargarTareas() {
      try {

        // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus tareas
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosUsuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, salgo sin cargar las tareas
        if (errorUsuario !== null) {
          return;
        }

        // Guardo el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosUsuario !== null && datosUsuario !== undefined) {
          usuarioAutenticado = datosUsuario.user;
        }

        // Si no hay usuario autenticado, salgo sin cargar las tareas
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

        // Si hubo un error o no hay piso asignado, salgo sin cargar las tareas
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

        // Consulto la tabla "tareas" para obtener las tareas del piso, ordenadas de la más reciente a la más antigua
        const respuestaTareas = await supabase
          .from('tareas')
          .select('*')
          .eq('id_piso', referenciaIdPiso.current)
          .order('fecha_creacion', {
            ascending: false
          });

        const errorTareas = respuestaTareas.error;
        const tareasObtenidas = respuestaTareas.data;

        // Si hubo un error al obtener las tareas, salgo sin guardar nada
        if (errorTareas !== null) {
          return;
        }

        // Si hay tareas, las convierto al formato de la web y las guardo en el estado
        if (tareasObtenidas !== null && tareasObtenidas !== undefined) {
          const tareasFormateadas = [];
          for (let i = 0; i < tareasObtenidas.length; i++) {
            tareasFormateadas.push(convertirFormatoTarea(tareasObtenidas[i]));
          }
          setTareas(tareasFormateadas);
        }

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar las tareas
    cargarTareas();
  }, []);

  /* ----- Función para crear una nueva tarea ----- */
  async function crearTarea(formularioTarea) {

    // Si no hay id del piso, no se puede crear la tarea
    if (referenciaIdPiso.current === null || referenciaIdPiso.current === undefined) {
      return;
    }

    // Inserto en la tabla "tareas" una nueva tarea con los datos del formulario
    const respuestaCrear = await supabase
      .from('tareas')
      .insert({
        id_piso: referenciaIdPiso.current,
        titulo: formularioTarea.titulo,
        descripcion: formularioTarea.descripcion || null,
        asignado_a: formularioTarea.asignadoA || null,
        creado_por: formularioTarea.creadoPor || null,
        categoria: formularioTarea.categoria || null,
        prioridad: formularioTarea.prioridad,
        fecha_limite: formularioTarea.fechaLimite || null,
        completada: false,
      })
      .select()
      .single();

    const errorCrear = respuestaCrear.error;
    const tareaCreada = respuestaCrear.data;

    // Si la tarea se crea correctamente, la añado al principio de la lista para que aparezca arriba
    if (errorCrear === null && tareaCreada !== null && tareaCreada !== undefined) {
      /* ----- Función para agregar la nueva tarea al principio de la lista de tareas ----- */
      function agregarTareaAlPrincipio(tareasAnteriores) {
        const nuevasTareas = [convertirFormatoTarea(tareaCreada)];
        for (let i = 0; i < tareasAnteriores.length; i++) {
          nuevasTareas.push(tareasAnteriores[i]);
        }
        return nuevasTareas;
      }
      setTareas(agregarTareaAlPrincipio);
    }
  }

  /* ----- Función para marcar una tarea como completada o pendiente ----- */
  async function completarTarea(idTarea) {

    // Busco la tarea en el estado local para obtener su estado actual de completada
    let tareaEncontrada = null;
    for (let i = 0; i < tareas.length; i++) {
      if (tareas[i].id === idTarea) {
        tareaEncontrada = tareas[i];
        break;
      }
    }

    // Si no encuentro la tarea, no hago nada
    if (tareaEncontrada === null || tareaEncontrada === undefined) {
      return;
    }

    // Calculo el nuevo estado de completada al contrario del actual
    const nuevoEstadoCompletada = !tareaEncontrada.completada;
    
    /* ----- Función para actualizar el estado de completada de la tarea en la lista ----- */
    function actualizarCompletada(tareasAnteriores) {
      const tareasActualizadas = [];
      for (let i = 0; i < tareasAnteriores.length; i++) {
        if (tareasAnteriores[i].id === idTarea) {
          tareasActualizadas.push({ ...tareasAnteriores[i], completada: nuevoEstadoCompletada });
        } else {
          tareasActualizadas.push(tareasAnteriores[i]);
        }
      }
      return tareasActualizadas;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setTareas(actualizarCompletada);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('tareas')
      .update({ completada: nuevoEstadoCompletada })
      .eq('id', idTarea);
  }

  /* ----- Función para eliminar una tarea ----- */
  async function eliminarTarea(idTarea) {

    /* ----- Función para quitar una tarea de la lista de tareas ----- */
    function quitarTarea(tareasAnteriores) {
      const tareasRestantes = [];
      for (let i = 0; i < tareasAnteriores.length; i++) {
        if (tareasAnteriores[i].id !== idTarea) {
          tareasRestantes.push(tareasAnteriores[i]);
        }
      }
      return tareasRestantes;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setTareas(quitarTarea);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('tareas')
      .delete()
      .eq('id', idTarea);
  }

  // Devuelvo las tareas, el estado de carga y las funciones para gestionarlas
  return { tareas, cargando, crearTarea, completarTarea, eliminarTarea };
}
