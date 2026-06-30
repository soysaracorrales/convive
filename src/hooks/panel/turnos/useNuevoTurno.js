/* useNuevoTurno.js: Hook para gestionar el formulario del modal de nuevo turno de limpieza.
Contiene los estados y los manejadores del formulario */
import { useState } from 'react'

export function useNuevoTurno() {
  // Estado para almacenar los datos del formulario del nuevo turno
  const [datosTurno, setDatosTurno] = useState({
    titulo: '',
    descripcion: '',
    asignadoA: '',
    categoria: '',
    prioridad: 'Media',
    fechaLimite: '',
  });

  // Devuelvo los datos del formulario y la función para actualizarlos
  return { datosTurno, setDatosTurno };
}
