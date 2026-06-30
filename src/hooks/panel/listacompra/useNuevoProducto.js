/* useNuevoProducto.js: Hook para gestionar el formulario del modal de nuevo producto.
Contiene los estados y los manejadores del formulario */
import { useState } from 'react'

export function useNuevoProducto() {
  // Estado para almacenar los datos del formulario del nuevo producto
  const [datosProducto, setDatosProducto] = useState({
    nombre: '',
    descripcion: '',
    categoria: '',
    cantidad: '',
    prioridad: 'Media',
    fechaLimite: '',
  });

  // Devuelvo los datos del formulario y la función para actualizarlos
  return { datosProducto, setDatosProducto};
}
