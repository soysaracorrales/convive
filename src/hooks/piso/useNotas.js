/* useNotas: Hook personalizado para gestionar las notas del piso. Carga las notas desde la base de datos,
y crea las funciones para crear y eliminar notas. 
Primero se actualizan los datos localmente para que los cambios se vean de forma inmediata, y luego se sincronizan con la base de datos */
import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../libreria/supabase.js'

/* ----- Función para convertir el formato de una nota obtenida de la base de datos al formato que se usa en la web ----- */
function convertirFormatoNota(notaBaseDatos) {
  return {
    id: notaBaseDatos.id,
    titulo: notaBaseDatos.titulo,
    contenido: notaBaseDatos.contenido ?? '',
    creadoPor: notaBaseDatos.creado_por ?? '',
    fechaCreacion: notaBaseDatos.fecha_creacion ?? '',
  };
}

export function useNotas() {
  // Estado para almacenar la lista de notas del piso
  const [notas, setNotas] = useState([]);
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);
  // Referencia al id del piso del usuario, para las consultas a la base de datos
  const referenciaIdPiso = useRef(null);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar las notas del piso desde la base de datos ----- */
    async function cargarNotas() {
      try {

        // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus notas
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosUsuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, salgo sin cargar las notas
        if (errorUsuario !== null) {
          return;
        }

        // Guardo el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosUsuario !== null && datosUsuario !== undefined) {
          usuarioAutenticado = datosUsuario.user;
        }

        // Si no hay usuario autenticado, salgo sin cargar las notas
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

        // Si hubo un error o no hay piso asignado, salgo sin cargar las notas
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

        // Consulto la tabla "notas" para obtener las notas del piso, ordenadas de la más reciente a la más antigua
        const respuestaNotas = await supabase
          .from('notas')
          .select('*')
          .eq('id_piso', referenciaIdPiso.current)
          .order('fecha_creacion', {
            ascending: false
          });

        const errorNotas = respuestaNotas.error;
        const notasObtenidas = respuestaNotas.data;

        // Si hubo un error al obtener las notas, salgo sin guardar nada
        if (errorNotas !== null) {
          return;
        }

        // Si hay notas, las convierto al formato de la web y las guardo en el estado
        if (notasObtenidas !== null && notasObtenidas !== undefined) {
          const notasFormateadas = [];
          for (let i = 0; i < notasObtenidas.length; i++) {
            notasFormateadas.push(convertirFormatoNota(notasObtenidas[i]));
          }
          setNotas(notasFormateadas);
        }

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar las notas
    cargarNotas();
  }, []);

  /* ----- Función para crear una nueva nota ----- */
  async function crearNota(formularioNota) {

    // Si no hay id del piso, no se puede crear la nota
    if (referenciaIdPiso.current === null || referenciaIdPiso.current === undefined) {
      return;
    }

    // Inserto en la tabla "notas" una nueva nota con los datos del formulario
    const respuestaCrear = await supabase
      .from('notas')
      .insert({
        id_piso: referenciaIdPiso.current,
        titulo: formularioNota.titulo,
        contenido: formularioNota.contenido || null,
        creado_por: formularioNota.creadoPor || null,
      })
      .select()
      .single();

    const errorCrear = respuestaCrear.error;
    const notaCreada = respuestaCrear.data;

    // Si la nota se crea correctamente, la añado al principio de la lista para que aparezca arriba
    if (errorCrear === null && notaCreada !== null && notaCreada !== undefined) {
      /* ----- Función para agregar la nueva nota al principio de la lista de notas ----- */
      function agregarNotaAlPrincipio(notasAnteriores) {
        const nuevasNotas = [convertirFormatoNota(notaCreada)];
        for (let i = 0; i < notasAnteriores.length; i++) {
          nuevasNotas.push(notasAnteriores[i]);
        }
        return nuevasNotas;
      }
      setNotas(agregarNotaAlPrincipio);
    }
  }

  /* ----- Función para eliminar una nota ----- */
  async function eliminarNota(idNota) {

    /* ----- Función para quitar una nota de la lista de notas ----- */
    function quitarNota(notasAnteriores) {
      const notasRestantes = [];
      for (let i = 0; i < notasAnteriores.length; i++) {
        if (notasAnteriores[i].id !== idNota) {
          notasRestantes.push(notasAnteriores[i]);
        }
      }
      return notasRestantes;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setNotas(quitarNota);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('notas')
      .delete()
      .eq('id', idNota);
  }

  // Devuelvo las notas, el estado de carga y las funciones para gestionarlas
  return { notas, cargando, crearNota, eliminarNota };
}
