/* Portada.jsx: Sección principal con título, subtítulo, botones de registro e inicio de sesión,
opiniones de usuarios y vista previa del panel */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import imgInicio from '../../recursos/imagenes/panel-inicio.webp'
import imgTareas from '../../recursos/imagenes/panel-tareas.webp'
import imgGastos from '../../recursos/imagenes/panel-gastos.webp'
import imgListaCompra from '../../recursos/imagenes/panel-lista-de-la-compra.webp'
import imgTurnos from '../../recursos/imagenes/panel-turnos-de-limpieza.webp'
import imgNotas from '../../recursos/imagenes/panel-notas.webp'
import fondo from '../../recursos/imagenes/fondo-cta.webp'

// Array de secciones del panel con su id, etiqueta, imagen y un icono
const SECCIONES = [
  {
    id: 'inicio', 
    etiqueta: 'Inicio', 
    imagen: imgInicio,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: 'tareas', 
    etiqueta: 'Tareas', 
    imagen: imgTareas,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    id: 'gastos', 
    etiqueta: 'Gastos', 
    imagen: imgGastos,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12V22H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16v4"/>
        <path d="M22 12a2 2 0 0 0-2-2h-4a2 2 0 0 0 0 4h4a2 2 0 0 0 2-2z"/>
      </svg>
    ),
  },
  {
    id: 'compra', 
    etiqueta: 'Lista de la compra', 
    etiquetaCorta: 'Lista', 
    imagen: imgListaCompra,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    id: 'turnos', 
    etiqueta: 'Turnos de limpieza', 
    etiquetaCorta: 'Turnos', 
    imagen: imgTurnos,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    ),
  },
  {
    id: 'notas', 
    etiqueta: 'Notas', 
    imagen: imgNotas,
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
      </svg>
    ),
  },
]

/* Array de avatares de usuarios para mostrar en la sección de opiniones de la portada.
Las imágenes son generadas aleatoriamente usando la API de randomuser.me para dar un aspecto más realista */
const AVATARES_USUARIOS = [
  "https://randomuser.me/api/portraits/women/21.jpg",
  "https://randomuser.me/api/portraits/men/88.jpg",
  "https://randomuser.me/api/portraits/women/10.jpg",
  "https://randomuser.me/api/portraits/men/12.jpg",
]

// Componente pequeño para mostrar las 5 estrellas de valoración en cada opinión del usuario
function Estrellas() {
  const estrellas = [];
  for (let i = 0; i < 5; i++) {
    estrellas.push(
      <svg key={i} xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="#fbbf24" className="w-4 h-4">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>,
    );
  }
  {/* Estrellas de valoración */}
  return <div className="flex gap-0.5">{estrellas}</div>;
}


export function Portada() {
  // Estado para controlar qué sección del panel está activa en la vista previa
  const [activa, setActiva] = useState('inicio');

  // Obtengo el índice de la sección activa para mostrar su imagen correspondiente
  const indice = SECCIONES.findIndex(seccion => seccion.id === activa);
  const seccionActiva = SECCIONES[indice];
  const imagenActiva = seccionActiva?.imagen;

  // Función para ir a la sección anterior (slider móvil)
  function irASeccionAnterior() {
    setActiva(SECCIONES[indice - 1].id);
  }

  // Función para ir a la sección siguiente (slider móvil)
  function irASeccionSiguiente() {
    setActiva(SECCIONES[indice + 1].id);
  }

  // Función para seleccionar una sección del panel al hacer clic (en pantallas grandes)
  function seleccionarSeccion(id) {
    function alSeleccionar() {
      setActiva(id);
    }
    return alSeleccionar;
  }

  {/* Portada */}
  return (
    <section className="flex flex-col items-center overflow-x-hidden">

      {/* Título principal, subtítulo, botones de acceso y opiniones */}
      <div className="flex flex-col items-center justify-center text-center pt-30 pb-10 md:pt-40 md:pb-22 px-4">

        {/* Etiqueta de usuarios */}
        <div className="bg-(--fondo-secundario) text-(--texto-secundario) text-xs font-medium px-4 py-1.5 rounded-full mb-4">
          500+ pisos organizados
        </div>

        {/* Título principal */}
        <h1 className="font-gelica font-light text-[42px] sm:text-7xl leading-tight tracking-tight text-(--texto-base) max-w-3xl lg:text-[88px]">
          Compartir piso<br />nunca fue tan fácil
        </h1>

        {/* Subtítulo */}
        <p className="font-normal text-(--texto-secundario) text-base sm:text-lg leading-7 max-w-xl mb-10 mt-5 px-2">
          Organiza tareas, divide gastos, gestiona la lista de la compra, los turnos de limpieza y comparte notas con tus compañeros. Tu piso en un solo lugar.
        </p>

        {/* Botones de registro e inicio de sesión */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-8">

          {/* Botón de registro */}
          <Link to="/registro"
            className="flex items-center justify-center gap-2 bg-(--marca-principal) text-(--texto-inverso) font-medium text-sm px-5 py-3 rounded-full hover:opacity-[0.88] hover:-translate-y-px transition-all duration-150">
            {/* Icono de persona */}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Crear mi piso
          </Link>

          {/* Botón de inicio de sesión */}
          <Link to="/acceso"
            className="flex items-center justify-center gap-2 border border-(--borde-base) text-(--texto-base) font-medium text-sm px-5 py-3 rounded-full hover:bg-(--fondo-secundario) hover:-translate-y-px transition-all duration-150">
            {/* Icono de flecha */}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            Iniciar sesión
          </Link>
        </div>

        {/* Opiniones de los usuarios */}
        <div className="flex flex-col sm:flex-row items-center gap-3">

          {/* Avatares de usuarios */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {/* Recorro el array de avatares de usuarios para mostrar su imagen en la sección de opiniones */}
              {AVATARES_USUARIOS.map((src, i) => (
                <img key={i} src={src} alt="usuario" className="w-9 h-9 rounded-full border-2 border-(--fondo-principal) object-cover" />
              ))}
            </div>
            <span className="text-sm text-(--texto-secundario) font-normal">500+ usuarios</span>
          </div>

          {/* Separador, solo visible en pantallas grandes */}
          <div className="hidden sm:block w-px h-4 bg-(--borde-base)" />

          {/* Estrellas y valoración */}
          <div className="flex items-center gap-3">
            <Estrellas />
            <span className="text-sm text-(--texto-secundario) font-normal">5.0</span>
          </div>
        </div>
      </div>

      {/* Sección de vista previa del panel */}
      <div className="relative w-screen left-1/2 -translate-x-1/2">

        {/* Imagen de fondo */}
        <img src={fondo} aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />

        {/* Overlay oscuro */}
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex justify-center">

          {/* Slider en pantallas pequeñas con flechas */}
          <div className="sm:hidden relative bg-(--fondo-principal) rounded-b-4xl flex items-center px-4 h-13 w-64">

            {/* Esquina cóncava izquierda */}
            <div className="absolute top-0 -left-8 w-8 h-8 bg-[radial-gradient(circle_at_0%_100%,transparent_32px,var(--fondo-principal)_32.5px)]" />
            {/* Esquina cóncava derecha */}
            <div className="absolute top-0 -right-8 w-8 h-8 bg-[radial-gradient(circle_at_100%_100%,transparent_32px,var(--fondo-principal)_32.5px)]" />

            {/* Botón de sección anterior */}
            <button onClick={irASeccionAnterior} disabled={indice === 0} className="p-2.5 rounded-full text-(--texto-base) bg-(--fondo-secundario) disabled:opacity-30 transition-all duration-150 cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Sección activa */}
            <span className="flex-1 flex items-center justify-center">
              <span className="flex items-center gap-1.5 text-sm font-medium text-(--texto-inverso) bg-(--marca-principal) px-4 py-1.5 rounded-full">
                {seccionActiva.icono}
                {/* Si la sección tiene una etiqueta corta, la uso en lugar de la etiqueta completa */}
                {seccionActiva.etiquetaCorta ?? seccionActiva.etiqueta}
              </span>
            </span>

            {/* Botón de sección siguiente */}
            <button onClick={irASeccionSiguiente} disabled={indice === SECCIONES.length - 1} className="p-2.5 rounded-full text-(--texto-base) bg-(--fondo-secundario) disabled:opacity-30 transition-all duration-150 cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          {/* Sección de botones en escritorio */}
          <div className="relative hidden sm:block bg-(--fondo-principal) rounded-b-4xl">

            {/* Esquina cóncava izquierda */}
            <div className="absolute top-0 -left-8 w-8 h-8 bg-[radial-gradient(circle_at_0%_100%,transparent_32px,var(--fondo-principal)_32.5px)]" />
            {/* Esquina cóncava derecha */}
            <div className="absolute top-0 -right-8 w-8 h-8 bg-[radial-gradient(circle_at_100%_100%,transparent_32px,var(--fondo-principal)_32.5px)]" />

            <div className="flex items-center gap-1 px-5 h-13">
              {/* Recorro el array de secciones para mostrar un botón por cada una, que al hacer clic muestre su imagen en la vista previa */}
              {SECCIONES.map(seccion => (
                <button key={seccion.id} onClick={seleccionarSeccion(seccion.id)} className={`relative text-sm px-4 py-1.5 rounded-full cursor-pointer whitespace-nowrap flex items-center gap-1.5 transition-all duration-200 ${seccionActiva.id === seccion.id ? 'bg-(--marca-principal) text-(--texto-inverso)' : 'text-(--texto-base) hover:bg-(--fondo-secundario)'}`}>
                  <span className="flex items-center gap-1.5">
                    {seccion.icono}{seccion.etiqueta}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Imagen previa del panel, cambia según la sección activa */}
        <div className="relative z-10 my-16 flex justify-center px-4">
          <div className="max-w-5xl w-full rounded-2xl overflow-hidden shadow-2xl">
            <img key={activa} src={imagenActiva} alt={`Panel ${activa}`} className="w-full h-auto block" />
          </div>
        </div>

      </div>

    </section>
  )
}
