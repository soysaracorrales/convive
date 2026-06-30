/* PoliticaCookies.jsx: Página de política de cookies, con información sobre qué son las cookies, 
qué cookies se utilizan en el sitio, cómo gestionarlas, y la base legal para su uso */
import { useEffect } from 'react'
import { BarraNavegacionLegal } from '../../componentes/legal/BarraNavegacionLegal.jsx'
import { PiePagina } from '../../componentes/landingpage/PiePagina.jsx'

export function PoliticaCookies() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => { 
    document.title = 'Política de cookies - Convive' 
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-(--fondo-principal)">
      {/* Menú de navegación */}
      <BarraNavegacionLegal />

      {/* Contenido principal */}
      <main className="flex-1 pt-30 pb-12 md:pt-40 md:pb-16 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Título */}
          <h1 className="font-gelica font-light text-6xl leading-[105%] max-lg:text-4xl text-(--texto-base) mb-2">Política de cookies</h1>
          <p className="text-sm leading-[1.6] text-(--texto-terciario) mb-6">
            Última actualización: mayo de 2026
          </p>
          <hr className="border-(--borde-base) mb-10" />

          {/* 1. ¿Qué son las cookies? */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">1. ¿Qué son las cookies?</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web.
              Se utilizan ampliamente para que los sitios web funcionen correctamente, de manera más eficiente, y para
              proporcionar información a los propietarios del sitio.
            </p>
          </section>

          {/* 2. Cookies que utilizamos */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">2. Cookies que utilizamos</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Convive no utiliza cookies propias ni de terceros. La sesión del usuario se gestiona mediante
              el almacenamiento local del navegador (localStorage),
              que no tiene la consideración de cookie y no está sujeto a la normativa de cookies.
            </p>
          </section>

          {/* 3. Tipos de cookies por categoría */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">3. Clasificación por categoría</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Al no utilizarse cookies, no aplica ninguna clasificación por categoría.
            </p>
          </section>

          {/* 4. Cómo gestionar las cookies */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">4. Cómo gestionar o desactivar las cookies</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario) mb-4">
              Puedes permitir, bloquear o eliminar las cookies instaladas en tu dispositivo desde la configuración de tu
              navegador. Ten en cuenta que desactivar ciertas cookies puede afectar al funcionamiento del sitio.
            </p>
            <ul className="flex flex-col gap-1.5 text-(--texto-secundario) list-disc list-inside">
              <li>
                <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noreferrer" className="text-(--texto-base) text-sm font-medium hover:opacity-60 transition-opacity duration-150">
                  Google Chrome
                </a>
              </li>
              <li>
                <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noreferrer" className="text-(--texto-base) text-sm font-medium hover:opacity-60 transition-opacity duration-150">
                  Mozilla Firefox
                </a>
              </li>
              <li>
                <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noreferrer" className="text-(--texto-base) text-sm font-medium hover:opacity-60 transition-opacity duration-150">
                  Safari
                </a>
              </li>
              <li>
                <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noreferrer" className="text-(--texto-base) text-sm font-medium hover:opacity-60 transition-opacity duration-150">
                  Microsoft Edge
                </a>
              </li>
            </ul>
          </section>

          {/* 5. Base legal */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">5. Base legal</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Al no utilizarse cookies, no es necesario consentimiento alguno. El almacenamiento local (localStorage) utilizado para gestionar
              la sesión no está sujeto a la normativa de cookies ni al art. 22.2 de la LSSICE.
            </p>
          </section>

          {/* Contacto */}
          <hr className="border-(--borde-base) mb-8 mt-4" />
          <div>
            <p className="text-(--texto-sutil) text-sm">
              Si tienes cualquier duda sobre esta política de cookies puedes contactarnos en 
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
