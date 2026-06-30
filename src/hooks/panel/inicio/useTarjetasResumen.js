/* useTarjetasResumen.js: Hook para calcular las 4 tarjetas de resumen del panel de inicio.
Usa los hooks useTareas, useGastos, useCompra y useNotas para obtener los datos del piso */
import { useTareas } from '../../piso/useTareas.js'
import { useGastos } from '../../piso/useGastos.js'
import { useCompra } from '../../piso/useCompra.js'
import { useNotas } from '../../piso/useNotas.js'

/* ----- Función para calcular la tarjeta de tareas pendientes ----- */
function calcularTarjetaTareas(tareas) {
  // Cuento las tareas que no están completadas
  let numeroPendientes = 0;
  for (let i = 0; i < tareas.length; i++) {
    if (tareas[i].completada !== true) {
      numeroPendientes = numeroPendientes + 1;
    }
  }
  // Elijo el texto según si hay tareas pendientes o no
  let valorTexto = '';
  if (numeroPendientes > 0) {
    valorTexto = String(numeroPendientes);
  } else {
    valorTexto = 'Sin tareas';
  }
  return {
    titulo: 'Tareas pendientes',
    valor: valorTexto,
    descripcion: 'Tareas pendientes de completar',
  };
}

/* ----- Función para calcular la tarjeta de gastos del mes ----- */
function calcularTarjetaGastos(gastos) {
  // Elijo el texto según el número de gastos (singular, plural o ninguno)
  let valorTexto = '';
  if (gastos.length === 0) {
    valorTexto = 'Sin gastos';
  } else if (gastos.length === 1) {
    valorTexto = '1 gasto';
  } else {
    valorTexto = gastos.length + ' gastos';
  }
  return {
    titulo: 'Gastos del mes',
    valor: valorTexto,
    descripcion: 'Total de gastos registrados',
  };
}

/* ----- Función para calcular la tarjeta de productos pendientes de comprar ----- */
function calcularTarjetaCompra(productos) {
  // Cuento los productos que no están comprados todavía
  let productosPendientes = 0;
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].comprado !== true) {
      productosPendientes = productosPendientes + 1;
    }
  }
  // Elijo el texto según el número de productos pendientes
  let valorTexto = '';
  if (productosPendientes === 0) {
    valorTexto = 'Lista vacía';
  } else if (productosPendientes === 1) {
    valorTexto = '1 producto';
  } else {
    valorTexto = productosPendientes + ' productos';
  }
  return {
    titulo: 'Lista de la compra',
    valor: valorTexto,
    descripcion: 'Productos pendientes de comprar',
  };
}

/* ----- Función para calcular la tarjeta de notas ----- */
function calcularTarjetaNotas(notas) {
  // Elijo el texto según el número de notas (singular, plural o ninguna)
  let valorTexto = '';
  if (notas.length === 0) {
    valorTexto = 'Sin notas';
  } else if (notas.length === 1) {
    valorTexto = '1 nota';
  } else {
    valorTexto = notas.length + ' notas';
  }
  return {
    titulo: 'Notas',
    valor: valorTexto,
    descripcion: 'Notas guardadas del piso',
  };
}

export function useTarjetasResumen() {
  // Obtengo las tareas, gastos, productos y notas del piso usando los hooks correspondientes
  const { tareas, cargando: cargandoTareas } = useTareas();
  const { gastos, cargando: cargandoGastos } = useGastos();
  const { productos, cargando: cargandoProductos } = useCompra();
  const { notas, cargando: cargandoNotas } = useNotas();

  // Si alguno de los hooks está cargando, el estado de carga general es true
  let cargando = false;
  if (cargandoTareas === true) { 
    cargando = true; 
  }
  if (cargandoGastos === true) { 
    cargando = true; 
  }
  if (cargandoProductos === true) { 
    cargando = true; 
  }
  if (cargandoNotas === true) { 
    cargando = true; 
  }

  // Calculo cada tarjeta usando las funciones correspondientes
  const tarjetaDeTareas = calcularTarjetaTareas(tareas);
  const tarjetaDeGastos = calcularTarjetaGastos(gastos);
  const tarjetaDeCompra = calcularTarjetaCompra(productos);
  const tarjetaDeNotas = calcularTarjetaNotas(notas);

  // Uno las 4 tarjetas en un array en el orden que se mostrarán
  const tarjetas = [tarjetaDeTareas, tarjetaDeGastos, tarjetaDeCompra, tarjetaDeNotas];

  // Devuelvo las tarjetas y el estado de carga para que el componente las muestre
  return { tarjetas, cargando };
}
