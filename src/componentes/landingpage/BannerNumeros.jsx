/* BannerNumeros.jsx: Sección que muestra una frase sobre Convive y estadísticas como pisos activos,
0 dramas y 100% organizado */

export function BannerNumeros() {
  {/* Sección de estadísticas */}
  return (
    <section className="w-full bg-(--marca-principal) py-12 sm:py-20 px-6 text-center">

      {/* Frase sobre Convive */}
      {/* En pantallas grandes se muestran seguidas y en móvil cada frase va en una línea */}
      <h2 className="font-gelica font-light text-[40px] leading-tight tracking-tight text-(--texto-inverso) max-w-2xl mx-auto mb-10">
        <span className="block sm:inline">Sin tareas pendientes. </span>
        <span className="block sm:inline">Sin gastos olvidados. </span>
        <span className="block sm:inline">Sin compras sin hacer. </span>
        <span className="block sm:inline">Sin turnos olvidados. </span>
        <span className="block sm:inline">Sin notas perdidas.</span>
      </h2>

      {/* Estadísticas de convivencia */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-24">
        <div>
          <p className="text-(--texto-inverso) text-5xl font-medium">+500</p>
          <p className="text-(--texto-inverso) opacity-80 font-normal text-sm leading-relaxed">pisos activos</p>
        </div>
        <div>
          <p className="text-(--texto-inverso) text-5xl font-medium">0</p>
          <p className="text-(--texto-inverso) opacity-80 font-normal text-sm leading-relaxed">dramas</p>
        </div>
        <div>
          <p className="text-(--texto-inverso) text-5xl font-medium">100%</p>
          <p className="text-(--texto-inverso) opacity-80 font-normal text-sm leading-relaxed">organizado</p>
        </div>
      </div>
    </section>
  )
}
