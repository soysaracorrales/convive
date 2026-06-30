/* CTA.jsx: Sección de llamada a la acción para invitar a los usuarios a crear su piso gratuito con un título, 
un subtítulo y un botón que redirige al registro */
import { Link } from 'react-router-dom'
import fondo from '../../recursos/imagenes/fondo-cta.webp'

export function CTA() {
  {/* Sección de llamada a la acción */ }
  return (
    <section className="relative w-full overflow-hidden">

      {/* Imagen de fondo */}
      <img src={fondo} alt="Compañeros de piso conviviendo" className="absolute inset-0 w-full h-full object-cover object-center" />

      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-[rgba(20,18,14,0.78)]" />

      {/* Contenido*/}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-12 sm:py-20 min-h-80 sm:min-h-96">

        {/* Título */}
        <h2 className="font-gelica font-light text-4xl sm:text-5xl leading-tight tracking-tight text-(--texto-inverso) max-w-6xl mb-4">
          Comparte piso,<br /><span className="text-(--marca-principal)">sin complicaciones</span>
        </h2>

        {/* Subtítulo */}
        <p className="text-(--texto-inverso)/80 text-base max-w-xl sm:max-w-2xl mb-6">
          Vivir con otros no tiene por qué ser un caos. Convive lo organiza todo para que tú solo disfrutes.
        </p>

        {/* Botón de llamada a la acción */}
        <Link to="/registro"
          className="flex items-center justify-center gap-2 bg-(--marca-principal) text-(--texto-inverso) font-medium text-sm px-5 py-3 rounded-full hover:opacity-[0.88] hover:-translate-y-px transition-all duration-150">
          Empezar gratis
        </Link>
      </div>
    </section>
  );
}
