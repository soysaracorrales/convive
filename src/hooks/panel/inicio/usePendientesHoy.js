/* usePendientesHoy.js: Hook para calcular los eventos del día actual del piso.
Comprueba cumpleaños de compañeros, tareas con fecha límite hoy, gastos y productos pendientes */
import { useState, useEffect } from 'react'
import { supabase } from '../../../libreria/supabase.js'
import { useTareas } from '../../piso/useTareas.js'
import { useGastos } from '../../piso/useGastos.js'
import { useCompra } from '../../piso/useCompra.js'

/* ----- Función para calcular los pendientes del día combinando tareas, gastos, compañeros y productos ----- */
function calcularPendientesHoy(tareas, gastos, companeros, productos) {

  // Obtengo la fecha de hoy para comparar con las fechas de tareas, gastos y productos
  const ahora = new Date();
  const mesHoy = ahora.getMonth() + 1;
  const diaHoy = ahora.getDate();
  const anioHoy = ahora.getFullYear();

  // Uso padStart para asegurar que el mes y el día tengan dos dígitos
  const mes = String(mesHoy).padStart(2, '0');
  const dia = String(diaHoy).padStart(2, '0');

  // Creo una cadena con la fecha de hoy en formato YYYY-MM-DD para comparar con las fechas de tareas, gastos y productos
  const fechaHoyCadena = anioHoy + '-' + mes + '-' + dia;

  // Creo una lista para guardar los pendientes del día
  const pendientes = [];

  // Recorro la lista de compañeros para encontrar los que tienen cumpleaños hoy
  for (let i = 0; i < companeros.length; i++) {
    const companero = companeros[i];
    // Si no tiene fecha de cumpleaños guardada, paso al siguiente
    if (companero.fecha_cumpleanos === null || companero.fecha_cumpleanos === undefined) {
      continue;
    }

    // Separo la fecha del cumpleaños en partes para comparar solo el día y el mes
    const partesDelCumple = companero.fecha_cumpleanos.split('-');
    const mesCumple = Number(partesDelCumple[1]);
    const diaCumple = Number(partesDelCumple[2]);

    // Si el mes y el día del cumpleaños coinciden con el mes y día de hoy, añado un pendiente de cumpleaños
    if (mesCumple === mesHoy && diaCumple === diaHoy) {
      let textoCumpleanos = '';
      if (companero.esUsuarioActual) {
        textoCumpleanos = '¡Hoy es tu cumpleaños!';
      } else {
        textoCumpleanos = 'Hoy es el cumpleaños de ' + companero.nombre;
      }

      // Añado el pendiente de cumpleaños a la lista de pendientes del día
      pendientes.push({
        tipo: 'cumpleanos',
        texto: textoCumpleanos,
        extra: null,
      });
    }
  }

  // Recorro las tareas para encontrar las que tienen fecha límite hoy y no están completadas
  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];
    if (tarea.fechaLimite === fechaHoyCadena && tarea.completada !== true) {
      // Añado el pendiente de tarea a la lista de pendientes del día
      pendientes.push({
        tipo: 'tarea',
        texto: tarea.titulo,
        extra: tarea.prioridad,
      });
    }
  }

  // Recorro los gastos para encontrar los que tienen fecha de hoy y no están pagados
  for (let i = 0; i < gastos.length; i++) {
    const gasto = gastos[i];
    if (gasto.fecha === fechaHoyCadena && gasto.pagado !== true) {
      // Añado el pendiente de gasto a la lista de pendientes del día
      pendientes.push({
        tipo: 'gasto',
        texto: gasto.concepto,
        extra: gasto.importe + '€',
      });
    }
  }

  // Recorro los productos para encontrar los que tienen fecha límite hoy y no están comprados
  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];
    if (producto.fechaLimite === fechaHoyCadena && producto.comprado !== true) {
      // Si el producto tiene cantidad, la añado al texto del pendiente, si no, dejo solo el nombre
      let cantidadExtra = null;
      if (producto.cantidad) {
        cantidadExtra = producto.cantidad;
      }
      pendientes.push({
        tipo: 'compra',
        texto: producto.nombre,
        extra: cantidadExtra,
      });
    }
  }

  return pendientes;
}

export function usePendientesHoy() {
  // Estado para guardar los compañeros del piso con su fecha de cumpleaños
  const [companeros, setCompaneros] = useState([]);
  const [cargandoCompaneros, setCargandoCompaneros] = useState(true);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {
    /* ----- Función para cargar los compañeros del piso con su fecha de cumpleaños ----- */
    async function cargarCompaneros() {
      try {
        // Obtengo el usuario que ha iniciado sesión para saber a qué piso pertenece y cargar sus compañeros
        const respuestaUsuario = await supabase.auth.getUser();
        const usuarioAutenticado = respuestaUsuario.data.user;

        // Si no hay usuario autenticado, no cargo los compañeros
        if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
          return;
        }

        // Busco en qué piso está el usuario para cargar a sus compañeros de ese piso
        const respuestaMiembro = await supabase
          .from('miembros_piso')
          .select('id_piso')
          .eq('id_usuario', usuarioAutenticado.id)
          .single();

        const miembro = respuestaMiembro.data;

        // Si el usuario no tiene piso asignado, no cargo los compañeros
        if (miembro === null || miembro === undefined || miembro.id_piso === null || miembro.id_piso === undefined) {
          return;
        }

        // Busco todos los miembros del piso 
        const respuestaMiembros = await supabase
          .from('miembros_piso')
          .select('id_usuario')
          .eq('id_piso', miembro.id_piso);

        const miembros = respuestaMiembros.data;

        // Si no hay miembros, no cargo los compañeros
        if (miembros === null || miembros === undefined || miembros.length === 0) {
          return;
        }

        // Guardo todos los ids de los miembros en una lista
        const ids = [];
        for (let i = 0; i < miembros.length; i++) {
          ids.push(miembros[i].id_usuario);
        }

        // Busco los perfiles de todos los miembros para obtener su nombre y fecha de cumpleaños
        const respuestaPerfiles = await supabase
          .from('perfiles')
          .select('id, nombre, fecha_cumpleanos')
          .in('id', ids);

        const perfiles = respuestaPerfiles.data;

        // Si hay perfiles, creo la lista de compañeros con los datos que necesito
        if (perfiles !== null && perfiles !== undefined) {
          const listaCompaneros = [];
          for (let i = 0; i < perfiles.length; i++) {
            const perfil = perfiles[i];
            /* Añado a la lista de compañeros los datos que necesito para mostrar los pendientes de cumpleaños, 
            además de guardar si este compañero es el usuario actual para mostrar un texto diferente en su cumpleaños */ 
            listaCompaneros.push({
              id: perfil.id,
              nombre: perfil.nombre,
              fecha_cumpleanos: perfil.fecha_cumpleanos,
              esUsuarioActual: perfil.id === usuarioAutenticado.id,
            });
          }
          setCompaneros(listaCompaneros);
        }

      } catch {
        // Si ocurre algún error durante la carga, dejo la lista vacía
      } finally {
        setCargandoCompaneros(false);
      }
    }

    cargarCompaneros();
  }, []);

  // Obtengo las tareas, gastos y productos desde sus hooks correspondientes
  const { tareas, cargando: cargandoTareas } = useTareas();
  const { gastos, cargando: cargandoGastos } = useGastos();
  const { productos, cargando: cargandoProductos } = useCompra();

  const cargando = cargandoCompaneros || cargandoTareas || cargandoGastos || cargandoProductos;

  // Calculo los pendientes del día combinando todos los datos de tareas, gastos, compañeros y productos
  const pendientesHoy = calcularPendientesHoy(tareas, gastos, companeros, productos);

  // Devuelvo los pendientes de hoy para que el componente los muestre
  return { pendientesHoy, cargando };
}
