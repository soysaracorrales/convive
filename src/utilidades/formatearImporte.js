/* formatearImporte.js: Convierte un número en texto con formato de euros (dos decimales y separador de miles).
Se usa en: TarjetaGasto, ModalNuevoGasto, useNuevoGasto, useTarjetasResumen.
Ejemplo: "1.250,00 €" */

export function formatearImporte(importe) {

  // Convierto el importe recibido a número para asegurarme de que es un tipo numérico
  const numero = Number(importe);

  // Formateo el número con dos decimales y el formato local de España
  const numeroFormateado = numero.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Agrego el símbolo de euro al final del número formateado
  const importeFormateado = `${numeroFormateado} €`;
  return importeFormateado;
}
