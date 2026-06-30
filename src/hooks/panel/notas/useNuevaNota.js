/* useNuevaNota.js: Hook para gestionar el formulario del modal de nueva nota.
Contiene los estados y los manejadores del formulario */
import { useState } from 'react'

export function useNuevaNota() {
  // Estado para almacenar los datos del formulario de la nueva nota
  const [datosNota, setDatosNota] = useState({
    titulo: '',
    contenido: '',
  });

  // Devuelvo los datos del formulario y la función para actualizarlos
  return { datosNota, setDatosNota };
}
