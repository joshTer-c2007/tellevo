import React from 'react'
import { Globe, Newspaper } from 'lucide-react'

export default function WorldNews() {
  const noticias = [
    {
      id: 1,
      categoria: 'Tecnología y Transporte',
      titulo: 'La inteligencia artificial revoluciona la logística y el rastreo vehicular puerta a puerta a nivel global.',
      fecha: '16 de Agosto, 2026',
      fuente: 'Global Tech News',
      resumen: 'Empresas de transporte interprovincial implementan sistemas biométricos avanzados y geolocalización en tiempo real para optimizar la seguridad vial.',
      imagen: 'https://www.seguritecnia.es/wp-content/uploads/2022/03/inteligencia-artificial-900x600.jpg'
    },
    {
      id: 2,
      categoria: 'Movilidad Regional',
      titulo: 'Ecuador consolida nuevas alternativas tecnológicas en el sector de transporte turístico interprovincial.',
      fecha: '15 de Agosto, 2026',
      fuente: 'Portal Vial Ecuador',
      resumen: 'Plataformas web de agendamiento de turnos fijos se posicionan como la solución preferida por usuarios corporativos y turísticos en el Oriente.',
      imagen: 'https://pasajeros.quito.gob.ec/wp-content/uploads/2026/07/Noticia_9Jul-1024x522.webp'
    },
    {
      id: 3,
      categoria: 'Seguridad Internacional',
      titulo: 'Estándares internacionales de verificación de identidad para pasajeros en rutas de alta montaña.',
      fecha: '14 de Agosto, 2026',
      fuente: 'Mobility Security Mag',
      resumen: 'El uso de validación de cédula y reconocimiento facial reduce en un 95% los riesgos operativos en trayectos interprovinciales.',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpkKXDvHyW5f5MXrYd2t3FOH4If7e0bJFLkBbdodZn8TfBx_wT55sJPrU&s=10'
    }
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-[#0f2d59] flex items-center gap-2">
            <Globe className="w-6 h-6 text-[#f97316]" /> Actualidad y Noticias del Mundo
          </h1>
          <p className="text-slate-500 text-xs mt-1">Tendencias globales en tecnología, transporte de pasajeros y seguridad.</p>
        </div>
        <span className="bg-orange-100 text-[#f97316] text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm">
          <Newspaper className="w-4 h-4" /> Al Día 2026
        </span>
      </div>

      <div className="space-y-6">
        {noticias.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden flex flex-col md:flex-row hover:border-[#0f2d59] transition-all group">
            
            {/* Imagen proporcional fija a la izquierda */}
            <div className="md:w-80 h-56 shrink-0 bg-slate-100 overflow-hidden relative">
              <img 
                src={item.imagen} 
                alt={item.titulo} 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" 
              />
            </div>

            {/* Contenido a la derecha */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex flex-wrap justify-between items-center text-xs gap-2">
                  <span className="bg-blue-50 text-[#0f2d59] font-bold px-2.5 py-1 rounded-lg">{item.categoria}</span>
                  <span className="text-slate-400 font-medium">{item.fecha} — <strong className="text-slate-600">{item.fuente}</strong></span>
                </div>
                <h2 className="text-base font-black text-[#0f2d59] leading-snug">{item.titulo}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{item.resumen}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-end">
                <span className="text-xs font-bold text-[#f97316] hover:underline cursor-pointer">Leer artículo completo →</span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}