/* calcularDatosAdmin.js: Funciones para calcular los datos del panel de administración.
Recibe los datos de la base de datos y devuelve toda la información procesada */

// Función para contar cuántos miembros tiene un piso dado su id
function contarMiembrosPorPiso(idPiso, listaMiembros) {
  let contador = 0;
  // Recorro todos los miembros y cuento los que pertenecen a este piso
  for (let i = 0; i < listaMiembros.length; i++) {
    if (listaMiembros[i].id_piso === idPiso) {
      contador = contador + 1;
    }
  }
  return contador;
}

// Función para buscar el nombre del creador de un piso dado su id de usuario
function obtenerNombreCreador(idUsuario, listaPerfiles) {
  // Valor por defecto si no encontramos al creador
  let nombreDelCreador = 'Desconocido';

  // Recorro los perfiles hasta encontrar el que tiene el mismo id
  for (let i = 0; i < listaPerfiles.length; i++) {
    if (listaPerfiles[i].id === idUsuario) {
      nombreDelCreador = listaPerfiles[i].nombre;
      break;
    }
  }
  return nombreDelCreador;
}

// Función para obtener el código de invitación de un piso dado su id
function obtenerCodigoPiso(idPiso, listaPisos) {
  // Valor por defecto si no encontramos el código
  let codigoEncontrado = 'Sin código';

  // Recorro los pisos para encontrar el que tiene el id que busco
  for (let i = 0; i < listaPisos.length; i++) {
    if (listaPisos[i].id === idPiso) {
      // Compruebo que el código no sea nulo antes de usarlo
      if (listaPisos[i].codigo_invitacion !== null && listaPisos[i].codigo_invitacion !== undefined) {
        codigoEncontrado = listaPisos[i].codigo_invitacion;
      }
      break;
    }
  }
  return codigoEncontrado;
}

// Función para comprobar si un usuario tiene piso buscando su id en la lista de miembros
function tienePiso(idUsuario, listaMiembros) {
  // Recorro los miembros para ver si el usuario aparece en algún piso
  for (let i = 0; i < listaMiembros.length; i++) {
    if (listaMiembros[i].id_usuario === idUsuario) {
      return true;
    }
  }
  return false;
}

// Función para calcular la tasa de conversión, es decir, el porcentaje de usuarios que tienen piso respecto al total de usuarios
function calcularTasaConversion(listaPerfiles, listaMiembros) {
  // Si no hay perfiles, devuelvo 0 para evitar dividir entre cero
  if (listaPerfiles.length === 0) {
    return 0;
  }

  let usuariosConPiso = 0;
  for (let i = 0; i < listaPerfiles.length; i++) {
    if (tienePiso(listaPerfiles[i].id, listaMiembros)) {
      usuariosConPiso = usuariosConPiso + 1;
    }
  }
  // Calculo el porcentaje y lo redondeo al número entero más cercano
  const porcentaje = (usuariosConPiso / listaPerfiles.length) * 100;
  return Math.round(porcentaje);
}

// Función para calcular la media de miembros por piso
function calcularMediaMiembros(listaPisos, listaMiembros) {
  // Si no hay pisos, devuelvo 0 para evitar dividir entre cero
  if (listaPisos.length === 0) {
    return 0;
  }
  // Divido el total de miembros entre el total de pisos y lo redondeo a un decimal
  const media = listaMiembros.length / listaPisos.length;
  return parseFloat(media.toFixed(1));
}

// Función para encontrar el piso que tiene más miembros
function obtenerPisoConMasMiembros(pisosConDatos) {
  // Si no hay pisos, no puedo encontrar el máximo
  if (pisosConDatos.length === 0) {
    return null;
  }
  // Empiezo asumiendo que el primero es el que tiene más miembros
  let pisoConMasMiembros = pisosConDatos[0];
  // Recorro el resto de los pisos para ver si alguno tiene más miembros
  for (let i = 1; i < pisosConDatos.length; i++) {
    if (pisosConDatos[i].miembrosTotales > pisoConMasMiembros.miembrosTotales) {
      pisoConMasMiembros = pisosConDatos[i];
    }
  }
  return pisoConMasMiembros;
}

// Función para encontrar el último piso creado
function obtenerUltimoPiso(pisosConDatos) {
  // Si no hay pisos, no hay último piso
  if (pisosConDatos.length === 0) {
    return null;
  }
  // Empiezo asumiendo que el primero es el más reciente
  let ultimoPiso = pisosConDatos[0];
  // Recorro el resto de los pisos para ver si alguno es más reciente
  for (let i = 1; i < pisosConDatos.length; i++) {
    const pisoActual = pisosConDatos[i];
    // Solo comparo si ambos pisos tienen fecha de creación
    if (pisoActual.fechaCreacion && ultimoPiso.fechaCreacion) {
      const fechaDelPisoActual = new Date(pisoActual.fechaCreacion);
      const fechaDelUltimoPiso = new Date(ultimoPiso.fechaCreacion);
      if (fechaDelPisoActual > fechaDelUltimoPiso) {
        ultimoPiso = pisoActual;
      }
    } else if (pisoActual.fechaCreacion) {
      // Si el actual tiene fecha pero el guardado no, el actual es más reciente
      ultimoPiso = pisoActual;
    }
  }
  return ultimoPiso;
}

// Función para encontrar la última persona registrada
function obtenerUltimaPersona(personas) {
  // Primero recojo solo las personas que tienen fecha de registro
  const personasConFecha = [];
  for (let i = 0; i < personas.length; i++) {
    if (personas[i].fechaRegistro) {
      personasConFecha.push(personas[i]);
    }
  }
  // Si nadie tiene fecha de registro, no puedo encontrar la última
  if (personasConFecha.length === 0) {
    return null;
  }
  // Empiezo asumiendo que la primera es la más reciente
  let ultimaPersona = personasConFecha[0];
  // Recorro el resto para ver si alguna se registró más tarde
  for (let i = 1; i < personasConFecha.length; i++) {
    const fechaDeLaActual = new Date(personasConFecha[i].fechaRegistro);
    const fechaDeLaUltima = new Date(ultimaPersona.fechaRegistro);
    if (fechaDeLaActual > fechaDeLaUltima) {
      ultimaPersona = personasConFecha[i];
    }
  }
  return ultimaPersona;
}

// Función principal que recibe los datos de la base de datos y devuelve toda la información procesada para mostrar en el panel de administración
export function calcularDatosAdmin(listaPisos, listaMiembros, listaPerfiles) {

  // Creo un array con los datos de cada piso que necesito mostrar en el panel
  const pisosConDatos = [];
  for (let i = 0; i < listaPisos.length; i++) {
    const piso = listaPisos[i];
    pisosConDatos.push({
      id: piso.id,
      codigo: obtenerCodigoPiso(piso.id, listaPisos),
      creador: obtenerNombreCreador(piso.creado_por, listaPerfiles),
      fechaCreacion: piso.fecha_creacion,
      miembrosTotales: contarMiembrosPorPiso(piso.id, listaMiembros),
    });
  }

  // Creo un array con los datos de cada persona para mostrar en el panel
  const personas = [];
  for (let i = 0; i < listaPerfiles.length; i++) {
    const perfil = listaPerfiles[i];
    // Busco si esta persona está en algún piso mirando la tabla de miembros
    let usuarioEnPiso = null;
    for (let j = 0; j < listaMiembros.length; j++) {
      if (listaMiembros[j].id_usuario === perfil.id) {
        usuarioEnPiso = listaMiembros[j];
        break;
      }
    }

    // Si la persona tiene piso, obtengo su rol y el código del piso
    let rolDeLaPersona = null;
    let codigoDeSuPiso = 'Sin piso';

    if (usuarioEnPiso !== null) {
      rolDeLaPersona = usuarioEnPiso.rol;
      codigoDeSuPiso = obtenerCodigoPiso(usuarioEnPiso.id_piso, listaPisos);
    }

    // Guardo el nombre, o 'Desconocido' si no tiene nombre guardado
    let nombreDeLaPersona = 'Desconocido';
    if (perfil.nombre) {
      nombreDeLaPersona = perfil.nombre;
    }
    // Añado la persona a la lista con todos los datos que necesito mostrar
    personas.push({
      id: perfil.id,
      nombre: nombreDeLaPersona,
      rol: rolDeLaPersona,
      pisoCodigo: codigoDeSuPiso,
      fechaRegistro: perfil.fecha_registro,
    });
  }

  // Creo un array solo con las personas que no tienen piso asociado
  const personasSinPiso = [];
  for (let i = 0; i < listaPerfiles.length; i++) {
    const perfil = listaPerfiles[i];
    if (!tienePiso(perfil.id, listaMiembros)) {
      let nombreDeLaPersona = 'Desconocido';
      if (perfil.nombre) {
        nombreDeLaPersona = perfil.nombre;
      }
      // Añado la persona a la lista de personas sin piso
      personasSinPiso.push({
        id: perfil.id,
        nombre: nombreDeLaPersona,
        fechaRegistro: perfil.fecha_registro,
      });
    }
  }

  // Devuelvo todos los datos calculados en un solo objeto
  return {
    pisos: pisosConDatos,
    personas: personas,
    personasSinPiso: personasSinPiso,
    pisoConMasMiembros: obtenerPisoConMasMiembros(pisosConDatos),
    tasaConversion: calcularTasaConversion(listaPerfiles, listaMiembros),
    mediaMiembros: calcularMediaMiembros(listaPisos, listaMiembros),
    ultimoPiso: obtenerUltimoPiso(pisosConDatos),
    ultimaPersona: obtenerUltimaPersona(personas),
    totalPisos: listaPisos.length,
    totalPersonas: listaPerfiles.length,
  };
}
