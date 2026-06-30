/* useTiempo.js: Hook para obtener el tiempo actual en la zona del usuario.
Usa la API de OpenWeather con la geolocalización del navegador para obtener
temperatura, sensación térmica, humedad y descripción del estado */
import { useState, useEffect } from 'react'

// Obtengo la clave de la API de OpenWeather desde las variables de entorno
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

// Compruebo si el navegador soporta geolocalización para saber si puedo cargar el tiempo o no
let geolocalizable = false;
if (typeof navigator !== 'undefined' && navigator.geolocation) {
  geolocalizable = true;
}

export function useTiempo() {
  // Estado para los datos del tiempo (empieza vacío)
  const [clima, setClima] = useState(null);
  // Estado para saber si estamos cargando los datos (solo si hay geolocalización disponible)
  const [cargando, setCargando] = useState(geolocalizable);
  
  // Estado para guardar un mensaje de error si la carga falla
  let mensajeErrorInicial = null;
  if (geolocalizable === false) {
    mensajeErrorInicial = 'Geolocalización no disponible';
  }
  const [error, setError] = useState(mensajeErrorInicial);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    // Si el navegador no soporta geolocalización, salgo sin hacer nada
    if (geolocalizable === false) {
      return;
    }

    // ----- Función que se ejecuta al obtener la posición del usuario -----
    async function alObtenerPosicion(posicion) {
      const latitud = posicion.coords.latitude;
      const longitud = posicion.coords.longitude;
      try {
        // Llamo a la API de OpenWeather con las coordenadas del usuario
        const respuesta = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitud}&lon=${longitud}&appid=${API_KEY}&units=metric&lang=es`
        );

        // Si la respuesta no es correcta, lanzo un error para que lo capture el catch
        if (respuesta.ok === false) {
          throw new Error('Error ' + respuesta.status + ' al obtener el tiempo');
        }

        // Convierto la respuesta a JSON para poder trabajar con los datos
        const data = await respuesta.json();

        // Guardo en el estado la información del clima que quiero mostrar
        setClima({
          ciudad: data.name,
          temperatura: Math.round(data.main.temp),
          sensacion: Math.round(data.main.feels_like),
          descripcion: data.weather[0].description,
          icono: data.weather[0].icon,
          humedad: data.main.humidity,
        });

      } catch {
        setError('No se pudo cargar el tiempo');
      }
      setCargando(false);
    }

    // ----- Función que se ejecuta si el usuario deniega el permiso de ubicación -----
    function alDenegarUbicacion() {
      setError('Permiso de ubicación denegado');
      setCargando(false);
    }

    // Pido la ubicación actual del usuario al navegador
    navigator.geolocation.getCurrentPosition(alObtenerPosicion, alDenegarUbicacion);

  }, []);

  // Devuelvo los datos del clima, el estado de carga y el posible error
  return { clima, cargando, error };
}
