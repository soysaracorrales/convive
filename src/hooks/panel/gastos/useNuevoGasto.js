/* useNuevoGasto: Hook para gestionar el formulario del modal de nuevo gasto.
Contiene los estados, los manejadores y la lógica de envío del formulario */
import { useState } from 'react'
import { formatearImporte } from '../../../utilidades/formatearImporte.js'

/* ----- Función para calcular los miembros seleccionados inicialmente (todos) ----- */
function calcularSeleccionadosIniciales(listaMiembros) {
  const idsIniciales = [];
  for (let i = 0; i < listaMiembros.length; i++) {
    idsIniciales.push(listaMiembros[i].id);
  }
  return new Set(idsIniciales);
}

/* ----- Función para calcular el nuevo conjunto de miembros seleccionados al alternar uno ----- */
function calcularNuevoConjunto(seleccionadosActuales, id) {
  // No permito que quede cero miembros seleccionados
  if (seleccionadosActuales.size === 1 && seleccionadosActuales.has(id)) {
    return seleccionadosActuales;
  }
  // Copio el Set actual para no modificar el estado directamente
  const nuevoConjunto = new Set(seleccionadosActuales);
  // Si el id ya estaba seleccionado, lo elimino, si no estaba seleccionado, lo añado
  if (nuevoConjunto.has(id)) {
    nuevoConjunto.delete(id);
  } else {
    nuevoConjunto.add(id);
  }
  return nuevoConjunto;
}

export function useNuevoGasto({ listaMiembros }) {
  // Estado para almacenar los datos del formulario del nuevo gasto
  const [datosGasto, setDatosGasto] = useState({
    concepto: '',
    importe: '',
    pagadoPor: '',
    categoria: '',
    fecha: '',
    descripcion: '',
  });

  // Estado para guardar los ids de los miembros seleccionados para el reparto del gasto (inicialmente todos los miembros)
  const [seleccionados, setSeleccionados] = useState(() => calcularSeleccionadosIniciales(listaMiembros));

  /* ----- Función para marcar o desmarcar un miembro en el reparto del gasto ----- */
  function alternarSeleccion(id) {
    return function () {
      setSeleccionados(function (seleccionadosActuales) {
        return calcularNuevoConjunto(seleccionadosActuales, id);
      });
    };
  }

  /* ----- Función para calcular y formatear el importe que le toca pagar a cada persona ----- */
  function formatearImportePorPersona(importe, numParticipantes) {
    const importeComoNumero = Number(importe);
    const importePorPersona = importeComoNumero / numParticipantes;
    return formatearImporte(importePorPersona) + ' c/u';
  }

  // Devuelvo los datos del formulario y las funciones para gestionarlo
  return { datosGasto, setDatosGasto, seleccionados,
  alternarSeleccion, formatearImportePorPersona };
}
