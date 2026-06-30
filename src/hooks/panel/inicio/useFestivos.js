/* useFestivos.js: Hook para cargar los próximos festivos nacionales de España.
Usa la API de OpenHolidays para obtener los festivos desde hoy hasta fin de año */
import { useState, useEffect } from 'react'

export function useFestivos() {
  // Estado para guardar la lista de festivos
  const [festivos, setFestivos] = useState([]);
  // Estado para saber si estamos cargando los datos
  const [cargando, setCargando] = useState(true);
  // Estado para guardar un mensaje de error si la carga falla
  const [error, setError] = useState(null);

  // useEffect se ejecuta cuando el componente se carga por primera vez
  useEffect(() => {

    /* ----- Función para cargar los festivos desde la API de OpenHolidays ----- */
    async function cargarFestivos() {
      try {
        // Calculo las fechas de inicio (hoy) y fin (31 de diciembre) para la consulta
        const hoy = new Date();
        const finAnio = new Date(hoy.getFullYear(), 11, 31);

        // Convierto las fechas al formato YYYY-MM-DD que espera la API
        const desde = hoy.toISOString().split('T')[0];
        const hasta = finAnio.toISOString().split('T')[0];

        // Llamo a la API de OpenHolidays para obtener los festivos de España
        const respuesta = await fetch(
          `https://openholidaysapi.org/PublicHolidays?countryIsoCode=ES&languageIsoCode=ES&validFrom=${desde}&validTo=${hasta}`
        );

        // Si la respuesta no es correcta, lanzo un error para que lo capture el catch
        if (respuesta.ok === false) {
          throw new Error();
        }

        // Convierto la respuesta a formato JSON para poder trabajar con los datos
        const data = await respuesta.json();

        // Para comparar las fechas, me quedo solo con la parte de la fecha (sin horas) de hoy
        const inicioDia = new Date(hoy).setHours(0, 0, 0, 0);

        // Recorro los festivos y me quedo solo con los nacionales (hasta 3 como máximo)
        const festivosNacionales = [];
        for (let i = 0; i < data.length; i++) {
          // Si el festivo es nacional, lo agrego a la lista de festivos nacionales
          if (data[i].nationwide === true) {
            festivosNacionales.push(data[i]);
          }
          // Cuando tengo 3 festivos nacionales, dejo de buscar
          if (festivosNacionales.length === 3) {
            break;
          }
        }

        // Para cada festivo nacional, calculo los días que faltan y busco su nombre en español
        const proximosFestivos = [];
        for (let i = 0; i < festivosNacionales.length; i++) {
          const festivoActual = festivosNacionales[i];
          // Busco el nombre en español dentro del array de nombres del festivo
          let nombreDelFestivo = '';
          for (let j = 0; j < festivoActual.name.length; j++) {
            if (festivoActual.name[j].language === 'ES') {
              nombreDelFestivo = festivoActual.name[j].text;
              break;
            }
          }

          // Si no encontré nombre en español, uso el primero del array como alternativa
          if (nombreDelFestivo === '' && festivoActual.name.length > 0) {
            nombreDelFestivo = festivoActual.name[0].text;
          }

          /* Calculo los días que faltan para este festivo.
          Comparo la fecha del festivo (sin horas) con la fecha de hoy (sin horas) para obtener la diferencia en milisegundos.
          Math.ceil se usa para redondear hacia arriba, así si faltan 1.5 días, se muestra como 2 días restantes */
          const fecha = new Date(festivoActual.startDate + 'T00:00:00');
          const diferenciaTiempo = fecha - inicioDia;
          const diasRestantes = Math.ceil(diferenciaTiempo / (1000 * 60 * 60 * 24));

          // Si todo es correcto, agrego este festivo a la lista de próximos festivos
          proximosFestivos.push({
            nombre: nombreDelFestivo,
            fecha: festivoActual.startDate,
            diasRestantes: diasRestantes,
          });
        }
        setFestivos(proximosFestivos);

      } catch {
        setError('No se pudieron cargar los festivos');
      }
      setCargando(false);
    }
    // Llamo a la función para cargar los festivos
    cargarFestivos();
  }, []);

  // Devuelvo los festivos, el estado de carga y el posible error
  return { festivos, cargando, error };
}
