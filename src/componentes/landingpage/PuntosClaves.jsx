/* PuntosClaves.jsx: Sección de puntos clave que muestra las funcionalidades principales
con su icono, título y descripción */

// Array de puntos clave con su icono, título y descripción correspondiente
const PUNTOS_CLAVES = [
  {
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5"/>
      </svg>
    ),
    titulo: "Organiza las tareas del piso",
    descripcion: "Asigna, completa y controla todas las tareas del piso con facilidad.",
  },
  {
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>
        <path d="M20 12h-6a2 2 0 0 0 0 4h6"/>
        <circle cx="17" cy="14" r="1" fill="currentColor"/>
      </svg>
    ),
    titulo: "Divide gastos en segundos",
    descripcion: "Registra los gastos del piso y deja que Convive calcule todo.",
  },
  {
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/>
        <path d="M21 3v5h-5"/>
      </svg>
    ),
    titulo: "Turnos de limpieza sin discusiones",
    descripcion: "Crea turnos por zona y deja que la rotación sea automática.",
  },
  {
    icono: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4M12 16h.01"/>
      </svg>
    ),
    titulo: "Y mucho más",
    descripcion: "Notas, lista de la compra, recordatorios y mucho más.",
  },
];

export function PuntosClaves() {
  {/* Sección de puntos clave */}
  return (
    <section className="bg-(--marca-principal) py-12 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Recorro el array de puntos clave para mostrar cada uno con su icono, título y descripción */}
        {PUNTOS_CLAVES.map((punto, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-4">
            <div className="text-(--texto-inverso) opacity-80">
              {punto.icono}
            </div>
            <div>
              <p className="text-(--texto-inverso) font-medium text-sm leading-snug mb-1">
                {punto.titulo}
              </p>
              <p className="text-(--texto-inverso) opacity-80 font-normal text-sm leading-relaxed">
                {punto.descripcion}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
