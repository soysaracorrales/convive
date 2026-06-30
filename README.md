# Convive

Convive es una aplicación web para facilitar la organización y la convivencia en pisos compartidos. Permite gestionar tareas, gastos, compras, turnos de limpieza y notas desde un mismo lugar.

🔗 **Accede a la aplicación aquí:** [convive-app.netlify.app](https://convive-app.netlify.app/)

Este proyecto forma parte del **Proyecto Final de Desarrollo de Aplicaciones Web (DAW)**.

---

## Funcionalidades

- **Landing page** — página de presentación con secciones de funcionalidades, opiniones y FAQ
- **Panel de inicio** — resumen de actividad reciente, festivos y tiempo
- **Tareas** — crea, asigna y sigue el estado de las tareas del piso
- **Gastos** — registra gastos compartidos y visualiza resúmenes por compañero
- **Lista de la compra** — apunta productos y coordina las compras del piso
- **Turnos de limpieza** — organiza y rota los turnos semanales
- **Notas** — deja avisos y recordatorios visibles para todos
- **Perfil del piso** — gestiona compañeros, reglas y administradores
- **Panel de administración** — gestión global de usuarios y pisos

---

## Tecnologías utilizadas

- React 19
- React Router DOM 7
- Tailwind CSS 4
- Supabase
- Vite 8
- Swiper
- GitHub
- Visual Studio Code
- Netlify

**Dependencias:**
- `react` ^19.2.4
- `react-dom` ^19.2.4
- `react-router-dom` ^7.13.2
- `tailwindcss` ^4.2.2
- `@tailwindcss/vite` ^4.2.2
- `@supabase/supabase-js` ^2.103.3
- `swiper` ^12.1.4

**Dependencias de desarrollo:**
- `vite` ^8.0.1
- `@vitejs/plugin-react` ^6.0.1
- `eslint` ^9.39.4
- `eslint-plugin-react-hooks` ^7.0.1
- `eslint-plugin-react-refresh` ^0.5.2

---

## Estructura del proyecto

```
src/
├── componentes/        # Componentes reutilizables por sección
│   ├── autenticacion/
│   ├── landingpage/
│   ├── panel/
│   └── admin/
├── contexto/           # Contexto global de usuario
├── hooks/              # Lógica de la aplicación web
│   ├── autenticacion/
│   ├── panel/
│   ├── piso/
│   └── administracion/
├── paginas/            # Páginas principales
│   ├── autenticacion/
│   ├── panel/
│   ├── landingpage/
│   ├── admin/
│   └── legal/
├── libreria/           # Configuración de Supabase
├── recursos/           # Imágenes y recursos estáticos
├── utilidades/         # Funciones auxiliares
├── App.jsx             # Componente raíz y rutas
└── main.jsx            # Punto de entrada de la aplicación
```

---

Hecho con mucho cariño por Sara C. © 2026
