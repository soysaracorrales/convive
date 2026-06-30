/* AvisoLegal.jsx: Página de aviso legal, con información sobre el titular del sitio, propiedad intelectual, responsabilidad, 
protección de datos, cookies, legislación aplicable, y contacto */
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BarraNavegacionLegal } from '../../componentes/legal/BarraNavegacionLegal.jsx'
import { PiePagina } from '../../componentes/landingpage/PiePagina.jsx'

export function AvisoLegal() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => { 
    document.title = 'Aviso Legal - Convive' 
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-(--fondo-principal)">
      {/* Menú de navegación */}
      <BarraNavegacionLegal />

      {/* Contenido principal */}
      <main className="flex-1 pt-30 pb-12 md:pt-40 md:pb-16 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Título */}
          <h1 className="font-gelica font-light text-6xl leading-[105%] max-lg:text-4xl text-(--texto-base) mb-2">Aviso legal</h1>
          <p className="text-sm leading-[1.6] text-(--texto-terciario) mb-6">
            Última actualización: mayo de 2026
          </p>
          <hr className="border-(--borde-base) mb-10" />

          {/* 1. Titular del sitio web */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">1. Titular del sitio web</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario) mb-4">
              En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
              Información y de Comercio Electrónico (LSSICE), se facilitan los siguientes datos identificativos:
            </p>
            <ul className="flex flex-col gap-1.5 text-sm text-(--texto-secundario) list-disc list-inside">
              <li><span className="text-(--texto-base) font-medium">Denominación:</span> Convive</li>
              <li><span className="text-(--texto-base) font-medium">Responsable:</span> Sara Corrales Rol</li>
              <li>
                <span className="text-(--texto-base) font-medium">Correo electrónico: </span>
                <a href="mailto:hello.convive@gmail.com" className="hover:opacity-60 transition-opacity duration-150">hello.convive@gmail.com</a>
              </li>
              <li><span className="text-(--texto-base) font-medium">Domicilio:</span> Cáceres, España</li>
              <li><span className="text-(--texto-base) font-medium">NIF/CIF:</span> 86589655A</li>
            </ul>
          </section>

          {/* 2. Objeto y ámbito de aplicación */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">2. Objeto y ámbito de aplicación</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              El presente Aviso Legal regula el acceso y uso del sitio web y de la aplicación web Convive, herramienta
              de gestión de piso compartido. El acceso al sitio implica la aceptación íntegra de las condiciones aquí
              recogidas.
            </p>
          </section>

          {/* 3. Propiedad intelectual e industrial */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">3. Propiedad intelectual e industrial</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Todos los contenidos del sitio web -incluyendo, sin carácter limitativo, textos, fotografías, gráficos,
              imágenes, iconos, logotipos, código fuente, diseño y arquitectura de la aplicación- son titularidad de
              Convive o de sus licenciantes, y están protegidos por la legislación española e internacional sobre
              propiedad intelectual e industrial. Queda prohibida su reproducción, distribución, comunicación pública
              o transformación sin autorización expresa y por escrito del titular.
            </p>
          </section>

          {/* 4. Responsabilidad por el uso del sitio */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">4. Responsabilidad por el uso del sitio</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Convive no se responsabiliza de los daños o perjuicios derivados del uso del sitio web, ni de posibles
              errores en los contenidos. El usuario se compromete a hacer un uso lícito del servicio, absteniéndose de
              realizar actividades contrarias a la ley, la moral o el orden público, y a no dañar los sistemas
              informáticos de Convive o de terceros.
            </p>
          </section>

          {/* 5. Protección de datos personales */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">5. Protección de datos personales</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              El tratamiento de los datos personales recogidos a través del sitio se rige por nuestra <Link to="/politica-de-privacidad" className="text-(--texto-base) font-medium hover:opacity-60 transition-opacity duration-150">
                Política de privacidad</Link>, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).
            </p>
          </section>

          {/* 6. Política de cookies */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">6. Política de cookies</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Convive no utiliza cookies propias ni de terceros. La sesión del usuario se gestiona mediante el almacenamiento local del
              navegador (localStorage), que no tiene la consideración de cookie. Puedes consultar los detalles en nuestra <Link to="/politica-de-cookies" className="text-(--texto-base) font-medium hover:opacity-60 transition-opacity duration-150">
                Política de cookies</Link>.
            </p>
          </section>

          {/* 7. Legislación aplicable y jurisdicción */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">7. Legislación aplicable y jurisdicción</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              El presente Aviso Legal se rige por la legislación española. Para la resolución de cualquier controversia
              derivada del acceso o uso del sitio web, las partes se someten a los Juzgados y Tribunales competentes
              conforme a la normativa vigente, renunciando expresamente a cualquier otro fuero que pudiera
              corresponderles.
            </p>
          </section>

          {/* Contacto */}
          <hr className="border-(--borde-base) mb-8 mt-4" />
          <div>
            <p className="text-(--texto-sutil) text-sm">
              Si tienes cualquier duda sobre este aviso legal puedes contactarnos en 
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
