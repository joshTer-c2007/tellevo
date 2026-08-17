import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Login from '../pages/Login'
import ClientDashboard from '../pages/client/ClientDashboard'
import AboutView from '../pages/client/AboutView'
import RoutesView from '../pages/client/RoutesView'
import RoutesMap from '../pages/client/RoutesMap'
import WorldNews from '../pages/client/WorldNews'
import DriverView from '../pages/driver/DriverView'
import AdminDashboard from '../pages/admin/AdminDashboard'
import PartnerView from '../pages/partner/PartnerView'
import { DatabaseContext } from '../context/DatabaseContext'

export default function AppRoutes() {
  // Aquí leemos la sesión directamente de nuestra base de datos falsa
  const { sesionActual, setSesionActual } = useContext(DatabaseContext)

  // Si no hay sesión iniciada, no dejamos pasar a nadie, mostramos el Login
  if (!sesionActual) {
    return <Login />
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 justify-between">
      <div>
        {/* Le pasamos a la barra superior los datos del usuario para mostrarlos */}
        <Navbar user={sesionActual} onLogout={() => setSesionActual(null)} />
        
        <main className="flex-1">
          <Routes>
            {/* Si es TURISTA (Client), solo ve estas páginas */}
            {sesionActual.role === 'client' && (
              <>
                <Route path="/" element={<ClientDashboard userSession={sesionActual} />} />
                <Route path="/nosotros" element={<AboutView />} />
                <Route path="/rutas" element={<RoutesView />} />
                <Route path="/mapa" element={<RoutesMap />} />
                <Route path="/noticias" element={<WorldNews />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}

            {/* Si es CONDUCTOR, solo ve esta página */}
            {sesionActual.role === 'driver' && (
              <>
                <Route path="/conductor" element={<div className="p-6 max-w-4xl mx-auto"><DriverView /></div>} />
                <Route path="*" element={<Navigate to="/conductor" />} />
              </>
            )}

            {/* Si es ADMIN, solo ve esta página */}
            {sesionActual.role === 'admin' && (
              <>
                <Route path="/admin" element={<div className="p-6 max-w-6xl mx-auto"><AdminDashboard /></div>} />
                <Route path="*" element={<Navigate to="/admin" />} />
              </>
            )}

            {/* Si es SOCIO (B2B), solo ve esta página */}
            {sesionActual.role === 'partner' && (
              <>
                <Route path="/socio" element={<div className="p-6 max-w-4xl mx-auto"><PartnerView /></div>} />
                <Route path="*" element={<Navigate to="/socio" />} />
              </>
            )}
          </Routes>
        </main>
      </div>

      <footer className="bg-slate-200 border-t border-slate-300 pt-10 pb-6 mt-16 text-xs text-slate-600 text-center">
        <p>Copyright © 2026 TeLlevo Quito. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}