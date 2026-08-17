import React from 'react'
import { Building2, Layers } from 'lucide-react'

export default function PartnerView() {
  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-slate-200 space-y-6">
      <div className="flex items-center space-x-3">
        <div className="bg-orange-100 text-[#f97316] p-3 rounded-xl">
          <Building2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#0f2d59]">Portal Espejo para Agencias de Turismo (B2B)</h2>
          <p className="text-slate-500 text-sm">Sincronización en tiempo real de asientos disponibles con tarifas personalizadas de agencia.</p>
        </div>
      </div>

      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
        <h3 className="font-bold text-[#0f2d59] text-sm flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#f97316]" /> Sincronización de Inventario TeLlevo
        </h3>
        <p className="text-xs text-slate-600">
          Las agencias turísticas externas pueden visualizar los turnos disponibles (Ej: 12:00 PM con 3 asientos libres) aplicando su propia comisión sobre la tarifa base de TeLlevo.
        </p>
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center text-sm shadow-sm">
          <div>
            <p className="font-bold text-slate-900">Ruta: Quito - El Oriente (Turno 12:00 PM)</p>
            <p className="text-xs text-slate-500">Tarifa Base TeLlevo: $25 | Tarifa Agencia con Comisión: $35</p>
          </div>
          <button className="bg-[#f97316] hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg shadow">
            Vender Cupo
          </button>
        </div>
      </div>
    </div>
  )
}