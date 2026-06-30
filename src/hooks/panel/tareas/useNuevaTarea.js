/* useNuevaTarea.js: Hook para gestionar el formulario del modal de nueva tarea.
Contiene los estados y los manejadores del formulario */
import { useState } from 'react'

export function useNuevaTarea() {
  // Estado para almacenar los datos del formulario de la nueva tarea
  const [datosTarea, setDatosTarea] = useState({
    titulo: '',
    descripcion: '',
    asignadoA: '',
    categoria: '',
    prioridad: 'Media',
    fechaLimite: '',
  });

  // Devuelvo los datos del formulario y la función para actualizarlos
  return { datosTarea, setDatosTarea };
}
