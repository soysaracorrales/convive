/* useModalesConfigPiso.js: Determina cuál de los 4 modales informativos mostrar al llegar a la página ConfigPiso.
Esto ocurre cuando el usuario acaba de ser eliminado de un piso, lo ha abandonado, ha eliminado el piso
siendo admin, o el admin ha eliminado el piso al que pertenecía.
Para saber qué modal mostrar, mira el navigation state de React Router y el sessionStorage
(el sessionStorage se usa solo cuando el admin elimina el piso, porque hay una recarga de página de por medio).
También devuelve las funciones para cerrar cada modal. */
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

export function useModalesConfigPiso() {
  // Obtengo la información de navegación (state) de la página actual
  const ubicacion = useLocation();
  const state = ubicacion.state;

  /* Inicializo el estado de los modales con la información del state o sessionStorage.
  Esto es para mostrar un modal si el usuario ha sido eliminado o ha abandonado un piso,
  incluso si recarga la página. Tras mostrar el modal, limpio el state para que no vuelva a aparecer.
  El argumento de useState es una función para que solo se ejecute una vez al cargar el componente */
  const [modalesIniciales] = useState(function calcularEstadoInicial() {

    // Compruebo si el administrador eliminó el piso y guardó esa información en sessionStorage
    const pisoEliminadoPorAdmin = sessionStorage.getItem('pisoEliminadoPorAdmin');

    // Si el admin eliminó el piso, muestro ese modal y limpio el sessionStorage
    if (pisoEliminadoPorAdmin !== null) {
      sessionStorage.removeItem('pisoEliminadoPorAdmin');

      // Calculo qué nombre mostrar en el modal, primero miro el sessionStorage y si no hay nada, miro el state de navegación
      let valorEliminadoAdmin = pisoEliminadoPorAdmin;
      if (valorEliminadoAdmin === '') {
        if (state !== null && state !== undefined && state.pisoEliminado) {
          valorEliminadoAdmin = state.pisoEliminado;
        } else {
          valorEliminadoAdmin = '';
        }
      }

      // Compruebo si también hay un piso abandonado en el state de navegación
      let valorAbandonado = null;
      if (state !== null && state !== undefined) {
        if (state.abandonadoDe !== null && state.abandonadoDe !== undefined) {
          valorAbandonado = state.abandonadoDe;
        }
      }

      return {
        eliminado: null,
        abandonado: valorAbandonado,
        eliminadoAdmin: valorEliminadoAdmin,
        borradoPorAdmin: null,
      };
    }

    // Si no hay piso eliminado por admin, miro el state de navegación para ver si hay información de eliminación o abandono de piso
    let valorEliminado = null;
    if (state !== null && state !== undefined) {
      if (state.eliminadoDe !== null && state.eliminadoDe !== undefined) {
        valorEliminado = state.eliminadoDe;
      }
    }

    let valorAbandonado = null;
    if (state !== null && state !== undefined) {
      if (state.abandonadoDe !== null && state.abandonadoDe !== undefined) {
        valorAbandonado = state.abandonadoDe;
      }
    }

    let valorEliminadoAdmin = null;
    if (state !== null && state !== undefined) {
      if (state.pisoEliminado !== null && state.pisoEliminado !== undefined) {
        valorEliminadoAdmin = state.pisoEliminado;
      }
    }

    let valorBorradoPorAdmin = null;
    if (state !== null && state !== undefined) {
      if (state.pisoBorradoPorAdmin !== null && state.pisoBorradoPorAdmin !== undefined) {
        valorBorradoPorAdmin = state.pisoBorradoPorAdmin;
      }
    }

    return {
      eliminado: valorEliminado,
      abandonado: valorAbandonado,
      eliminadoAdmin: valorEliminadoAdmin,
      borradoPorAdmin: valorBorradoPorAdmin,
    };
  });

  // Estados para controlar qué modal se debe mostrar, se inicializan con la información calculada anteriormente
  const [nombrePisoEliminado, setNombrePisoEliminado] = useState(modalesIniciales.eliminado);
  const [nombrePisoAbandonado, setNombrePisoAbandonado] = useState(modalesIniciales.abandonado);
  const [nombrePisoEliminadoAdmin, setNombrePisoEliminadoAdmin] = useState(modalesIniciales.eliminadoAdmin);
  const [nombrePisoBorradoPorAdmin, setNombrePisoBorradoPorAdmin] = useState(modalesIniciales.borradoPorAdmin);

  // Funciones para cerrar los modales (establecen el estado a null para que no se muestre el modal)
  function cerrarModalEliminadoDePiso() {
    setNombrePisoEliminado(null);
  }

  function cerrarModalPisoAbandonado() {
    setNombrePisoAbandonado(null);
  }

  function cerrarModalPisoEliminadoPorAdmin() {
    setNombrePisoEliminadoAdmin(null);
  }

  function cerrarModalPisoBorradoPorAdmin() {
    setNombrePisoBorradoPorAdmin(null);
  }

  // Devuelvo los estados de los modales y las funciones para cerrarlos
  return { nombrePisoEliminado, nombrePisoAbandonado, nombrePisoEliminadoAdmin, nombrePisoBorradoPorAdmin,
  cerrarModalEliminadoDePiso, cerrarModalPisoAbandonado, cerrarModalPisoEliminadoPorAdmin, cerrarModalPisoBorradoPorAdmin };
}
