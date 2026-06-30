/* PoliticaPrivacidad.jsx: Página de política de privacidad, con información sobre el responsable del tratamiento, datos que se recogen, 
finalidad, base legal, plazo de conservación, destinatarios, derechos de los usuarios, cookies, y contacto */
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BarraNavegacionLegal } from '../../componentes/legal/BarraNavegacionLegal.jsx'
import { PiePagina } from '../../componentes/landingpage/PiePagina.jsx'

export function PoliticaPrivacidad() {
  {/* Cambia el título de la página cuando se carga */}
  useEffect(() => { 
    document.title = 'Política de privacidad - Convive' 
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-(--fondo-principal)">
      {/* Menú de navegación */}
      <BarraNavegacionLegal />

      {/* Contenido principal */}
      <main className="flex-1 pt-30 pb-12 md:pt-40 md:pb-16 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Título */}
          <h1 className="font-gelica font-light text-6xl leading-[105%] max-lg:text-4xl text-(--texto-base) mb-2">Política de privacidad</h1>
          <p className="text-sm leading-[1.6] text-(--texto-terciario) mb-6">
            Última actualización: mayo de 2026
          </p>
          <hr className="border-(--borde-base) mb-10" />

          {/* 1. Responsable del tratamiento */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">1. Responsable del tratamiento</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario) mb-4">
              El responsable del tratamiento de los datos personales recogidos a través de este sitio web es:
            </p>
            <ul className="flex flex-col gap-1.5 text-sm text-(--texto-secundario) list-disc list-inside">
              <li><span className="text-sm text-(--texto-base) font-medium">Denominación:</span> Convive</li>
              <li><span className="text-sm text-(--texto-base) font-medium">Responsable:</span> Sara Corrales Rol</li>
              <li>
                <span className="text-(--texto-base) font-medium">Correo electrónico: </span>
                <a href="mailto:hello.convive@gmail.com" className="hover:opacity-60 transition-opacity duration-150">hello.convive@gmail.com</a>
              </li>
              <li><span className="text-sm text-(--texto-base) font-medium">Domicilio:</span> Cáceres, España</li>
              <li><span className="text-sm text-(--texto-base) font-medium">NIF/CIF:</span> 86589655A</li>
            </ul>
          </section>

          {/* 2. Datos que recogemos */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">2. Datos que recogemos</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario) mb-4">
              Recopilamos los siguientes datos personales cuando te registras o utilizas Convive:
            </p>
            <ul className="flex flex-col gap-1.5 text-sm text-(--texto-secundario) list-disc list-inside">
              <li><span className="text-sm">Nombre</span></li>
              <li><span className="text-sm">Dirección de correo electrónico</span></li>
              <li><span className="text-sm">Contraseña (almacenada de forma cifrada)</span></li>
              <li><span className="text-sm">Datos de uso de la aplicación (tareas, gastos, lista de la compra y calendario)</span></li>
            </ul>
          </section>

          {/* 3. Finalidad del tratamiento */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">3. Finalidad del tratamiento</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario) mb-4">
              Tratamos tus datos con las siguientes finalidades:
            </p>
            <ul className="flex flex-col gap-1.5 text-sm text-(--texto-secundario) list-disc list-inside">
              <li><span className="text-sm">Gestionar tu cuenta y acceso a la plataforma</span></li>
              <li><span className="text-sm">Permitir la colaboración entre los miembros de tu piso</span></li>
              <li><span className="text-sm">Mejorar el servicio a partir del uso y funcionamiento de la plataforma</span></li>
            </ul>
          </section>

          {/* 4. Base legal del tratamiento */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">4. Base legal del tratamiento</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              La base legal para el tratamiento de tus datos es la ejecución del contrato de prestación de servicios
              que aceptas al registrarte (art. 6.1.b RGPD), así como tu consentimiento expreso para el envío de
              comunicaciones (art. 6.1.a RGPD).
            </p>
          </section>

          {/* 5. Plazo de conservación */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">5. Plazo de conservación</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Conservaremos tus datos mientras mantengas una cuenta activa en Convive. Una vez que elimines tu cuenta,
              tus datos serán suprimidos o anonimizados en un plazo máximo de 30 días, salvo que la ley nos obligue a
              conservarlos durante un período mayor.
            </p>
          </section>

          {/* 6. Destinatarios de los datos */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">6. Destinatarios de los datos</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              No cedemos tus datos a terceros salvo obligación legal. Utilizamos Supabase como proveedor de
              infraestructura y base de datos, que actúa como encargado del tratamiento y está sujeto a las mismas
              garantías exigidas por el RGPD.
            </p>
          </section>

          {/* 7. Tus derechos */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">7. Tus derechos</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario) mb-4">
              Puedes ejercer en cualquier momento los siguientes derechos enviando un correo a
              <a href="mailto:hello.convive@gmail.com" className="text-(--texto-base) font-medium hover:opacity-60 transition-opacity duration-150"> hello.convive@gmail.com</a>:
            </p>
            <ul className="flex flex-col gap-1.5 text-sm text-(--texto-secundario) list-disc list-inside">
              <li><span className="text-sm font-medium text-(--texto-base)">Acceso:</span> conocer qué datos tratamos sobre ti</li>
              <li><span className="text-sm font-medium text-(--texto-base)">Rectificación:</span> corregir datos inexactos</li>
              <li><span className="text-sm font-medium text-(--texto-base)">Supresión:</span> solicitar la eliminación de tus datos</li>
              <li><span className="text-sm font-medium text-(--texto-base)">Oposición:</span> oponerte a determinados tratamientos</li>
              <li><span className="text-sm font-medium text-(--texto-base)">Portabilidad:</span> recibir tus datos en formato estructurado</li>
              <li><span className="text-sm font-medium text-(--texto-base)">Limitación:</span> solicitar la restricción del tratamiento</li>
            </ul>
            <p className="leading-relaxed text-(--texto-secundario) mt-4 text-sm">
              Si consideras que el tratamiento no se ajusta a la normativa, puedes presentar una reclamación ante la
              <a href="https://www.aepd.es" target="_blank" rel="noreferrer" className="text-(--texto-base) font-medium hover:opacity-60 transition-opacity duration-150"> Agencia Española de Protección de Datos (aepd.es)</a>.
            </p>
          </section>

          {/* 8. Cookies */}
          <section className="mb-10">
            <h2 className="font-gelica font-light text-2xl leading-[118%] max-lg:text-xl text-(--texto-base) mb-3">8. Cookies</h2>
            <p className="text-sm leading-relaxed text-(--texto-secundario)">
              Convive no utiliza cookies propias ni de terceros. La sesión del usuario se gestiona mediante el almacenamiento local del navegador
              (localStorage). Consulta nuestra <Link to="/politica-de-cookies" className="text-(--texto-base) font-medium hover:opacity-60 transition-opacity duration-150">Política de cookies</Link> para más información.
            </p>
          </section>

          {/* Contacto */}
          <hr className="border-(--borde-base) mb-8 mt-4" />
          <div>
            <p className="text-(--texto-sutil) text-sm">
              Si tienes cualquier duda sobre esta política de privacidad puedes contactarnos en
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
