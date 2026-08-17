import React from 'react'
import { MapPin, Clock, Calendar, CheckCircle } from 'lucide-react'

export default function RoutesView() {
  const rutasEstablecidas = [
    { origen: 'Quito (Domicilio / Norte - Sur)', destino: 'El Coca (Orellana)', turnos: ['05:00 AM', '12:00 PM', '04:00 PM'], tipo: 'Compartido / Privado' },
    { origen: 'Quito (Puerta a Puerta)', destino: 'Tena (Napo)', turnos: ['06:00 AM', '01:00 PM', '05:00 PM'], tipo: 'Compartido / Privado' },
    { origen: 'Quito (Puerta a Puerta)', destino: 'Puyo (Pastaza)', turnos: ['05:30 AM', '12:30 PM', '04:30 PM'], tipo: 'Compartido / Privado' },
    { origen: 'Aeropuerto Tababela', destino: 'Quito / Valles (Punto a Punto)', turnos: ['Horarios Personalizados 24/7'], tipo: 'Transfer Aeropuerto' }
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 space-y-2">
        <h1 className="text-2xl font-black text-[#0f2d59]">Rutas y Horarios Establecidos</h1>
        <p className="text-slate-500 text-xs">Conoce nuestros turnos fijos diarios para pasajeros y encomiendas express puerta a puerta.</p>
      </div>

      <div className="space-y-4">
        {rutasEstablecidas.map((ruta, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-[#f97316] transition-colors">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="bg-orange-100 text-[#f97316] text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  {ruta.tipo}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm font-bold text-slate-800">
                <MapPin className="w-4 h-4 text-[#f97316]" />
                <span>{ruta.origen}</span>
                <span className="text-slate-400">→</span>
                <span className="text-[#0f2d59]">{ruta.destino}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1 w-full md:w-auto">
              <p className="font-bold text-slate-700 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#0f2d59]" /> Turnos Disponibles:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ruta.turnos.map((t, i) => (
                  <span key={i} className="bg-white border border-slate-300 px-2 py-1 rounded font-semibold text-slate-800 shadow-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}