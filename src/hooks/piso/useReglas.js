/* useReglas: Hook personalizado para gestionar las reglas del piso. Carga las reglas desde la base de datos,
y crea las funciones para crear y eliminar reglas.
Primero se actualizan los datos localmente para que los cambios se vean de forma inmediata, y luego se sincronizan con la base de datos */
import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../libreria/supabase.js'

/* ----- Función para convertir el formato de una regla obtenida de la base de datos al formato que se usa en la web ----- */
function convertirFormatoRegla(reglaBaseDatos) {
  return {
    id: reglaBaseDatos.id,
    texto: reglaBaseDatos.texto,
    fechaCreacion: reglaBaseDatos.fecha_creacion ?? '',
  };
}

export function useReglas() {
  // Estado para almacenar la lista de reglas del piso
  const [reglas, setReglas] = useState([]);
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);
  // Referencia al id del piso del usuario, para las consultas a la base de datos
  const referenciaIdPiso = useRef(null);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar las reglas del piso desde la base de datos ----- */
    async function cargarReglas() {
      try {

        // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus reglas
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosUsuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, salgo sin cargar las reglas
        if (errorUsuario !== null) {
          return;
        }

        // Guardo el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosUsuario !== null && datosUsuario !== undefined) {
          usuarioAutenticado = datosUsuario.user;
        }

        // Si no hay usuario autenticado, salgo sin cargar las reglas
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

        // Si hubo un error o no hay piso asignado, salgo sin cargar las reglas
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

        // Consulto la tabla "reglas" para obtener las reglas del piso, ordenadas de la más antigua a la más reciente
        const respuestaReglas = await supabase
          .from('reglas')
          .select('*')
          .eq('id_piso', referenciaIdPiso.current)
          .order('fecha_creacion', {
            ascending: true
          });

        const errorReglas = respuestaReglas.error;
        const reglasObtenidas = respuestaReglas.data;

        // Si hubo un error al obtener las reglas, salgo sin guardar nada
        if (errorReglas !== null) {
          return;
        }

        // Si hay reglas, las convierto al formato de la web y las guardo en el estado
        if (reglasObtenidas !== null && reglasObtenidas !== undefined) {
          const reglasFormateadas = [];
          for (let i = 0; i < reglasObtenidas.length; i++) {
            reglasFormateadas.push(convertirFormatoRegla(reglasObtenidas[i]));
          }
          setReglas(reglasFormateadas);
        }

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar las reglas
    cargarReglas();
  }, []);

  /* ----- Función para crear una nueva regla ----- */
  async function crearRegla(texto) {

    // Si no hay id del piso o el texto está vacío, no se puede crear la regla
    if (referenciaIdPiso.current === null || referenciaIdPiso.current === undefined) {
      return;
    }
    if (!texto.trim()) {
      return;
    }

    // Inserto en la tabla "reglas" una nueva regla con el texto proporcionado
    const respuestaCrear = await supabase
      .from('reglas')
      .insert({
        id_piso: referenciaIdPiso.current,
        texto: texto.trim(),
      })
      .select()
      .single();

    const errorCrear = respuestaCrear.error;
    const reglaCreada = respuestaCrear.data;

    // Si la regla se crea correctamente, la añado al final de la lista
    if (errorCrear === null && reglaCreada !== null && reglaCreada !== undefined) {
      /* ----- Función para agregar la nueva regla al final de la lista de reglas ----- */
      function agregarReglaAlFinal(reglasAnteriores) {
        const nuevasReglas = [];
        for (let i = 0; i < reglasAnteriores.length; i++) {
          nuevasReglas.push(reglasAnteriores[i]);
        }
        nuevasReglas.push(convertirFormatoRegla(reglaCreada));
        return nuevasReglas;
      }
      setReglas(agregarReglaAlFinal);
    }
  }

  /* ----- Función para eliminar una regla ----- */
  async function eliminarRegla(idRegla) {

    /* ----- Función para quitar una regla de la lista de reglas ----- */
    function quitarRegla(reglasAnteriores) {
      const reglasRestantes = [];
      for (let i = 0; i < reglasAnteriores.length; i++) {
        if (reglasAnteriores[i].id !== idRegla) {
          reglasRestantes.push(reglasAnteriores[i]);
        }
      }
      return reglasRestantes;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setReglas(quitarRegla);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('reglas')
      .delete()
      .eq('id', idRegla);
  }

  // Devuelvo las reglas, el estado de carga y las funciones para gestionarlas
  return { reglas, cargando, crearRegla, eliminarRegla };
}
