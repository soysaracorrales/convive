/* fechaLimiteTarjeta.js: Formatea una fecha ISO en texto con día, mes abreviado y año en español.
Se usa en: TarjetaTarea, TarjetaGasto, TarjetaProducto, TarjetaFestivos, TablaPisosAdmin, TablaPersonasAdmin, PersonasSinPisoAdmin, TarjetasResumen (admin).
Ejemplo: "25 oct. 2025" */

export function fechaLimiteTarjeta(fecha) {
  // Si no se recibe una fecha válida, devuelvo un mensaje de error
  if (!fecha) {
    return 'Fecha no disponible';
  }

  /* Si viene una fecha en formato ISO (con 'T'), la convierto directamente a un objeto Date.
  Si no, añado 'T12:00:00' para evitar problemas de zona horaria antes de convertirla */
  const fechaObjeto = fecha.includes('T') ? new Date(fecha) : new Date(fecha + 'T12:00:00');

  // Formateo la fecha en texto con formato "día mes año" en español usando toLocaleDateString
  const fechaFormateada = fechaObjeto.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return fechaFormateada;
}
