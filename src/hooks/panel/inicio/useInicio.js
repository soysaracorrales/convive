/* useInicio.js: Hook para obtener el nombre del usuario y el saludo según la hora del día */
import { useContext } from 'react'
import { UsuarioContext } from '../../../contexto/ContextoUsuario.jsx'

export function useInicio() {
  // Obtengo el objeto del usuario del contexto (necesito su nombre y el estado de carga)
  const { nombre, cargando } = useContext(UsuarioContext);

  // Obtengo la hora actual para determinar el saludo adecuado
  const horaActual = new Date().getHours();

  let saludo = '';

  // Defino el saludo según la hora del día: antes de las 14h es "Buenos días", entre 14h y 21h es "Buenas tardes" y después de las 21h es "Buenas noches"
  if (horaActual < 14) {
    saludo = 'Buenos días';
  } else if (horaActual < 21) {
    saludo = 'Buenas tardes';
  } else {
    saludo = 'Buenas noches';
  }

  // Devuelvo el nombre del usuario, el saludo y el estado de carga para que el componente pueda usarlos
  return { nombre, saludo, cargando };
}
