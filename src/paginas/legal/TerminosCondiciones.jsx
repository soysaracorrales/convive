/* TerminosCondiciones.jsx: Página de términos y condiciones de uso, contiene información sobre la aceptación de los términos, 
descripción del servicio, registro y cuenta de usuario, uso aceptable, propiedad intelectual, limitación de responsabilidad, modificación de los términos, legislación aplicable y contacto */
import { useEffect } from 'react'
import { BarraNavegacionLegal } from '../../componentes/legal/BarraNavegacionLegal.jsx'
import { PiePagina } from '../../componentes/landingpage/PiePagina.jsx'

export function TerminosCondiciones() {
  {/* Cambia el título de la página cuando se carga */}
  useEffect(() => { 
    document.title = 'Términos y condiciones - Convive' 
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-(--fondo-principal)">
      {/* Menú de navegación */}
      <BarraNavegacionLegal />

      {/* Contenido principal */}
      <main className="flex-1 pt-30 pb-12 md:pt-40 md:pb-16 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Título */}
          <h1 className="font-gelica font-light text-6xl leading-[105%] max-lg:text-4xl text-(--texto-base) mb-2">Términos y condiciones</h1>
          <p className="text-sm leading-[1.6] text-(--texto-terciario) mb-6">
            Última actualización: mayo de 2026
          </p>
          <hr className="border-(--borde-base) mb-10" />

          {/* 1. Aceptación de los términos */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">1. Aceptación de los términos</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              El acceso y uso de Convive implica la aceptación plena y sin reservas de los presentes Términos y
              condiciones. Si no estás de acuerdo con alguno de ellos, te rogamos que no utilices el servicio.
            </p>
          </section>

          {/* 2. Descripción del servicio */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">2. Descripción del servicio</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Convive es una aplicación web de gestión de piso compartido que facilita la organización de tareas,
              gastos y comunicación entre compañeros de piso. El servicio se presta a través del sitio web y está
              disponible para usuarios registrados.
            </p>
          </section>

          {/* 3. Registro y cuenta de usuario */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">3. Registro y cuenta de usuario</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario) mb-4">
              Para acceder a las funcionalidades de Convive es necesario crear una cuenta. Al registrarte te
              comprometes a:
            </p>
            <ul className="flex flex-col gap-1.5 text-sm text-(--texto-secundario) list-disc list-inside">
              <li>Proporcionar información veraz, completa y actualizada.</li>
              <li>Mantener la confidencialidad de tus credenciales de acceso.</li>
              <li>Notificar de inmediato cualquier uso no autorizado de tu cuenta.</li>
              <li>Ser el único responsable de las actividades realizadas desde tu cuenta.</li>
            </ul>
          </section>

          {/* 4. Uso aceptable */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">4. Uso aceptable</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario) mb-4">
              El usuario se compromete a hacer un uso lícito del servicio y a no utilizarlo para:
            </p>
            <ul className="flex flex-col gap-1.5 text-sm text-(--texto-secundario) list-disc list-inside">
              <li>Vulnerar derechos de terceros o la legislación vigente.</li>
              <li>Difundir contenidos ilícitos, ofensivos o que inciten al odio.</li>
              <li>Interferir en el funcionamiento técnico de la plataforma.</li>
              <li>Suplantar la identidad de otras personas.</li>
            </ul>
          </section>

          {/* 5. Propiedad intelectual */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">5. Propiedad intelectual</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Todos los elementos de Convive -diseño, código, marca, logotipo y contenidos- son propiedad de
              Convive o de sus licenciantes y están protegidos por la legislación sobre propiedad intelectual e
              industrial. Queda prohibida su reproducción o uso sin autorización expresa por escrito.
            </p>
          </section>

          {/* 6. Limitación de responsabilidad */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">6. Limitación de responsabilidad</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Convive no garantiza la disponibilidad continua del servicio ni se responsabiliza de los daños
              derivados de interrupciones, errores técnicos o usos indebidos por parte de los usuarios. El servicio
              se ofrece «tal cual» y sin garantías de ningún tipo más allá de las exigidas por la ley.
            </p>
          </section>

          {/* 7. Modificación de los términos */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">7. Modificación de los términos</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Convive se reserva el derecho a modificar los presentes Términos y condiciones en cualquier momento.
              Los cambios se comunicarán a través del sitio web y entrarán en vigor desde su publicación. El uso
              continuado del servicio tras la publicación de los cambios implica su aceptación.
            </p>
          </section>

          {/* 8. Legislación aplicable */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">8. Legislación aplicable y jurisdicción</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Los presentes Términos y condiciones se rigen por la legislación española. Para cualquier controversia
              derivada de su interpretación o cumplimiento, las partes se someten a los Juzgados y Tribunales
              competentes conforme a la normativa vigente.
            </p>
          </section>

          {/* Contacto */}
          <hr className="border-(--borde-base) mb-8 mt-4" />
          <div>
            <p className="text-(--texto-sutil) text-sm">
              Si tienes cualquier duda sobre estos términos y condiciones puedes contactarnos en
              <a href="mailto:hello.convive@gmail.com" className="text-(--texto-base) font-medium hover:opacity-60 transition-opacity duration-150"> hello.convive@gmail.com
              </a>.
            </p>
          </div>

        </div>
      </main>
      
      {/* Pie de página */}
      <PiePagina />
    </div>
  )
}
