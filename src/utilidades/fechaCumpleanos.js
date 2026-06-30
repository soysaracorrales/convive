/* fechaCumpleanos.js: Formatea una fecha de cumpleaños mostrando solo el día y el mes en español (sin año).
Se usa en: TarjetaCumpleanos.
Ejemplo:"25 de octubre" */

export function formatearFechaCumpleanos(fecha) {
  // Si no se recibe una fecha válida, devuelvo una cadena vacía
  if (!fecha) {
    return '';
  }

  // Extraigo el mes y el día de la fecha recibida
  const [, mes, dia] = fecha.split('-');

  // Array con los nombres de los meses en español
  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

  // Formateo la fecha en texto con el formato "día de mes" usando el día y el nombre del mes correspondiente
  const fechaFormateada = `${parseInt(dia)} de ${meses[parseInt(mes) - 1]}`;
  return fechaFormateada;
}
