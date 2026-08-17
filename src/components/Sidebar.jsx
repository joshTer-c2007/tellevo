import React from 'react'
import { NavLink } from 'react-router-dom'
import { Truck, Users, ShieldCheck, Building2, LayoutDashboard, MapPin, Bell, Circle } from 'lucide-react'

export default function Sidebar() {
  const menuItems = [
    { path: '/', label: 'Portal Cliente', icon: Users, badge: 'Puerta a Puerta' },
    { path: '/conductor', label: 'App Conductor', icon: Truck, badge: 'Verificación ID' },
    { path: '/admin', label: 'Panel Admin', icon: LayoutDashboard, badge: 'Control Flota' },
    { path: '/socio', label: 'Socio B2B', icon: Building2, badge: 'Agencias Mirror' },
  ]

  return (
    <aside className="w-full md:w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0">
      <div>
        {/* Logo & Branding */}
        <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
          <div className="bg-emerald-500 text-slate-950 p-2.5 rounded-xl font-black shadow-lg shadow-emerald-500/20">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-base tracking-wider text-white">DataSupply</h1>
            <p className="text-xs font-semibold text-emerald-400">Marca: TeLlevo Ecuador</p>
          </div>
        </div>

        {/* Indicador de Estado en Vivo */}
        <div className="px-6 py-3 bg-slate-900/50 border-b border-slate-800/80 flex items-center justify-between text-xs">
          <span className="text-slate-400 flex items-center gap-1.5">
            <Circle className="w-2 h-2 text-emerald-400 fill-emerald-400 animate-pulse" /> Servidor Quito
          </span>
          <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-bold border border-emerald-500/20">
            Operativo
          </span>
        </div>

        {/* Navegación por Rutas Reales */}
        <nav className="p-4 space-y-1.5">
          <p className="text-[10px] font-extrabold uppercase text-slate-500 px-3 mb-2 tracking-widest">
            Módulos del Sistema
          </p>
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all group ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`
              }
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </div>
              <span className="text-[10px] bg-slate-800 text-slate-300 group-hover:bg-slate-700 px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-4 m-4 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
        <p className="font-bold text-slate-200">Rutas Interprovinciales</p>
        <p className="text-[11px]">Quito ↔ El Oriente (7 Empresas)</p>
      </div>
    </aside>
  )
}