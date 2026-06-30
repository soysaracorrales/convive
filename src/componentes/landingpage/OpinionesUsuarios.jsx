/* OpinionesUsuarios.jsx: Sección con opiniones de usuarios en tarjetas, mostrando nombre, ubicación, texto y valoración */
import { Link } from "react-router-dom"

/* Array de opiniones de relleno, usado cuando aún no hay reseñas reales en la base de datos
Las imágenes son generadas aleatoriamente usando la API de randomuser.me para dar un aspecto más realista */
const OPINIONES_RELLENO = [
  {
    nombre: "Ariadna R.",
    ubicacion: "Piso en Cáceres",
    texto: "Desde que usamos Convive no hay más discusiones sobre quién compró el papel o limpió el baño. Un antes y un después total.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/women/46.jpg",
  },
  {
    nombre: "Marta L.",
    ubicacion: "Piso en Madrid",
    texto: "El apartado de gastos es una maravilla. Convive calcula el total y lo divide entre todos, así que no hay líos ni discusiones por el dinero.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/women/24.jpg",
  },
  {
    nombre: "Pablo M.",
    ubicacion: "Piso en Valencia",
    texto: "Súper fácil de configurar. En 30 segundos el piso estaba creado y todos los compañeros dentro. Sin tutoriales, sin configuración difícil.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/men/27.jpg",
  },
  {
    nombre: "Diego M.",
    ubicacion: "Piso en Bilbao",
    texto: "Llevamos 1 mes usándola y no hemos tenido ni una discusión sobre el dinero. Eso antes era imposible en nuestro piso.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    nombre: "Jorge C.",
    ubicacion: "Piso en Badajoz",
    texto: "Las tareas del piso están claras para todos. Se acabó discutir por la limpieza. Cada uno sabe lo que le toca y no hay excusas.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/men/58.jpg",
  },
  {
    nombre: "Samuel R.",
    ubicacion: "Piso en Salamanca",
    texto: "Le recomendé Convive a mis compañeros y en menos de un mes dejamos el grupo de WhatsApp del piso.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    nombre: "Irene R.",
    ubicacion: "Piso en Zaragoza",
    texto: "Nuestro casero se quedó impresionado de lo bien que teníamos el piso organizado. Todo gracias a Convive.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/women/21.jpg",
  },
  {
    nombre: "Natalia F.",
    ubicacion: "Piso en Granada",
    texto: "La lista de la compra compartida es lo más. Cada uno añade lo que falta y al ir al súper está todo claro.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/women/55.jpg",
  },
  {
    nombre: "Verónica P.",
    ubicacion: "Piso en Plasencia",
    texto: "Apuntamos la compra entre todos y nadie se olvida de nada. Antes siempre faltaba algo en la nevera.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/women/10.jpg",
  },
  {
    nombre: "Lucía G.",
    ubicacion: "Piso en Sevilla",
    texto: "Me encanta la sección de notas para dejar avisos a mis compañeros. Antes se perdían entre mensajes y ahora lo tenemos todo organizado.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/women/50.jpg",
  },
  {
    nombre: "Elena S.",
    ubicacion: "Piso en Barcelona",
    texto: "Llevaba meses buscando algo así. Ahora tenemos todo el piso organizado en un solo sitio y nadie se pierde nada.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/women/54.jpg",
  },
  {
    nombre: "Rodrigo T.",
    ubicacion: "Piso en Málaga",
    texto: "Creé el piso en 30 segundos, invité a los 4 compañeros y en 5 minutos ya teníamos la primera tarea asignada.",
    estrellas: 5,
    fotoPerfil: "https://randomuser.me/api/portraits/men/88.jpg",
  },
];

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

// Componente para mostrar cada opinión individual del usuario, con su imagen, nombre, ubicación, texto y foto de perfil
function TarjetaOpinion({ nombre, ubicacion, texto, fotoPerfil }) {
  {/* Tarjeta de opinión */}
  return (
    <div className="flex flex-col gap-3 rounded-2xl p-5 bg-(--fondo-secundario) border border-(--borde-base)">

      {/* Avatar del usuario con tick de verificado en la esquina, nombre y ubicación */}
      <div className="flex items-center gap-3">
        <div className="relative shrink-0">

          {/* Avatar del usuario */}
          <img src={fotoPerfil} alt={nombre} className="w-10 h-10 rounded-full object-cover" />

          {/* Tick de verificado en la esquina del avatar */}
          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center bg-(--marca-principal) border-2 border-(--fondo-secundario)">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" fill="white" className="w-2.5 h-2.5">
              <path fillRule="evenodd" d="M9.854 3.646a.5.5 0 010 .708l-4.5 4.5a.5.5 0 01-.708 0l-2-2a.5.5 0 01.708-.708L5 7.793l4.146-4.147a.5.5 0 01.708 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Nombre y ubicación del usuario */}
        <div className="flex flex-col">
          <span className="text-sm font-semibold leading-tight text-(--texto-base)">
            {nombre}
          </span>
          <span className="text-xs text-(--texto-secundario)">{ubicacion}</span>
        </div>
      </div>

      {/* Estrellas de valoración del usuario */}
      <Estrellas />

      {/* Texto de la opinión del usuario */}
      <p className="text-sm font-normal leading-relaxed text-(--texto-secundario)">
        "{texto}"
      </p>
    </div>
  )
}

export function OpinionesUsuarios() {
  {/* Sección de opiniones de usuarios */}
  return (
    <section id="opiniones" className="w-full py-12 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">

        {/* Cabecera de la sección */}
        <div className="flex flex-col items-center text-center">
          <span className="bg-(--fondo-secundario) text-(--texto-secundario) text-xs font-medium px-4 py-1.5 rounded-full mb-4">
            Opiniones
          </span>
          <h2 className="font-gelica font-light text-4xl sm:text-5xl leading-tight tracking-tight text-(--texto-base) max-w-3xl mb-4">
            Esto es lo que dicen quienes usan Convive
          </h2>
          <p className="text-(--texto-secundario) font-normal text-base sm:text-base leading-relaxed max-w-xl">
            Cientos de compañeros de piso ya organizan su vida juntos. Esto es lo que cuentan.
          </p>
        </div>

        {/* Sección de opiniones */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-h-240 sm:max-h-170 overflow-hidden">
            {/* Recorro el array de opiniones de relleno para mostrar cada opinión en una tarjeta */}
            {OPINIONES_RELLENO.map((opinion, i) => (
              <TarjetaOpinion key={i} fotoPerfil={opinion.fotoPerfil} nombre={opinion.nombre} ubicacion={opinion.ubicacion} texto={opinion.texto} />
            ))}
          </div>

          {/* Gradiente al final de las opiniones */}
          <div className="absolute bottom-0 left-0 right-0 h-56 pointer-events-none bg-[linear-gradient(to_top,var(--fondo-principal)_20%,transparent)]" />
        </div>

        {/* CTA para crear un piso después de las opiniones */}
        <div className="flex flex-col items-center gap-4 -mt-20 z-10 lg:-mt-12">

          {/* Texto */}
          <p className="text-(--texto-secundario) font-normal sm:text-base leading-7 max-w-xl text-center">
            Únete a más de 500 pisos que ya viven mejor con Convive
          </p>

          {/* Botón para crear un piso */}
          <Link to="/registro" className="font-medium text-sm px-5 py-2.5 rounded-full flex items-center gap-2 transition-[opacity,transform] duration-200 hover:opacity-[0.88] hover:-translate-y-px bg-(--marca-principal) text-(--texto-inverso)">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
            Crear mi piso gratis
          </Link>
        </div>

      </div>
    </section>
  )
}
