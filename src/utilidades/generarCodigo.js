/* generarCodigo.js: Genera un código de invitación aleatorio de 6 caracteres´
Se usa en: ModalInvitarUsuario
Ejemplo: "ABC123" */

export function generarCodigo() {
  const caracteresPosibles = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let codigo = '';
  // Repito 6 veces para construir el código carácter a carácter
  for (let i = 0; i < 6; i++) {
    const indiceAleatorio = Math.floor(Math.random() * caracteresPosibles.length);
    codigo = codigo + caracteresPosibles[indiceAleatorio];
  }
  return codigo;
}
