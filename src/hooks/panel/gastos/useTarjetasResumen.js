/* useTarjetasResumen.js: Hook para calcular los valores de las tarjetas de resumen de gastos.
Usa las funciones de calcularResumenGastos para obtener el total, la parte propia, lo que me deben y lo que debo */
import { formatearImporte } from '../../../utilidades/formatearImporte.js'
import { calcularTotalGastos, calcularMiParte, calcularMeDeben, calcularDebo } from '../../../utilidades/calcularResumenGastos.js'

export function useTarjetasResumen({ gastos, usuarioNombre, companeros }) {
  // Calculo los valores para cada tarjeta de resumen usando las funciones importadas
  const total = calcularTotalGastos(gastos);
  const miParte = calcularMiParte(gastos, usuarioNombre, companeros);
  const meDeben = calcularMeDeben(gastos, usuarioNombre, companeros);
  const debo = calcularDebo(gastos, usuarioNombre, companeros);

  // Creo el texto para mostrar el número de gastos este mes, con singular o plural según corresponda
  let textoNumeroGastos = '';
  if (gastos.length === 1) {
    textoNumeroGastos = '1 gasto este mes';
  } else {
    textoNumeroGastos = gastos.length + ' gastos este mes';
  }

  // Creo un array de objetos para cada tarjeta de resumen, con su título, valor formateado y descripción
  const tarjetas = [
    {
      titulo: 'Total de gastos este mes',
      valor: formatearImporte(total),
      descripcion: textoNumeroGastos,
    },
    {
      titulo: 'Mi parte',
      valor: formatearImporte(miParte),
      descripcion: 'tu parte proporcional este mes',
    },
    {
      titulo: 'Me deben',
      valor: formatearImporte(meDeben),
      descripcion: 'pendiente de cobrar a compañeros',
    },
    {
      titulo: 'Debo',
      valor: formatearImporte(debo),
      descripcion: 'pendiente de pagar a compañeros',
    },
  ];

  // Devuelvo las tarjetas con los valores calculados
  return { tarjetas };
}
