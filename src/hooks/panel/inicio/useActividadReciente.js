/* useActividadReciente.js: Hook para calcular las actividades recientes del piso.
Combina tareas, gastos, productos de la compra y notas, y devuelve las 3 más recientes */
import { useTareas } from '../../piso/useTareas.js'
import { useGastos } from '../../piso/useGastos.js'
import { useCompra } from '../../piso/useCompra.js'
import { useNotas } from '../../piso/useNotas.js'

/* ----- Función para calcular las actividades recientes combinando tareas, gastos, productos y notas ----- */
function calcularActividadesRecientes(tareas, gastos, productos, notas) {

  // Creo una lista con todas las actividades de los distintos tipos
  const todasLasActividades = [];

  // Añado una actividad por cada tarea
  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];
    // Si la tarea no tiene autor, uso "Alguien" como texto alternativo
    let autorTexto = 'Alguien';
    if (tarea.creadoPor) {
      autorTexto = tarea.creadoPor;
    }
    // Añado la tarea a la lista de actividades
    todasLasActividades.push({
      tipo: 'tarea',
      texto: autorTexto + ' añadió una tarea: ' + tarea.titulo,
      fecha: tarea.fechaCreacion,
    });
  }

  // Añado una actividad por cada gasto
  for (let i = 0; i < gastos.length; i++) {
    const gasto = gastos[i];
    let autorTexto = 'Alguien';
    if (gasto.pagadoPor) {
      autorTexto = gasto.pagadoPor;
    }
    // Añado el gasto a la lista de actividades
    todasLasActividades.push({
      tipo: 'gasto',
      texto: autorTexto + ' registró un nuevo gasto: ' + gasto.concepto,
      fecha: gasto.fechaCreacion,
    });
  }

  // Añado una actividad por cada producto de la lista de la compra
  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];
    let autorTexto = 'Alguien';
    if (producto.añadidoPor) {
      autorTexto = producto.añadidoPor;
    }
    // Añado el producto a la lista de actividades
    todasLasActividades.push({
      tipo: 'compra',
      texto: autorTexto + ' añadió a la lista: ' + producto.nombre,
      fecha: producto.fechaCreacion,
    });
  }

  // Añado una actividad por cada nota
  for (let i = 0; i < notas.length; i++) {
    const nota = notas[i];
    let autorTexto = 'Alguien';
    if (nota.creadoPor) {
      autorTexto = nota.creadoPor;
    }
    // Añado la nota a la lista de actividades
    todasLasActividades.push({
      tipo: 'nota',
      texto: autorTexto + ' añadió una nota: ' + nota.titulo,
      fecha: nota.fechaCreacion,
    });
  }

  // Filtro la lista de actividades para quedarme solo con las que tienen fecha
  const actividadesConFecha = [];
  for (let i = 0; i < todasLasActividades.length; i++) {
    if (todasLasActividades[i].fecha) {
      actividadesConFecha.push(todasLasActividades[i]);
    }
  }

  // Ordeno las actividades por fecha, de más reciente a más antigua
  actividadesConFecha.sort(function(a, b) {
    const fechaB = new Date(b.fecha);
    const fechaA = new Date(a.fecha);
    return fechaB - fechaA;
  });

  // Me quedo solo con las 8 actividades más recientes
  const actividadesRecientes = [];
  for (let i = 0; i < actividadesConFecha.length && i < 8; i++) {
    actividadesRecientes.push(actividadesConFecha[i]);
  }

  return actividadesRecientes;
}

export function useActividadReciente() {
  // Obtengo los datos de tareas, gastos, productos y notas usando los hooks correspondientes
  const { tareas, cargando: cargandoTareas } = useTareas();
  const { gastos, cargando: cargandoGastos } = useGastos();
  const { productos, cargando: cargandoProductos } = useCompra();
  const { notas, cargando: cargandoNotas } = useNotas();

  const cargando = cargandoTareas || cargandoGastos || cargandoProductos || cargandoNotas;

  // Calculo las actividades recientes combinando los datos de tareas, gastos, productos y notas
  const actividades = calcularActividadesRecientes(tareas, gastos, productos, notas);

  // Devuelvo las actividades recientes para que el componente las muestre
  return { actividades, cargando };
}
