/* FAQ.jsx: Sección de preguntas frecuentes para resolver dudas sobre Convive.
Cada pregunta se muestra con un botón que al hacer clic despliega la respuesta correspondiente */
import { useState } from 'react'

// Array de preguntas frecuentes con su pregunta y respuesta correspondiente
const PREGUNTAS_FRECUENTES = [
  {
    pregunta: '¿Es gratis usar Convive?',
    respuesta: 'Sí, Convive es completamente gratuito. Puedes crear tu piso, invitar a tus compañeros y usar todas las funcionalidades sin coste alguno.',
  },
  {
    pregunta: '¿Necesito crear una cuenta para usarlo?',
    respuesta: 'Sí, necesitas registrarte con tu email para poder unirte o crear un piso compartido.',
  },
  {
    pregunta: '¿Cómo creo o me uno a un piso?',
    respuesta: 'Al registrarte, puedes crear un piso nuevo con un clic o unirte a uno existente introduciendo el código de invitación que te comparta tu compañero.',
  },
  {
    pregunta: '¿Cómo invito a un compañero al piso?',
    respuesta: 'Desde tu perfil en el panel encontrarás el código de invitación de tu piso. Cópialo y compártelo con tu compañero. Cuando se registre e introduzca el código, quedará unido automáticamente.',
  },
  {
    pregunta: '¿Cuántas personas pueden estar en un piso?',
    respuesta: 'No hay un límite estricto. Convive está pensado para pisos compartidos de cualquier tamaño, desde 2 compañeros hasta grupos más grandes.',
  },
  {
    pregunta: '¿Qué pasa si un compañero se va del piso?',
    respuesta: 'No hay problema. El propio compañero puede abandonar el piso desde su perfil en el panel, o el administrador puede eliminarlo desde el suyo.',
  },
  {
    pregunta: '¿Qué pasa si el administrador del piso se va?',
    respuesta: 'Si el administrador abandona el piso, el rol pasa automáticamente a otro miembro.',
  },
  {
    pregunta: '¿Puedo gestionar varios pisos a la vez?',
    respuesta: 'De momento cada cuenta pertenece a un único piso. Estamos trabajando para que en el futuro puedas gestionar varios pisos desde la misma cuenta.',
  },
  {
    pregunta: '¿Convive reemplaza al grupo de WhatsApp?',
    respuesta: 'No lo reemplaza, lo complementa. Convive se encarga de organizar el piso y el grupo de WhatsApp queda libre para lo que realmente importa: los planes.',
  },
  {
    pregunta: '¿Puedo usar Convive desde el móvil?',
    respuesta: 'Sí, Convive está diseñado para funcionar perfectamente desde cualquier dispositivo, móvil, tablet u ordenador.',
  },
  {
    pregunta: '¿Puedo usar Convive si vivo solo?',
    respuesta: 'Sí, Convive está diseñado para facilitar la gestión del hogar aunque vivas solo. Puedes organizar tus tareas, llevar un registro de gastos y mantener todo en orden.',
  },
  {
    pregunta: '¿Es seguro guardar mis datos en Convive?',
    respuesta: 'Sí. Tus datos están protegidos y nunca los compartimos con terceros. Puedes consultar nuestra política de privacidad para más información.',
  },
];

// Componente individual para mostrar cada pregunta frecuente con su respuesta desplegable
function PreguntaFrecuente({ pregunta, respuesta }) {
  // Estado para controlar si la respuesta está desplegada o no
  const [abierto, setAbierto] = useState(false);

  // Función para alternar el estado de abierto/cerrado al hacer clic en la pregunta
  function alternarAbierto() {
    setAbierto(!abierto);
  }

  {/* Pregunta frecuente */}
  return (
    <div className="border-b border-(--borde-base)">

      {/* Botón que muestra la pregunta y un icono de flecha que rota al desplegar la respuesta */}
      <button onClick={alternarAbierto} className="w-full flex items-center justify-between py-5 text-left gap-4 cursor-pointer">
        {/* Pregunta */}
        <span className="font-medium text-sm text-(--texto-base)">{pregunta}</span>
        {/* El icono de flecha rota 180 grados si la respuesta está abierta */}
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={`shrink-0 text-(--texto-secundario) transition-transform duration-200 ${abierto ? 'rotate-180' : ''}`}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Respuesta desplegable */}
      {abierto && (
        <p className="pb-5 text-sm text-(--texto-secundario) font-normal leading-7">
          {respuesta}
        </p>
      )}
    </div>
  )
}

export function FAQ() {
  {/* Sección de FAQ */}
  return (
    <section id="faq" className="py-12 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">

        {/* Cabecera de la sección */}
        <div className="flex flex-col items-center text-center">
          <span className="bg-(--fondo-secundario) text-(--texto-secundario) text-xs font-medium px-4 py-1.5 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="font-gelica font-light text-4xl sm:text-5xl leading-tight tracking-tight text-(--texto-base) max-w-3xl mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-(--texto-secundario) font-normal text-base sm:text-base leading-7 max-w-xl">
            Todo lo que suelen preguntarnos sobre Convive.
          </p>
        </div>

        {/* Preguntas frecuentes organizadas en dos columnas para pantallas grandes, y una columna para pantallas pequeñas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">

          {/* Primera columna: primeras 6 preguntas */}
          <div>
            {PREGUNTAS_FRECUENTES.slice(0, 6).map((item, i) => (
              <PreguntaFrecuente key={i} pregunta={item.pregunta} respuesta={item.respuesta} />
            ))}
          </div>

          {/* Segunda columna: siguientes 6 preguntas */}
          <div>
            {PREGUNTAS_FRECUENTES.slice(6).map((item, i) => (
              <PreguntaFrecuente key={i} pregunta={item.pregunta} respuesta={item.respuesta} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
