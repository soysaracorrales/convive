/* fechaActividadInicio.js: Convierte una fecha ISO en texto relativo al momento actual.
Se usa en: TarjetaActividadReciente.
Ejemplo: "hace 5 min" / "hace 2 h" / "hace 3 d" / "2 may." */

export function fechaActividadInicio(fecha) {
  // Si no se recibe una fecha válida, devuelvo una cadena vacía
  if (!fecha) {
    return '';
  }

  // Calculo la diferencia entre la fecha actual y la fecha recibida en milisegundos
  const fechaAhora = Date.now();
  const fechaEnMilisegundos = new Date(fecha).getTime();
  const diferenciaEnMilisegundos = fechaAhora - fechaEnMilisegundos;

  // Convierto la diferencia en minutos
  const milisegundosPorMinuto = 60000;
  const minutos = Math.floor(diferenciaEnMilisegundos / milisegundosPorMinuto);

  // Si ha pasado menos de 1 minuto, muestro "ahora mismo"
  if (minutos < 1) {
    return 'ahora mismo';
  }

  // Si ha pasado menos de 1 hora, muestro los minutos
  if (minutos < 60) {
    return `hace ${minutos} min`;
  }

  // Convierto los minutos a horas
  const horas = Math.floor(minutos / 60);

  // Si ha pasado menos de 24 horas, muestro las horas
  if (horas < 24) {
    return `hace ${horas} h`;
  }

  // Convierto las horas a días
  const dias = Math.floor(horas / 24);

  // Si ha pasado menos de 1 semana, muestro los días
  if (dias < 7) {
    return `hace ${dias} d`;
  }

  // Si ha pasado más de una semana, muestro la fecha completa en formato "día mes"
  const fechaFormateada = new Date(fecha);
  const fechaFinal = fechaFormateada.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  return fechaFinal;
}
