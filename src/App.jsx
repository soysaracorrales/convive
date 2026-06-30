/* App.jsx: Archivo principal de la aplicación web, donde se definen las rutas y se importan los componentes y páginas principales */
import { Routes, Route, Outlet } from 'react-router-dom'
import { UsuarioProvider } from './contexto/ContextoUsuario.jsx'
import { LandingPage } from './paginas/landingpage/LandingPage.jsx'
import { PoliticaCookies } from './paginas/legal/PoliticaCookies.jsx'
import { AvisoLegal } from './paginas/legal/AvisoLegal.jsx'
import { PoliticaPrivacidad } from './paginas/legal/PoliticaPrivacidad.jsx'
import { TerminosCondiciones } from './paginas/legal/TerminosCondiciones.jsx'
import { Acceso } from './paginas/autenticacion/Acceso.jsx'
import { Registro } from './paginas/autenticacion/Registro.jsx'
import { ConfigPiso } from './paginas/autenticacion/ConfigPiso.jsx'
import { Inicio } from './paginas/panel/Inicio.jsx'
import { Tareas } from './paginas/panel/Tareas.jsx'
import { Gastos } from './paginas/panel/Gastos.jsx'
import { ListaCompra } from './paginas/panel/ListaCompra.jsx'
import { Notas } from './paginas/panel/Notas.jsx'
import { TurnosLimpieza } from './paginas/panel/TurnosLimpieza.jsx'
import { Perfil } from './paginas/panel/Perfil.jsx'
import { AccesoAdmin } from './paginas/admin/AccesoAdmin.jsx'
import { PanelAdmin } from './paginas/admin/PanelAdmin.jsx'
import { PaginaError } from './paginas/error/PaginaError.jsx'
import { ModalCookies } from './componentes/cookies/ModalCookies.jsx'

// Componente principal de la aplicación web
function App() {
  return (
    <>
    <ModalCookies />
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/admin/acceso" element={<AccesoAdmin />} />
      <Route path="/admin/panel" element={<PanelAdmin />} />

      <Route path="/acceso" element={<Acceso />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/configurar-piso" element={<ConfigPiso />} />

      <Route path="/politica-de-cookies" element={<PoliticaCookies />} />
      <Route path="/aviso-legal" element={<AvisoLegal />} />
      <Route path="/politica-de-privacidad" element={<PoliticaPrivacidad />} />
      <Route path="/terminos-y-condiciones" element={<TerminosCondiciones />} />

      {/* Esto es un grupo de rutas protegidas, que solo se pueden acceder si el usuario está autenticado,
      usa el contexto de usuario (UsuarioProvider) */}
      <Route element={<UsuarioProvider><Outlet /></UsuarioProvider>}>
        <Route path="/panel" element={<Inicio />} />
        <Route path="/panel/tareas" element={<Tareas />} />
        <Route path="/panel/gastos" element={<Gastos />} />
        <Route path="/panel/lista-de-la-compra" element={<ListaCompra />} />
        <Route path="/panel/notas" element={<Notas />} />
        <Route path="/panel/turnos-de-limpieza" element={<TurnosLimpieza />} />
        <Route path="/panel/perfil" element={<Perfil />} />
      </Route>

      <Route path="*" element={<PaginaError />} />
    </Routes>
    </>
  )
}

export default App;
