import React from 'react'
import { NavLink } from 'react-router-dom'
import { LogOut } from 'lucide-react'

export default function Navbar({ user, onLogout }) {
  return (
    <header className="bg-white shadow-md border-b border-slate-200 sticky top-0 z-50">
      <div className="bg-[#0b2545] text-white border-b-4 border-[#d90429]">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* LOGOTIPO */}
          <div className="flex items-center space-x-3">
            <div className="bg-[#d90429] p-1.5 rounded-xl shadow-md border-2 border-white overflow-hidden shrink-0">
              {/* LA IMAGEN LA CAMBIAS AQUÍ LUEGO */}
              <img 
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=120&q=80" 
                alt="TeLlevo Logo" 
                className="w-9 h-9 object-cover rounded-lg" 
              />
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-lg tracking-wider text-white">TeLlevo</span>
                <span className="bg-[#d90429] text-[9px] font-black px-1.5 py-0.5 rounded uppercase">Quito</span>
              </div>
              <span className="text-[10px] text-red-300 font-bold tracking-widest uppercase">Transporte Seguro</span>
            </div>
          </div>

          {/* MENÚ DINÁMICO SEGÚN EL ROL */}
          <nav className="hidden lg:flex items-center space-x-5 text-xs font-semibold">
            {user.role === 'client' && (
              <>
                <NavLink to="/" className={({isActive}) => isActive ? 'text-[#d90429] bg-white/10 px-2.5 py-1 rounded-lg' : 'text-slate-200 hover:text-red-300'}>Inicio</NavLink>
                <NavLink to="/nosotros" className={({isActive}) => isActive ? 'text-[#d90429] bg-white/10 px-2.5 py-1 rounded-lg' : 'text-slate-200 hover:text-red-300'}>Nosotros</NavLink>
                <NavLink to="/rutas" className={({isActive}) => isActive ? 'text-[#d90429] bg-white/10 px-2.5 py-1 rounded-lg' : 'text-slate-200 hover:text-red-300'}>Rutas</NavLink>
                <NavLink to="/mapa" className={({isActive}) => isActive ? 'text-[#d90429] bg-white/10 px-2.5 py-1 rounded-lg' : 'text-slate-200 hover:text-red-300'}>Mapa</NavLink>
                <NavLink to="/noticias" className={({isActive}) => isActive ? 'text-[#d90429] bg-white/10 px-2.5 py-1 rounded-lg' : 'text-slate-200 hover:text-red-300'}>Noticias</NavLink>
              </>
            )}
            
            {user.role === 'driver' && <span className="text-[#d90429] font-bold">Panel de Conductor Activo</span>}
            {user.role === 'admin' && <span className="text-[#d90429] font-bold">Administración Central</span>}
            {user.role === 'partner' && <span className="text-[#d90429] font-bold">Portal Socios B2B</span>}
          </nav>

          {/* PERFIL Y CERRAR SESIÓN */}
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] text-slate-400">Usuario Verificado</p>
              <p className="text-xs font-bold text-white">{user.nombre}</p>
            </div>
            <button onClick={onLogout} className="bg-red-600/20 hover:bg-red-600 border border-red-500/50 text-white p-2 rounded-lg transition-colors flex items-center gap-1 text-xs font-bold">
              <LogOut className="w-4 h-4" /> <span className="hidden sm:block">Salir</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  )
}