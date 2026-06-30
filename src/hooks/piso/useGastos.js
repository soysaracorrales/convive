/* useGastos: Hook para gestionar los gastos del piso.
Carga los gastos desde la base de datos y crea las funciones para crear un nuevo gasto, marcar un gasto como pagado o pendiente,
marcar el pago individual de una persona en un gasto y eliminar un gasto.
Primero se actualizan los datos localmente para que los cambios se vean de forma inmediata, y luego se sincronizan con la base de datos */
import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../libreria/supabase.js'

/* ----- Función para convertir el formato de un gasto obtenido de la base de datos al formato que se usa en la web ----- */
function convertirFormatoGasto(gastoBaseDatos) {
  return {
    id: gastoBaseDatos.id,
    concepto: gastoBaseDatos.concepto,
    importe: gastoBaseDatos.importe ?? 0,
    pagadoPor: gastoBaseDatos.perfil_pagador?.nombre ?? '',
    categoria: gastoBaseDatos.categoria ?? '',
    fecha: gastoBaseDatos.fecha ?? '',
    descripcion: gastoBaseDatos.descripcion ?? '',
    pagado: gastoBaseDatos.pagado ?? false,
    pagadosPor: gastoBaseDatos.pagados_por ?? [],
    numParticipantes: gastoBaseDatos.dividir_entre ?? 0,
    participantes: gastoBaseDatos.participantes ?? null,
    fechaCreacion: gastoBaseDatos.fecha_creacion ?? '',
  };
}

export function useGastos() {
  // Estado para almacenar la lista de gastos del piso
  const [gastos, setGastos] = useState([]);
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);
  // Guardo el id del piso en una referencia para poder usarlo en otras funciones
  const referenciaIdPiso = useRef(null);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar los gastos del piso desde la base de datos ----- */
    async function cargarGastos() {
      try {

        // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus gastos
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosUsuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, salgo sin cargar los gastos
        if (errorUsuario !== null) {
          return;
        }

        // Guardo el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosUsuario !== null && datosUsuario !== undefined) {
          usuarioAutenticado = datosUsuario.user;
        }

        // Si no hay usuario autenticado, salgo sin cargar los gastos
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

        // Si hubo un error o no hay piso asignado, salgo sin cargar los gastos
        if (errorPiso !== null) {
          return;
        }
        if (pisoUsuario === null || pisoUsuario === undefined) {
          return;
        }
        if (pisoUsuario.id_piso === null || pisoUsuario.id_piso === undefined) {
          return;
        }

        // Guardo el id del piso en la referencia para usarlo en otras funciones
        referenciaIdPiso.current = pisoUsuario.id_piso;

        // Calculo el mes actual para cargar solo los gastos de este mes, ordenados del más reciente al más antiguo
        const ahora = new Date();
        const inicioMes = new Date(ahora.getFullYear(), ahora.getMonth(), 1).toISOString();
        const inicioMesSiguiente = new Date(ahora.getFullYear(), ahora.getMonth() + 1, 1).toISOString();

        // Consulto los gastos del mes actual del piso, ordenados del más reciente al más antiguo
        const respuestaGastos = await supabase
          .from('gastos')
          .select('*, perfil_pagador:perfiles!pagado_por(nombre)')
          .eq('id_piso', referenciaIdPiso.current)
          .gte('fecha_creacion', inicioMes)
          .lt('fecha_creacion', inicioMesSiguiente)
          .order('fecha_creacion', { 
            ascending: false 
          });

        const errorGastos = respuestaGastos.error;
        const gastosObtenidos = respuestaGastos.data;

        // Si hubo un error al obtener los gastos, salgo sin guardar nada
        if (errorGastos !== null) {
          return;
        }

        // Si hay gastos, los convierto al formato de la web y los guardo en el estado
        if (gastosObtenidos !== null && gastosObtenidos !== undefined) {
          const gastosFormateados = [];
          for (let i = 0; i < gastosObtenidos.length; i++) {
            gastosFormateados.push(convertirFormatoGasto(gastosObtenidos[i]));
          }
          setGastos(gastosFormateados);
        }

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar los gastos
    cargarGastos();
  }, []);

  /* ----- Función para crear un nuevo gasto en el piso ----- */
  async function crearGasto(formularioGasto) {

    // Si no tenemos el id del piso todavía, no podemos crear el gasto
    if (referenciaIdPiso.current === null || referenciaIdPiso.current === undefined) {
      return;
    }

    // Inserto el nuevo gasto en la base de datos con los datos del formulario
    const respuestaCrear = await supabase
      .from('gastos')
      .insert({
        id_piso: referenciaIdPiso.current,
        concepto: formularioGasto.concepto,
        importe: parseFloat(formularioGasto.importe) || 0,
        pagado_por: formularioGasto.pagadoPor || null,
        categoria: formularioGasto.categoria || null,
        fecha: formularioGasto.fecha || null,
        descripcion: formularioGasto.descripcion || null,
        pagado: false,
        dividir_entre: formularioGasto.numParticipantes || 0,
        participantes: formularioGasto.participantes || null,
      })
      .select('*, perfil_pagador:perfiles!pagado_por(nombre)')
      .single();

    const errorCreacion = respuestaCrear.error;
    const gastoCreado = respuestaCrear.data;

    // Si el gasto se creó correctamente, lo agrego al principio de la lista de gastos para que aparezca arriba
    if (errorCreacion === null && gastoCreado !== null && gastoCreado !== undefined) {
      /* ----- Función para agregar el nuevo gasto al principio de la lista de gastos ----- */
      function agregarGastoAlPrincipio(gastosAnteriores) {
        const nuevosGastos = [convertirFormatoGasto(gastoCreado)];
        for (let i = 0; i < gastosAnteriores.length; i++) {
          nuevosGastos.push(gastosAnteriores[i]);
        }
        return nuevosGastos;
      }
      setGastos(agregarGastoAlPrincipio);
    }
  }

  /* ----- Función para marcar un gasto como pagado o pendiente ----- */
  async function marcarPagado(idGasto) {

    // Busco el gasto en la lista local para obtener su estado actual
    let gastoEncontrado = null;
    for (let i = 0; i < gastos.length; i++) {
      if (gastos[i].id === idGasto) {
        gastoEncontrado = gastos[i];
        break;
      }
    }

    // Si no encuentro el gasto, no hago nada
    if (gastoEncontrado === null || gastoEncontrado === undefined) {
      return;
    }

    // Cambio el estado de pagado al contrario del que tiene ahora
    let nuevoEstadoPagado = true;
    if (gastoEncontrado.pagado === true) {
      nuevoEstadoPagado = false;
    }

    /* ----- Función para actualizar el estado de pagado del gasto en la lista de gastos ----- */
    function actualizarPagado(gastosAnteriores) {
      const gastosActualizados = [];
      // Recorro la lista de gastos y actualizo el gasto que coincide con el id
      for (let i = 0; i < gastosAnteriores.length; i++) {
        if (gastosAnteriores[i].id === idGasto) {
          gastosActualizados.push({ ...gastosAnteriores[i], pagado: nuevoEstadoPagado });
        } else {
          gastosActualizados.push(gastosAnteriores[i]);
        }
      }
      return gastosActualizados;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setGastos(actualizarPagado);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('gastos')
      .update({ pagado: nuevoEstadoPagado })
      .eq('id', idGasto);
  }

  /* ----- Función para marcar el pago individual de una persona en un gasto ----- */
  async function marcarPagadoPorPersona(idGasto, idPersona) {

    // Busco el gasto en la lista local para obtener su estado actual
    let gastoEncontrado = null;
    for (let i = 0; i < gastos.length; i++) {
      if (gastos[i].id === idGasto) {
        gastoEncontrado = gastos[i];
        break;
      }
    }

    // Si no encuentro el gasto, no hago nada
    if (gastoEncontrado === null || gastoEncontrado === undefined) {
      return;
    }

    // Compruebo si la persona ya ha pagado su parte
    let yaPago = false;
    for (let i = 0; i < gastoEncontrado.pagadosPor.length; i++) {
      if (gastoEncontrado.pagadosPor[i] === idPersona) {
        yaPago = true;
        break;
      }
    }

    /* Creo una nueva lista actualizada, para actualizar el estado local rápidamente. 
    Si ya había pagado, quito a la persona de la lista, y si no había pagado, añado a la persona a la lista */
    const nuevosPagados = [];
    if (yaPago) {
      // Si ya había pagado, copio la lista actual pero quitando a la persona 
      for (let i = 0; i < gastoEncontrado.pagadosPor.length; i++) {
        if (gastoEncontrado.pagadosPor[i] !== idPersona) {
          nuevosPagados.push(gastoEncontrado.pagadosPor[i]);
        }
      }
    } else {
      // Si no había pagado, copio la lista actual y añado a la persona al final
      for (let i = 0; i < gastoEncontrado.pagadosPor.length; i++) {
        nuevosPagados.push(gastoEncontrado.pagadosPor[i]);
      }
      nuevosPagados.push(idPersona);
    }

    /* ----- Función para actualizar el estado del gasto en la lista de gastos ----- */
    function actualizarPagadosPor(gastosAnteriores) {
      const gastosActualizados = [];
      for (let i = 0; i < gastosAnteriores.length; i++) {
        if (gastosAnteriores[i].id === idGasto) {
          gastosActualizados.push({ ...gastosAnteriores[i], pagadosPor: nuevosPagados });
        } else {
          gastosActualizados.push(gastosAnteriores[i]);
        }
      }
      return gastosActualizados;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setGastos(actualizarPagadosPor);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('gastos')
      .update({ pagados_por: nuevosPagados })
      .eq('id', idGasto);
  }

  /* ----- Función para eliminar un gasto ----- */
  async function eliminarGasto(idGasto) {

    /* ----- Función para quitar un gasto de la lista de gastos ----- */
    function quitarGasto(gastosAnteriores) {
      const gastosSinElEliminado = [];
      for (let i = 0; i < gastosAnteriores.length; i++) {
        if (gastosAnteriores[i].id !== idGasto) {
          gastosSinElEliminado.push(gastosAnteriores[i]);
        }
      }
      return gastosSinElEliminado;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setGastos(quitarGasto);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('gastos')
      .delete()
      .eq('id', idGasto);
  }

  // Devuelvo los gastos, el estado de carga y todas las funciones
  return { gastos, cargando, crearGasto, marcarPagado, marcarPagadoPorPersona, eliminarGasto};
}
