/* Inicio.jsx: Página para mostrar el panel principal del piso, con un saludo al usuario y un resumen de lo que está pasando.
Muestra las 4 tarjetas resumen, la actividad reciente, los pendientes de hoy, el clima, el turno de la semana, los festivos y las reglas del piso */
import { useState, useEffect } from 'react'
import { BarraLateral } from '../../componentes/panel/BarraLateral.jsx'
import { BarraSuperior } from '../../componentes/panel/BarraSuperior.jsx'
import { TarjetasResumen } from '../../componentes/panel/inicio/TarjetasResumen.jsx'
import { TarjetaActividadReciente } from '../../componentes/panel/inicio/TarjetaActividadReciente.jsx'
import { TarjetaPendienteHoy } from '../../componentes/panel/inicio/TarjetaPendienteHoy.jsx'
import { TarjetaTiempo } from '../../componentes/panel/inicio/TarjetaTiempo.jsx'
import { TarjetaTurnoSemana } from '../../componentes/panel/inicio/TarjetaTurnoSemana.jsx'
import { TarjetaFestivos } from '../../componentes/panel/inicio/TarjetaFestivos.jsx'
import { TarjetaReglas } from '../../componentes/panel/inicio/TarjetaReglas.jsx'
import { useInicio } from '../../hooks/panel/inicio/useInicio.js'
import { useReglas } from '../../hooks/piso/useReglas.js'

export function Inicio() {
  {/* Cambio el título de la página cuando se carga */}
  useEffect(() => {
    document.title = 'Inicio - Convive'
  }, []);

  // Estado para controlar si el menú lateral está abierto o cerrado (pantallas pequeñas)
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Obtengo del hook useInicio el saludo y el nombre del usuario
  const { nombre, saludo, cargando } = useInicio();

  // Obtengo del hook useReglas las reglas del piso
  const { reglas, cargando: cargandoReglas } = useReglas();

  // Función para cerrar el menú lateral (solo en pantallas pequeñas)
  function cerrarMenu() { 
    setMenuAbierto(false);
  }

  // Función para alternar el estado del menú lateral en pantallas pequeñas (abrir o cerrar)
  function alternarMenu() { 
    setMenuAbierto(valorActual => !valorActual);
  }

  return (
    <div className="flex min-h-screen md:h-screen bg-(--fondo-secundario) p-3 gap-3">

      {/* Barra lateral de navegación */}
      <BarraLateral estaAbierto={menuAbierto} cerrarMenu={cerrarMenu} />

      <div className="flex flex-col flex-1 min-w-0">

        {/* Barra superior con botón para abrir y cerrar el menú en pantallas pequeñas */}
        <BarraSuperior alternarMenu={alternarMenu} />

        <main className="flex-1 overflow-y-auto p-5">

          {/* Si los datos se están cargando, muestro un spinner */}
          {cargando ? (
            <div className="flex flex-col items-center justify-center h-full">
              {/* Icono de spinner */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mb-3 animate-spin text-(--marca-principal)">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              <p className="text-sm font-montserrat text-(--texto-terciario)">Cargando inicio...</p>
            </div>
          ) : (

          /* Si se han cargado los datos, muestro el contenido de la página */
          <div className="flex flex-col gap-6">

            {/* Título con un saludo personalizado y descripción */}
            <div>
              <h1 className="text-2xl font-semibold font-montserrat text-(--texto-base)">{saludo}, {nombre}</h1>
              <p className="text-sm font-montserrat text-(--texto-terciario) mt-1">Aquí tienes un resumen de lo que está pasando en tu piso.</p>
            </div>

            {/* Tarjetas resumen con los datos del piso */}
            <TarjetasResumen />

            {/* Tarjetas de actividad pendiente y reciente, y tarjetas del turno de la semana, clima, festivos y reglas del piso */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">

              {/* Tarjetas de actividad pendiente y actividad reciente */}
              <div className="flex flex-col gap-4">
                <TarjetaPendienteHoy />
                <TarjetaActividadReciente />
              </div>

              {/* Tarjetas del turno de la semana, clima, festivos y reglas del piso */}
              <div className="flex flex-col gap-4">
                <TarjetaTurnoSemana />
                <TarjetaTiempo />
                <TarjetaFestivos />
                <TarjetaReglas reglas={reglas} cargando={cargandoReglas} />
              </div>
            </div>
          </div>
          )}

        </main>
      </div>
    </div>
  )
}
