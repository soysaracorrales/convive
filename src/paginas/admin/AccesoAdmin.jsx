/* AccesoAdmin.jsx: Página de acceso al panel de administración, donde la administradora puede iniciar sesión para gestionar la aplicación web */
import { useEffect } from 'react'
import { FormAccesoAdmin } from '../../componentes/admin/acceso/FormAccesoAdmin.jsx'

export function AccesoAdmin() {
  {/* Cambio el título de la página cuando se carga */} 
  useEffect(() => {
    document.title = 'Acceso al Panel de Administración - Convive';
  }, []);
  
  return (
    <div className="min-h-screen bg-(--fondo-secundario) flex items-center justify-center p-4">
      {/* Formulario de acceso al panel de administración */}
      <FormAccesoAdmin />
    </div>
  )
}
