import React, { useState } from 'react'
import { Navigation, Clock, Compass, MapPin, Truck, Car } from 'lucide-react'

export default function RoutesMap() {
  const [rutaSeleccionada, setRutaSeleccionada] = useState('oriente1')

  // Rutas reales con diferentes caminos y nombres de vehículos de transporte interprovincial
  const rutasDetalladas = {
    oriente1: {
      nombre: 'Ruta 1: Quito → Baeza → El Coca (Orellana)',
      vehiculo: 'SUV & Vans de 7 a 12 Asientos',
      descripcion: 'Ruta principal a través de la vía Papallacta, cruzando el páramo hacia la región amazónica.',
      paradas: [
        { nombre: 'Salida Puerta (Quito Urbano)', tipo: 'origen' },
        { nombre: 'Terminal / Control Pifo', tipo: 'control' },
        { nombre: 'Paso de Montaña / Papallacta', tipo: 'curva' },
        { nombre: 'Baeza (Punto de Enlace)', tipo: 'transferencia' },
        { nombre: 'Loreto (Vía Alterna)', tipo: 'curva' },
        { nombre: 'Llegada: Puerto Francisco de Orellana (El Coca)', tipo: 'destino' }
      ]
    },
    oriente2: {
      nombre: 'Ruta 2: Quito → Baeza → Tena (Napo)',
      vehiculo: 'Vehículo Privado / Exclusivo & Compartido',
      descripcion: 'Desviación en el ramal de Baeza hacia la vía central de la provincia de Napo.',
      paradas: [
        { nombre: 'Salida Puerta (Quito Urbano)', tipo: 'origen' },
        { nombre: 'Control Pifo', tipo: 'control' },
        { nombre: 'Baeza (Ramal Sur)', tipo: 'transferencia' },
        { nombre: 'Cossanga', tipo: 'curva' },
        { nombre: 'Archidona', tipo: 'curva' },
        { nombre: 'Llegada: Tena (Puerta del Cliente)', tipo: 'destino' }
      ]
    },
    oriente3: {
      nombre: 'Ruta 3: Quito → Baños → Puyo (Pastaza)',
      vehiculo: 'Van Ejecutiva Interprovincial',
      descripcion: 'Recorrido por la vía sur pasando por el callejón interandino hacia la puerta de la Amazonía.',
      paradas: [
        { nombre: 'Salida Puerta (Quito Sur / Quitumbe)', tipo: 'origen' },
        { nombre: 'Machachi / Paso Lateral', tipo: 'control' },
        { nombre: 'Ambato (Conexión)', tipo: 'transferencia' },
        { nombre: 'Baños de Agua Santa', tipo: 'curva' },
        { nombre: 'Mera', tipo: 'curva' },
        { nombre: 'Llegada: Puyo (Centro / Domicilio)', tipo: 'destino' }
      ]
    },
    aeropuerto: {
      nombre: 'Ruta 4: Transfer Aeropuerto ↔ Quito / Valles',
      vehiculo: 'SUV Personalizada (Punto a Punto)',
      descripcion: 'Servicio exclusivo directo desde la terminal aérea internacional hacia domicilios en Quito o Cumbayá.',
      paradas: [
        { nombre: 'Aeropuerto Mariscal Sucre (Tababela)', tipo: 'origen' },
        { nombre: 'Peaje Ruta Viva', tipo: 'control' },
        { nombre: 'Distribuidor Cumbayá / Tumbaco', tipo: 'transferencia' },
        { nombre: 'Llegada: Domicilio del Pasajero (Norte / Centro)', tipo: 'destino' }
      ]
    }
  }

  const actual = rutasDetalladas[rutaSeleccionada]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Encabezado */}
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0f2d59] flex items-center gap-2">
            <Compass className="w-6 h-6 text-[#f97316]" /> MAPA DE RUTAS Y RAMIFICACIONES — TELLEVO
          </h1>
          <p className="text-slate-500 text-xs mt-1">Caminos y trayectos específicos por tipo de vehículo y destino interprovincial.</p>
        </div>
        <span className="bg-blue-50 text-[#0f2d59] border border-blue-200 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1">
          <Navigation className="w-3.5 h-3.5 text-[#f97316]" /> Red Vial Activa
        </span>
      </div>

      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl border border-slate-200 space-y-8">
        
        {/* Selector de Rutas con Ramificaciones Distintas */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider">Seleccione la Ruta / Camino Específico:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              onClick={() => setRutaSeleccionada('oriente1')}
              className={`p-4 rounded-xl border text-left transition-all ${
                rutaSeleccionada === 'oriente1' ? 'bg-[#0f2d59] text-white border-[#0f2d59] shadow-lg' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <p className="font-black text-xs">Ruta 1: El Coca</p>
              <p className="text-[10px] opacity-80 mt-0.5">Vía Papallacta / Baeza</p>
            </button>

            <button
              onClick={() => setRutaSeleccionada('oriente2')}
              className={`p-4 rounded-xl border text-left transition-all ${
                rutaSeleccionada === 'oriente2' ? 'bg-[#0f2d59] text-white border-[#0f2d59] shadow-lg' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <p className="font-black text-xs">Ruta 2: Tena</p>
              <p className="text-[10px] opacity-80 mt-0.5">Ramal Napo / Archidona</p>
            </button>

            <button
              onClick={() => setRutaSeleccionada('oriente3')}
              className={`p-4 rounded-xl border text-left transition-all ${
                rutaSeleccionada === 'oriente3' ? 'bg-[#0f2d59] text-white border-[#0f2d59] shadow-lg' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <p className="font-black text-xs">Ruta 3: Puyo</p>
              <p className="text-[10px] opacity-80 mt-0.5">Vía Ambato / Baños</p>
            </button>

            <button
              onClick={() => setRutaSeleccionada('aeropuerto')}
              className={`p-4 rounded-xl border text-left transition-all ${
                rutaSeleccionada === 'aeropuerto' ? 'bg-[#0f2d59] text-white border-[#0f2d59] shadow-lg' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <p className="font-black text-xs">Ruta 4: Aeropuerto</p>
              <p className="text-[10px] opacity-80 mt-0.5">Transfer Tababela</p>
            </button>
          </div>
        </div>

        {/* INFORMACIÓN DE LA RUTA SELECCIONADA */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
          <span className="bg-[#f97316] text-white text-[10px] font-bold px-2.5 py-0.5 rounded uppercase">
            {actual.vehiculo}
          </span>
          <h2 className="text-lg font-black text-[#0f2d59]">{actual.nombre}</h2>
          <p className="text-xs text-slate-600">{actual.descripcion}</p>
        </div>

        {/* MAPA ESQUEMÁTICO RAMIFICADO (NO ES UNA LÍNEA RECTA SIMPLE) */}
        <div className="py-8 bg-slate-900 rounded-2xl p-6 text-white space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px]"></div>

          <p className="text-xs font-bold text-orange-400 uppercase tracking-widest relative z-10">
            Diagrama de Trayecto y Desviaciones del Camino:
          </p>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {actual.paradas.map((parada, index) => (
              <div key={index} className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl flex flex-col justify-between space-y-3 relative shadow-md">
                <div className="flex justify-between items-center">
                  <span className="w-6 h-6 rounded-full bg-[#f97316] text-white text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
                    {parada.tipo}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-100">{parada.nombre}</p>
                {index < actual.paradas.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-orange-400 font-bold z-20">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* LEYENDA Y HORARIOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 text-xs text-slate-600">
          <div className="space-y-2">
            <p className="font-bold text-slate-800 uppercase">Tipos de Unidades TeLlevo:</p>
            <p>🚗 <strong>SUV / Jeep:</strong> Unidades de 3 asientos para viajes privados o compartidos rápidos.</p>
            <p>🚐 <strong>Vans de 7 a 12 Asientos:</strong> Unidades amplias para servicio compartido interprovincial con equipaje y encomiendas.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
            <p className="font-bold text-slate-800 flex items-center gap-1">
              <Clock className="w-4 h-4 text-[#f97316]" /> Horarios de Salida Fijos:
            </p>
            <p>Turnos diarios matutinos (05:00 AM), mediodía (12:00 PM) y tarde (04:00 PM).</p>
          </div>
        </div>

      </div>
    </div>
  )
}