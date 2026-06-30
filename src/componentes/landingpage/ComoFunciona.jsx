/* ComoFunciona.jsx: Sección que explica cómo funciona Convive con un título, una descripción y un vídeo del panel */
import video from '../../recursos/videos/video-panel.mp4'

export function ComoFunciona() {
  {/* Sección de cómo funciona */}
  return (
    <section id="como-funciona" className="py-12 sm:py-20 px-6 bg-(--fondo-principal)">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">

        {/* Cabecera con título y descripción */}
        <div className="flex flex-col items-center text-center">
          <span className="bg-(--fondo-secundario) text-(--texto-secundario) text-xs font-medium px-4 py-1.5 rounded-full mb-4">
            Cómo funciona
          </span>
          <h2 className="font-gelica font-light text-4xl sm:text-5xl leading-tight tracking-tight text-(--texto-base) max-w-2xl mb-4">
            Organiza tu piso en menos de un minuto
          </h2>
          <p className="text-(--texto-secundario) font-normal text-base leading-relaxed max-w-lg">
            Crea tu piso, invita a tus compañeros y empieza a organizarlo todo desde el primer día.
          </p>
        </div>

        {/* Vídeo del panel */}
        <div className="rounded-2xl overflow-hidden border border-(--borde-base) shadow-xl shadow-black/5">
          <video src={video} className="w-full h-auto block" controls playsInline />
        </div>

      </div>
    </section>
  )
}
