/* useFiltrosNotas: Hook para gestionar el panel de notas.
Usa el hook useNotas para obtener las notas y crea las funciones de filtrado y búsqueda */
import { useState, useContext } from 'react'
import { UsuarioContext } from '../../../contexto/ContextoUsuario.jsx'
import { useNotas } from '../../piso/useNotas.js'

export function useFiltrosNotas() {
  // Obtengo el objeto del usuario del contexto (necesito su nombre)
  const usuario = useContext(UsuarioContext);
  const nombreUsuario = usuario.nombre;

  // Obtengo las notas del piso y todas las funciones para gestionarlas
  const { notas, cargando, crearNota, eliminarNota } = useNotas();

  // Estado para guardar lo que escribe el usuario en el buscador
  const [busqueda, setBusqueda] = useState('');

  // Compruebo si hay algún filtro activo para mostrar el botón de limpiar filtros
  let hayFiltrosActivos = false;
  if (busqueda !== '') {
    hayFiltrosActivos = true;
  }

  /* ----- Función para limpiar todos los filtros ----- */
  function limpiarFiltros() {
    setBusqueda('');
  }

  /* ----- Función para filtrar las notas según el término de búsqueda ----- */
  function filtrarNotas() {
    // Si no hay búsqueda activa, devuelvo todas las notas sin filtrar
    if (busqueda === '') {
      return notas;
    }

    // Convierto el texto de búsqueda a minúsculas para comparar sin importar mayúsculas
    const terminoEnMinusculas = busqueda.toLowerCase();

    /* Recorro todas las notas y me quedo solo con las que contienen
    el término buscado en el título o en el contenido */
    const notasFiltradas = [];
    for (let i = 0; i < notas.length; i++) {
      const nota = notas[i];

      // Compruebo si el término aparece en el título
      const tituloEnMinusculas = nota.titulo.toLowerCase();
      const apareceEnTitulo = tituloEnMinusculas.includes(terminoEnMinusculas);

      // Compruebo si el término aparece en el contenido (que puede ser null o undefined)
      let apareceEnContenido = false;
      if (nota.contenido !== null && nota.contenido !== undefined) {
        const contenidoEnMinusculas = nota.contenido.toLowerCase();
        apareceEnContenido = contenidoEnMinusculas.includes(terminoEnMinusculas);
      }

      // Si el término aparece en el título o en el contenido, añado la nota al resultado
      if (apareceEnTitulo || apareceEnContenido) {
        notasFiltradas.push(nota);
      }
    }

    return notasFiltradas;
  }

  // Calculo las notas filtradas
  const notasFiltradas = filtrarNotas();
  
  // Devuelvo todo lo que necesito en el panel de notas
  return { nombreUsuario, notasFiltradas, cargando, crearNota, eliminarNota,
  busqueda, setBusqueda, hayFiltrosActivos, limpiarFiltros };
}