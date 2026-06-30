/* obtenerIds.js: Extrae los IDs de usuario de un array de miembros del piso.
Se usa en: usePerfil, useMiembrosPiso.
Ejemplo: [4, 7] */

export function obtenerIds(miembros) {

  // Recorro el array de miembros y devuelvo solo sus identificadores de usuario
  const ids = miembros.map(miembro => miembro.id_usuario);
  return ids;
}
