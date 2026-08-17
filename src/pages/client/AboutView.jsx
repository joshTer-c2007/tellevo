import React from 'react'
import { Building2, ShieldCheck, Truck, Award } from 'lucide-react'

export default function AboutView() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 space-y-4">
        <div className="flex items-center space-x-3 text-[#0f2d59]">
          <div className="bg-orange-100 p-3 rounded-xl text-[#f97316]">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-[#0f2d59]">Sobre Nosotros — DataSupplyChainLogistics</h1>
            <p className="text-slate-500 text-xs">Operando bajo la marca comercial TeLlevo Ecuador</p>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          Somos una empresa de transporte turístico dedicada al transporte de pasajeros y encomiendas express en dos modalidades: <strong>Servicio Compartido</strong> y <strong>Servicio Privado / Exclusivo</strong>. Nacimos como pioneros en el Oriente ecuatoriano, conectando hogares de forma puerta a puerta sin pasar por terminales tradicionales.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <Truck className="w-6 h-6 text-[#f97316]" />
            <h3 className="font-bold text-xs uppercase text-[#0f2d59]">Puerta a Puerta</h3>
            <p className="text-xs text-slate-600">Te retiramos en la puerta de tu hogar y te dejamos en tu destino exacto.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <ShieldCheck className="w-6 h-6 text-[#f97316]" />
            <h3 className="font-bold text-xs uppercase text-[#0f2d59]">Seguridad Antifraude</h3>
            <p className="text-xs text-slate-600">Registro con número de cédula y verificación biométrica facial obligatoria.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <Award className="w-6 h-6 text-[#f97316]" />
            <h3 className="font-bold text-xs uppercase text-[#0f2d59]">10 Años de Experiencia</h3>
            <p className="text-xs text-slate-600">Consolidados como los pioneros en las rutas hacia el Oriente del país.</p>
          </div>
        </div>
      </div>
    </div>
  )
}