/* PanelAdmin.jsx: Panel de administración que muestra un resumen de los datos, estadísticas y tablas con la información de pisos y personas */
import { useEffect } from 'react'
import { usePanelAdmin } from '../../hooks/administracion/usePanelAdmin.js'
import { CabeceraPanelAdmin } from '../../componentes/admin/panel/CabeceraPanelAdmin.jsx'
import { TarjetasResumen } from '../../componentes/admin/panel/TarjetasResumen.jsx'
import { TarjetasEstadisticas } from '../../componentes/admin/panel/TarjetasEstadisticas.jsx'
import { TablaPisosAdmin } from '../../componentes/admin/panel/TablaPisosAdmin.jsx'
import { TablaPersonasAdmin } from '../../componentes/admin/panel/TablaPersonasAdmin.jsx'
import { PersonasSinPisoAdmin } from '../../componentes/admin/panel/PersonasSinPisoAdmin.jsx'

export function PanelAdmin() {

  {/* Cambio el título de la página cuando se carga */} 
  useEffect(() => {
    document.title = 'Panel de Administración - Convive';
  }, []);

  // Obtengo del hook usePanelAdmin los datos, el estado de carga y la función para cerrar sesión
  const { datos, cargando, cerrarSesion } = usePanelAdmin();

  // Si se están cargando los datos o aún no están disponibles, se muestra un spinner de carga
  if (cargando || !datos) {
    return (
      <div className="min-h-screen bg-(--fondo-secundario) flex items-center justify-center">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="animate-spin text-(--marca-principal)">
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-(--fondo-secundario)">
      {/* Cabecera del panel con botón de cerrar sesión */}
      <CabeceraPanelAdmin cerrarSesion={cerrarSesion} />
      <main className="px-8 py-10">
        {/* Contenedor principal con tarjetas de resumen, estadísticas y tablas */}
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          {/* Tarjeta de resumen */}
          <TarjetasResumen totalPisos={datos.totalPisos} totalPersonas={datos.totalPersonas} ultimoPiso={datos.ultimoPiso} ultimaPersona={datos.ultimaPersona} />
          
          {/* Tarjeta de estadísticas */}
          <TarjetasEstadisticas pisoConMasMiembros={datos.pisoConMasMiembros} tasaConversion={datos.tasaConversion} mediaMiembros={datos.mediaMiembros} />
          
          {/* Tabla con los datos de los pisos */}
          <TablaPisosAdmin pisos={datos.pisos} />
          
          {/* Tabla con los datos de las personas */}
          <TablaPersonasAdmin personas={datos.personas} />
          
          {/* Tabla con los datos de las personas sin piso */}
          <PersonasSinPisoAdmin personasSinPiso={datos.personasSinPiso} />
        </div>
      </main>
    </div>
  )
}
