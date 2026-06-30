/* Funcionalidades.jsx: Sección de funcionalidades principales que muestra las diferentes funcionalidades
de la aplicación web con su imagen y descripción */
import imgInicio from '../../recursos/imagenes/panel-inicio.webp'
import imgTareas from '../../recursos/imagenes/panel-tareas.webp'
import imgGastos from '../../recursos/imagenes/panel-gastos.webp'
import imgListaCompra from '../../recursos/imagenes/panel-lista-de-la-compra.webp'
import imgTurnos from '../../recursos/imagenes/panel-turnos-de-limpieza.webp'
import imgNotas from '../../recursos/imagenes/panel-notas.webp'

// Función para formatear el número de orden de cada funcionalidad con un cero delante si es menor de 10
function formatearNumero(i) {
  const numero = i + 1;
  return numero < 10 ? `0${numero}` : `${numero}`;
}

// Array de funcionalidades con su título, descripción e imagen correspondiente
const FUNCIONALIDADES = [
  {
    titulo: "Inicio",
    descripcion: "Toda la información importante de tu piso de un solo vistazo: tareas pendientes, gastos del mes, productos por comprar, notas, tu turno de limpieza y mucho más.",
    imagen: imgInicio,
  },
  {
    titulo: "Tareas",
    descripcion: "Gestiona todo lo que hay por hacer en el piso. Crea tareas, asígnalas a tus compañeros, añade fecha límite y prioridad, y filtra por estado, categoría o persona asignada.",
    imagen: imgTareas,
  },
  {
    titulo: "Gastos",
    descripcion: "Registra los gastos del piso y divídelos entre todos. Consulta el total gastado, tu parte proporcional, lo que te deben y lo que debes, y marca cada pago como pagado cuando toque.",
    imagen: imgGastos,
  },
  {
    titulo: "Lista de la compra",
    descripcion: "Apunta lo que falta en el piso y coordina las compras con tus compañeros. Añade productos con cantidad, categoría, prioridad y fecha límite, y márcalos como comprados.",
    imagen: imgListaCompra,
  },
  {
    titulo: "Turnos de limpieza",
    descripcion: "Organiza la limpieza del piso sin discusiones. Crea turnos por zona, define la frecuencia y consulta quién limpia esta semana y quién le toca la siguiente.",
    imagen: imgTurnos,
  },
  {
    titulo: "Notas",
    descripcion: "Deja avisos y recordatorios para tus compañeros de piso. Guarda contraseñas, contactos de confianza o cualquier información útil que el resto necesite tener a mano.",
    imagen: imgNotas,
  },
];

export function Funcionalidades() {
  {/* Sección de funcionalidades */}
  return (
    <section id="funcionalidades" className="py-12 sm:py-20 px-6 bg-(--fondo-secundario)">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">

        {/* Cabecera de la sección */}
        <div className="flex flex-col items-center text-center">
          <span className="bg-(--fondo-principal) text-(--texto-secundario) text-xs font-medium px-4 py-1.5 rounded-full mb-4">
            Funcionalidades
          </span>
          <h2 className="font-gelica font-light text-4xl sm:text-5xl leading-tight tracking-tight text-(--texto-base) max-w-3xl mb-4">
            Todo lo que necesita tu piso en un solo lugar
          </h2>
          <p className="text-(--texto-secundario) font-normal text-base sm:text-base leading-relaxed max-w-xl">
            Convive reúne tareas, gastos, lista de la compra, turnos de limpieza y notas para organizar el día a día del piso.
          </p>
        </div>

        {/* Lista de funcionalidades */}
        <div className="flex flex-col gap-4 lg:gap-6">
          {/* Recorro el array de funcionalidades y muestro cada una con su imagen y descripción, alternando la posición de la imagen a izquierda o derecha según el índice sea par o impar */}
          {FUNCIONALIDADES.map((funcionalidad, i) => (
            <div key={i}
              className={`bg-(--fondo-terciario) border border-(--borde-base) rounded-3xl overflow-hidden flex flex-col md:flex-row items-stretch ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
              {/* Imagen de la funcionalidad */}
              <div className={`w-full md:w-2/3 flex items-center justify-center px-8 pt-8 pb-4 overflow-hidden ${i % 2 !== 0 ? "md:p-8 md:pr-4" : "md:p-8 md:pl-4"}`}>
                <img src={funcionalidad.imagen} className="w-full h-full object-contain object-bottom rounded-xl shadow-sm shadow-black/5" alt={funcionalidad.titulo} />
              </div>

              {/* Texto de la funcionalidad */}
              <div className={`w-full md:w-1/3 flex flex-col justify-center px-8 pt-4 pb-8 md:py-14 ${i % 2 !== 0 ? "md:pl-6 md:pr-10" : "md:pr-6 md:pl-10"}`}>
                <span className="text-xs font-semibold tracking-widest text-(--marca-principal) uppercase mb-5">
                  {formatearNumero(i)}
                </span>
                <h3 className="font-gelica font-light text-3xl text-(--texto-base) mb-4 leading-snug">
                  {funcionalidad.titulo}
                </h3>
                <p className="text-(--texto-secundario) font-normal text-base leading-7">
                  {funcionalidad.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
