/* LandingPage.jsx: Landing page de Convive, con toda la información sobre la aplicación web */
import { useEffect } from 'react'
import { BarraNavegacion } from '../../componentes/landingpage/BarraNavegacion.jsx'
import { Portada } from '../../componentes/landingpage/Portada.jsx'
import { PuntosClaves } from '../../componentes/landingpage/PuntosClaves.jsx'
import { Funcionalidades } from '../../componentes/landingpage/Funcionalidades.jsx'
import { CTA } from '../../componentes/landingpage/CTA.jsx'
import { OpinionesUsuarios } from '../../componentes/landingpage/OpinionesUsuarios.jsx'
import { ComoFunciona } from '../../componentes/landingpage/ComoFunciona.jsx'
import { FAQ } from '../../componentes/landingpage/FAQ.jsx'
import { BannerNumeros } from '../../componentes/landingpage/BannerNumeros.jsx'
import { PiePagina } from '../../componentes/landingpage/PiePagina.jsx'

export function LandingPage() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Convive'
  }, []);

  return (
    <>
      <BarraNavegacion />
      <main>
        <Portada />
        <PuntosClaves />
        <Funcionalidades />
        <ComoFunciona />
        <CTA />
        <OpinionesUsuarios />
        <BannerNumeros />
        <FAQ />
      </main>
      <PiePagina />
    </>
  );
}
