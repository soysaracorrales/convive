/* calcularResumenGastos.js: Funciones para calcular los valores de las tarjetas de resumen de gastos.
Se usa en: useTarjetasResumen (gastos).
Ejemplo: calcularTotalGastos → 42.50 / calcularMiParte → 14.17 / calcularMeDeben → 10.00 / calcularDebo → 5.00 */

// Función para calcular el total de gastos sumando el importe de cada gasto
export function calcularTotalGastos(gastos) {
  let totalAcumulado = 0;
  for (let i = 0; i < gastos.length; i++) {
    // Convierto el importe a número, y si no es válido uso 0
    let importeDelGasto = Number(gastos[i].importe);
    if (isNaN(importeDelGasto)) {
      importeDelGasto = 0;
    }
    totalAcumulado = totalAcumulado + importeDelGasto;
  }
  return totalAcumulado;
}

// Función para calcular mi parte proporcional de los gastos
export function calcularMiParte(gastos, usuarioNombre, companeros) {

  // Busco mi perfil en la lista de compañeros para poder comparar por id más adelante
  let yo = null;
  for (let i = 0; i < companeros.length; i++) {
    if (companeros[i].nombre === usuarioNombre) {
      yo = companeros[i];
      break;
    }
  }

  // Recorro los gastos acumulando solo la parte que me corresponde pagar
  let totalAcumulado = 0;
  for (let i = 0; i < gastos.length; i++) {
    const gasto = gastos[i];

    // Si el gasto no tiene número de participantes, no puedo calcular mi parte
    if (!gasto.numParticipantes) {
      continue;
    }

    // Si el gasto tiene participantes concretos y yo no estoy incluido, no me corresponde pagar
    if (gasto.participantes !== null && gasto.participantes !== undefined && yo !== null) {
      if (!gasto.participantes.includes(yo.id)) {
        continue;
      }
    }

    // Convierto el importe a número, y si no es válido uso 0
    let importeDelGasto = Number(gasto.importe);
    if (isNaN(importeDelGasto)) {
      importeDelGasto = 0;
    }

    // Divido el importe entre el número de participantes para obtener mi parte
    totalAcumulado = totalAcumulado + importeDelGasto / gasto.numParticipantes;
  }
  return totalAcumulado;
}

// Función para calcular cuánto me deben mis compañeros por los gastos que pagué yo
export function calcularMeDeben(gastos, usuarioNombre, companeros) {
  // Guardo el número total de compañeros para usarlo 
  const numTotal = companeros.length;
  let total = 0;

  // Recorro los gastos buscando los que pagué yo y aún están pendientes
  for (let i = 0; i < gastos.length; i++) {
    const gasto = gastos[i];

    // Solo cuento los gastos pendientes que pagué yo
    if (gasto.pagado === true) {
      continue;
    }
    if (gasto.pagadoPor !== usuarioNombre) {
      continue;
    }

    // Calculo el número de participantes (si no está definido, uso el total de compañeros)
    let numParticipantes = numTotal;
    if (gasto.numParticipantes > 0) {
      numParticipantes = gasto.numParticipantes;
    }

    // Calculo lo que le corresponde pagar a cada persona
    const importePorPersona = Number(gasto.importe) / numParticipantes;

    /* Busco quiénes son los deudores de este gasto, 
    que son los compañeros que están incluidos en participantes (o todos si no hay participantes concretos) y que no son el pagador. 
    De esos deudores, cuento solo los que todavía no han pagado su parte individual (es decir, que no están en la lista pagadosPor) */
    const deudores = [];
    if (gasto.participantes !== null && gasto.participantes !== undefined) {
      // Si hay participantes concretos, solo los que estén en esa lista y no sean el pagador
      for (let j = 0; j < companeros.length; j++) {
        const estaEnParticipantes = gasto.participantes.includes(companeros[j].id);
        const noEsElPagador = companeros[j].nombre !== gasto.pagadoPor;
        if (estaEnParticipantes && noEsElPagador) {
          deudores.push(companeros[j]);
        }
      }
    } else {
      // Si no hay participantes concretos, todos los compañeros que no sean el pagador
      for (let j = 0; j < companeros.length; j++) {
        if (companeros[j].nombre !== gasto.pagadoPor) {
          deudores.push(companeros[j]);
        }
      }
    }

    // De los deudores, cuento solo los que todavía no han pagado su parte individual
    let listaPagadosPor = [];
    if (gasto.pagadosPor !== null && gasto.pagadosPor !== undefined) {
      listaPagadosPor = gasto.pagadosPor;
    }

    // Cuento el número de deudores que aún no han pagado su parte individual
    let numeroPendientes = 0;
    for (let j = 0; j < deudores.length; j++) {
      if (!listaPagadosPor.includes(deudores[j].id)) {
        numeroPendientes = numeroPendientes + 1;
      }
    }

    // Sumo al total el importe pendiente de cobro de este gasto
    total = total + importePorPersona * numeroPendientes;
  }
  return total;
}

// Función para calcular cuánto debo a mis compañeros por los gastos que pagaron ellos
export function calcularDebo(gastos, usuarioNombre, companeros) {
  // Guardo el número total de compañeros para usarlo
  const numTotal = companeros.length;

  // Busco mi perfil en la lista de compañeros
  let yo = null;
  for (let i = 0; i < companeros.length; i++) {
    if (companeros[i].nombre === usuarioNombre) {
      yo = companeros[i];
      break;
    }
  }

  // Recorro los gastos buscando los que me corresponde pagar y aún están pendientes
  let total = 0;
  for (let i = 0; i < gastos.length; i++) {
    const gasto = gastos[i];

    // Solo cuento los gastos pendientes que NO pagué yo
    if (gasto.pagado === true) {
      continue;
    }
    if (gasto.pagadoPor === usuarioNombre) {
      continue;
    }

    // Si el gasto tiene participantes concretos y yo no estoy, no me corresponde pagar
    if (gasto.participantes !== null && gasto.participantes !== undefined && yo !== null) {
      if (!gasto.participantes.includes(yo.id)) {
        continue;
      }
    }

    // Si ya marqué mi pago individual en este gasto, no lo cuento
    let listaPagadosPor = [];
    if (gasto.pagadosPor !== null && gasto.pagadosPor !== undefined) {
      listaPagadosPor = gasto.pagadosPor;
    }
    if (yo !== null && listaPagadosPor.includes(yo.id)) {
      continue;
    }

    // Calculo el número de participantes (si no está definido, uso el total de compañeros)
    let numParticipantes = numTotal;
    if (gasto.numParticipantes > 0) {
      numParticipantes = gasto.numParticipantes;
    }

    // Sumo al total mi parte proporcional de este gasto
    total = total + Number(gasto.importe) / numParticipantes;
  }
  return total;
}
