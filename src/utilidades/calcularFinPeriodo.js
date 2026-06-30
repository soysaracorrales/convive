/* calcularFinPeriodo.js: Función que calcula cuántos días quedan hasta que acabe el período de un turno y la fecha límite en texto.
Se usa en: TarjetaTurno.jsx.
Ejemplo: { dias: 3, fechaTexto: "31 may. 2026" } */

export function calcularFinPeriodo(frecuencia) {
  // Obtengo la fecha actual y la pongo a las 00:00:00 para comparar solo por días
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  let fin;

  // Si la frecuencia es diaria, el fin del período es hoy mismo
  if (frecuencia === 'Diario') {
    fin = new Date(hoy);

  } else if (frecuencia === 'Semanal') {
    // Si la frecuencia es semanal, calculo el próximo domingo como fin del período
    fin = new Date(hoy);
    const diaSemana = hoy.getDay();
    const diasHastaDomingo = diaSemana === 0 ? 0 : 7 - diaSemana;
    fin.setDate(hoy.getDate() + diasHastaDomingo);

  } else if (frecuencia === 'Quincenal') {
    // Si la frecuencia es quincenal, calculo el próximo domingo y luego sumo 7 días para obtener el fin del período
    fin = new Date(hoy);
    const diaSemana = hoy.getDay();
    const diasHastaDomingo = diaSemana === 0 ? 0 : 7 - diaSemana;
    fin.setDate(hoy.getDate() + diasHastaDomingo + 7);
    
  } else if (frecuencia === 'Mensual') {
    // Si la frecuencia es mensual, calculo el último día del mes actual como fin del período
    fin = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);
  }

  // Si no se pudo calcular el fin del período, no hago nada
  if (!fin) {
    return null;
  }

  // Calculo los días restantes hasta el fin del período y formateo la fecha
  const dias = Math.floor((fin - hoy) / (1000 * 60 * 60 * 24));

  // Formateo la fecha límite en texto con formato "día mes año" en español
  const fechaTexto = fin.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return { dias, fechaTexto };
}