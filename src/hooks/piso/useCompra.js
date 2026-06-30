/* useCompra: Hook personalizado para gestionar la lista de la compra del piso. Carga los productos desde la base de datos,
y crea las funciones para crear, marcar como comprado y eliminar productos.
Primero se actualizan los datos localmente para que los cambios se vean de forma inmediata, y luego se sincronizan con la base de datos */
import { useState, useEffect, useRef } from 'react'
import { supabase } from '../../libreria/supabase.js'

/* ----- Función para convertir el formato de un producto obtenido de la base de datos al formato que se usa en la web ----- */
function convertirFormatoProducto(productoBaseDatos) {
  return {
    id: productoBaseDatos.id,
    nombre: productoBaseDatos.nombre,
    descripcion: productoBaseDatos.descripcion ?? '',
    categoria: productoBaseDatos.categoria ?? '',
    añadidoPor: productoBaseDatos.anadido_por ?? '',
    cantidad: productoBaseDatos.cantidad ?? '',
    prioridad: productoBaseDatos.prioridad ?? 'Media',
    comprado: productoBaseDatos.comprado ?? false,
    fechaLimite: productoBaseDatos.fecha_limite ?? '',
    fechaCreacion: productoBaseDatos.fecha_creacion ?? '',
  };
}

export function useCompra() {
  // Estado para almacenar la lista de productos de la compra del piso
  const [productos, setProductos] = useState([]);
  // Estado de carga mientras se obtienen los datos de la base de datos
  const [cargando, setCargando] = useState(true);
  // Referencia al id del piso del usuario, para las consultas a la base de datos
  const referenciaIdPiso = useRef(null);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar los productos de la compra del piso desde la base de datos ----- */
    async function cargarProductos() {
      try {

        // Obtengo el usuario autenticado para saber a qué piso pertenece y cargar sus productos de la compra
        const respuestaUsuario = await supabase.auth.getUser();
        const errorUsuario = respuestaUsuario.error;
        const datosusuario = respuestaUsuario.data;

        // Si hubo un error al obtener el usuario, salgo sin cargar los productos
        if (errorUsuario !== null) {
          return;
        }

        // Guardo el usuario autenticado en una variable
        let usuarioAutenticado = null;
        if (datosusuario !== null && datosusuario !== undefined) {
          usuarioAutenticado = datosusuario.user;
        }

        // Si no hay usuario autenticado, salgo sin cargar los productos
        if (usuarioAutenticado === null || usuarioAutenticado === undefined) {
          return;
        }

        // Consulto la tabla "miembros_piso" para obtener el id del piso del usuario
        const respuestaPiso = await supabase
          .from('miembros_piso')
          .select('id_piso')
          .eq('id_usuario', usuarioAutenticado.id)
          .single();

        const errorPiso = respuestaPiso.error;
        const pisoUsuario = respuestaPiso.data;

        // Si hubo un error o no hay piso asignado, salgo sin cargar los productos
        if (errorPiso !== null) {
          return;
        }
        if (pisoUsuario === null || pisoUsuario === undefined) {
          return;
        }
        if (pisoUsuario.id_piso === null || pisoUsuario.id_piso === undefined) {
          return;
        }

        // Guardo el id del piso en la referencia para usarlo en las demás funciones
        referenciaIdPiso.current = pisoUsuario.id_piso;

        // Consulto la tabla "lista_compra" para obtener los productos del piso, ordenados del más reciente al más antiguo
        const respuestaProductos = await supabase
          .from('lista_compra')
          .select('*')
          .eq('id_piso', referenciaIdPiso.current)
          .order('fecha_creacion', { 
            ascending: false 
          });

        const errorProductos = respuestaProductos.error;
        const productosObtenidos = respuestaProductos.data;

        // Si hubo un error al obtener los productos, salgo sin guardar nada
        if (errorProductos !== null) {
          return;
        }

        // Si hay productos, los convierto al formato de la web y los guardo en el estado
        if (productosObtenidos !== null && productosObtenidos !== undefined) {
          const productosFormateados = [];
          for (let i = 0; i < productosObtenidos.length; i++) {
            productosFormateados.push(convertirFormatoProducto(productosObtenidos[i]));
          }
          setProductos(productosFormateados);
        }

      } finally {
        setCargando(false);
      }
    }

    // Llamo a la función para cargar los productos
    cargarProductos();
  }, []);

  /* ----- Función para crear un nuevo producto en la lista de la compra del piso ----- */
  async function crearProducto(formularioProducto) {

    // Si no hay id del piso, no se puede crear el producto
    if (referenciaIdPiso.current === null || referenciaIdPiso.current === undefined) {
      return;
    }

    // Obtengo la prioridad del formulario o uso 'Media' por defecto si no tiene
    let prioridad = 'Media';
    if (formularioProducto.prioridad !== null && formularioProducto.prioridad !== undefined) {
      prioridad = formularioProducto.prioridad;
    }

    // Inserto en la tabla "lista_compra" un nuevo producto con los datos del formulario
    const respuestaCrear = await supabase
      .from('lista_compra')
      .insert({
        id_piso: referenciaIdPiso.current,
        nombre: formularioProducto.nombre,
        descripcion: formularioProducto.descripcion || null,
        categoria: formularioProducto.categoria || null,
        anadido_por: formularioProducto.añadidoPor || null,
        cantidad: formularioProducto.cantidad || null,
        prioridad: prioridad,
        fecha_limite: formularioProducto.fechaLimite || null,
        comprado: false,
      })
      .select()
      .single();

    const errorCrear = respuestaCrear.error;
    const productoCreado = respuestaCrear.data;

    // Si el producto se crea correctamente, lo añado al principio de la lista para que aparezca arriba
    if (errorCrear === null && productoCreado !== null && productoCreado !== undefined) {
      /* ----- Función para agregar el nuevo producto al principio de la lista de productos ----- */
      function agregarProductoAlPrincipio(productosAnteriores) {
        const nuevosProductos = [convertirFormatoProducto(productoCreado)];
        for (let i = 0; i < productosAnteriores.length; i++) {
          nuevosProductos.push(productosAnteriores[i]);
        }
        return nuevosProductos;
      }
      setProductos(agregarProductoAlPrincipio);
    }
  }

  /* ----- Función para marcar un producto como comprado o no comprado en la lista de la compra del piso ----- */
  async function marcarComprado(idProducto) {

    // Busco el producto en la lista local para obtener su estado actual
    let producto = null;
    for (let i = 0; i < productos.length; i++) {
      if (productos[i].id === idProducto) {
        producto = productos[i];
        break;
      }
    }

    // Si no encuentro el producto, no hago nada
    if (producto === null || producto === undefined) {
      return;
    }

    // Cambio el estado de comprado al contrario del que tenía
    let productoComprado = true;
    if (producto.comprado === true) {
      productoComprado = false;
    }

    /* ----- Función para actualizar el estado de comprado del producto en la lista de productos ----- */
    function actualizarComprado(productosAnteriores) {
      const productosActualizados = [];
      // Recorro la lista de productos y actualizo el producto que coincide con el id
      for (let i = 0; i < productosAnteriores.length; i++) {
        if (productosAnteriores[i].id === idProducto) {
          // Object.assign para crear un nuevo objeto con los mismos datos del producto anterior pero con el estado de comprado actualizado
          const productoActualizado = Object.assign({}, productosAnteriores[i]);
          productoActualizado.comprado = productoComprado;
          productosActualizados.push(productoActualizado);
        } else {
          productosActualizados.push(productosAnteriores[i]);
        }
      }
      return productosActualizados;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setProductos(actualizarComprado);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('lista_compra')
      .update({ comprado: productoComprado })
      .eq('id', idProducto);
  }

  /* ----- Función para eliminar un producto de la lista de la compra del piso ----- */
  async function eliminarProducto(idProducto) {

    /* ----- Función para quitar un producto de la lista de productos ----- */
    function quitarProducto(productosAnteriores) {
      const productosRestantes = [];
      for (let i = 0; i < productosAnteriores.length; i++) {
        if (productosAnteriores[i].id !== idProducto) {
          productosRestantes.push(productosAnteriores[i]);
        }
      }
      return productosRestantes;
    }
    // Primero actualizo el estado local para que el cambio se vea de inmediato
    setProductos(quitarProducto);

    // Después sincronizo el cambio con la base de datos
    await supabase
      .from('lista_compra')
      .delete()
      .eq('id', idProducto);
  }

  // Devuelvo los productos, el estado de carga y las funciones para gestionarlos
  return { productos, cargando, crearProducto, marcarComprado, eliminarProducto };
}
