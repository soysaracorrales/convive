/* TarjetaTiempo.jsx: Muestra el tiempo actual en la zona del usuario,
incluyendo temperatura, sensación térmica, humedad y descripción del estado */
import { useTiempo } from '../../../hooks/panel/inicio/useTiempo'

export function TarjetaTiempo() {

  // Obtengo del hook useTiempo toda la información y funciones necesarias
  const { clima, cargando, error } = useTiempo();

  // Si los datos se están cargando, muestro un spinner
  if (cargando) {
    return (
      <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-5 flex items-center gap-3">
        {/* Icono de spinner */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="animate-spin text-(--marca-principal) shrink-0">
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        <span className="text-sm font-montserrat text-(--texto-terciario)">Cargando tiempo...</span>
      </div>
    );
  }

  // Si hay un error o no hay datos, no muestro nada
  if (error || !clima) {
    return null;
  }

  {/* Tarjeta de tiempo */}
  return (
    <div className="bg-(--fondo-terciario) border border-(--borde-base) rounded-2xl p-5 flex flex-col gap-4">

      {/* Título */}
      <div className="flex items-center gap-2">
        {/* Icono de nube */}
        <span className="text-(--marca-principal)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>
          </svg>
        </span>
        <h2 className="text-sm font-semibold font-montserrat text-(--texto-base)">Tiempo en tu zona</h2>
      </div>

      {/* Datos del clima */}
      <div className="flex items-center gap-3">

        {/* Icono del estado del tiempo */}
        <img src={`https://openweathermap.org/img/wn/${clima.icono}.png`} alt={clima.descripcion} className="w-10 h-10 shrink-0" />

        <div>
          {/* Temperatura y descripción */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-semibold font-montserrat text-(--texto-base)">{clima.temperatura}°C</span>
            <span className="text-sm font-montserrat text-(--texto-terciario) capitalize">{clima.descripcion}</span>
          </div>

          {/* Ciudad, sensación térmica y humedad */}
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs font-montserrat text-(--texto-terciario)">{clima.ciudad}</span>
            <span className="text-(--texto-terciario)">-</span>
            <span className="text-xs font-montserrat text-(--texto-terciario)">Sensación {clima.sensacion}°C</span>
            <span className="text-(--texto-terciario)">-</span>
            <span className="text-xs font-montserrat text-(--texto-terciario)">{clima.humedad}% humedad</span>
          </div>
        </div>
      </div>
    </div>
  );
}
