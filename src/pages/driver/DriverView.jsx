import React, { useState } from 'react'
import { UserCheck, CheckCircle, MapPin } from 'lucide-react'

export default function DriverView() {
  const [verified, setVerified] = useState(false)

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="bg-[#0f2d59] text-white p-4 flex justify-between items-center">
        <div>
          <span className="text-[10px] bg-[#f97316] text-white font-bold px-2 py-0.5 rounded">Conductor TeLlevo</span>
          <h2 className="font-bold text-base mt-1">Ruta Interprovincial #402</h2>
        </div>
        <div className="text-right text-xs text-slate-200">
          <p>Unidad: SUV-07</p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase">Próxima Parada (Puerta)</span>
            <span className="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded font-medium">Recogida Domicilio</span>
          </div>
          <p className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#f97316]" /> Av. 6 de Diciembre y Orellana (Quito)
          </p>
          <div className="text-xs text-slate-600 pt-2 border-t border-slate-200 space-y-1">
            <p><strong>Pasajero:</strong> Juan Carlos Pérez</p>
            <p><strong>Cédula:</strong> 1724567890</p>
            <p><strong>Modalidad:</strong> Servicio Compartido (1 Asiento)</p>
          </div>
        </div>

        <div className="border border-orange-200 bg-orange-50/50 p-4 rounded-xl space-y-4">
          <div className="flex items-center space-x-2 text-[#0f2d59] font-bold text-sm">
            <UserCheck className="w-5 h-5 text-[#f97316]" />
            <span>Verificación Obligatoria de Cédula</span>
          </div>
          <p className="text-xs text-slate-600">
            Compare físicamente la cédula o pasaporte del pasajero con la fotografía registrada antes del embarque.
          </p>

          <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200">
            <span className="text-xs font-semibold text-slate-700">Estado de Identidad</span>
            {verified ? (
              <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Verificado
              </span>
            ) : (
              <button
                onClick={() => setVerified(true)}
                className="bg-[#f97316] hover:bg-orange-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors shadow"
              >
                Aprobar Cédula
              </button>
            )}
          </div>
        </div>

        <button
          disabled={!verified}
          className={`w-full py-3 rounded-xl font-bold text-sm transition-colors shadow ${
            verified ? 'bg-[#0f2d59] text-white hover:bg-blue-900' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {verified ? 'Iniciar Ruta / Siguiente Parada' : 'Complete la verificación de cédula'}
        </button>
      </div>
    </div>
  )
}