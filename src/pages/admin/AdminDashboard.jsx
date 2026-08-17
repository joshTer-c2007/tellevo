import React, { useContext, useState, useRef, useEffect } from 'react';
import { DatabaseContext } from '../../context/DatabaseContext';
import { Users, Truck, ShieldCheck, ScanFace, CheckCircle2 } from 'lucide-react';

export default function AdminDashboard() {
  const { reservas, actualizarEstadoReserva } = useContext(DatabaseContext);
  
  // Variables del Torniquete Biométrico (EPN Style)
  const [torniqueteActivo, setTorniqueteActivo] = useState(false);
  const [pasajeroSeleccionado, setPasajeroSeleccionado] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (torniqueteActivo) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => { if(videoRef.current) videoRef.current.srcObject = stream })
        .catch(err => console.log("Error:", err));
    } else {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    }
  }, [torniqueteActivo]);

  const simularIngresoBiometrico = () => {
    if(!pasajeroSeleccionado) return alert("Seleccione un pasajero de la fila.");
    
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      actualizarEstadoReserva(pasajeroSeleccionado, 'Ingresado (A Bordo)');
      setPasajeroSeleccionado('');
      setTorniqueteActivo(false); // Apagamos el torniquete y la cámara
      alert("¡Rostro validado! Puertas del torniquete abiertas.");
    }, 2500);
  };

  // Filtramos solo los que pagaron pero no han entrado
  const pasajerosEnFila = reservas.filter(r => r.estado === 'Confirmado');

  return (
    <div className="space-y-6">
      <style>{`
        .scan-line { position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: rgba(217, 4, 41, 0.9); box-shadow: 0 0 15px rgba(217, 4, 41, 0.9); animation: sweep 1.5s infinite linear; }
        @keyframes sweep { 0% { top: 0%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
      `}</style>

      {/* MÓDULO DE TORNIQUETE BIOMÉTRICO ESTILO EPN */}
      <div className="bg-[#0b2545] p-6 rounded-2xl shadow-xl border border-slate-700 text-white">
        <div className="flex items-center justify-between border-b border-slate-600 pb-4 mb-4">
          <div>
            <h2 className="text-xl font-black flex items-center gap-2"><ScanFace className="w-6 h-6 text-[#d90429]" /> Torniquete de Ingreso Biométrico</h2>
            <p className="text-slate-400 text-xs mt-1">Valide el rostro de los pasajeros que pagaron para permitir su abordaje.</p>
          </div>
          <button 
            onClick={() => setTorniqueteActivo(!torniqueteActivo)}
            className={`px-4 py-2 rounded-lg font-bold text-sm ${torniqueteActivo ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-500 hover:bg-emerald-600'}`}
          >
            {torniqueteActivo ? 'Apagar Torniquete' : 'Encender Torniquete EPN'}
          </button>
        </div>

        {torniqueteActivo && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900 p-4 rounded-xl border border-slate-700">
            {/* Cámara */}
            <div className="relative w-full h-64 bg-black rounded-lg overflow-hidden border-2 border-slate-600">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover transform scale-x-[-1]"></video>
              {isScanning && <div className="scan-line"></div>}
              <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div> CÁMARA TORNIQUETE 01
              </div>
            </div>

            {/* Controles de Ingreso */}
            <div className="flex flex-col justify-center space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase">Seleccione Pasajero en Puerta</label>
                <select 
                  value={pasajeroSeleccionado} 
                  onChange={(e)=>setPasajeroSeleccionado(parseInt(e.target.value))} 
                  className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-sm mt-1 text-white focus:border-[#d90429] outline-none"
                >
                  <option value="">-- Seleccionar de la fila --</option>
                  {pasajerosEnFila.map(p => (
                    <option key={p.id} value={p.id}>{p.nombre} (C.I: {p.cedula})</option>
                  ))}
                </select>
              </div>

              <button 
                onClick={simularIngresoBiometrico}
                disabled={isScanning || !pasajeroSeleccionado}
                className="w-full bg-[#d90429] hover:bg-red-700 text-white font-black py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isScanning ? 'Verificando Rostro...' : <><ShieldCheck /> Validar Rostro y Abrir Puertas</>}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* LISTA DE PASAJEROS GENERAL (ACTUALIZADA EN TIEMPO REAL) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-sm text-[#0b2545] flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-[#d90429]" /> Base de Datos Central de Pasajeros
        </h3>
        
        {reservas.length === 0 ? (
          <div className="text-center p-8 bg-slate-50 rounded-xl border border-dashed border-slate-300">
            <Truck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-500 font-bold">Sin registros de ventas.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-100 text-[#0b2545] uppercase">
                  <th className="p-3 rounded-l-lg">Pasajero</th>
                  <th className="p-3">Destino</th>
                  <th className="p-3">Total Pagado</th>
                  <th className="p-3 rounded-r-lg">Estado Actual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reservas.map((res) => (
                  <tr key={res.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-800">{res.nombre} <br/><span className="text-slate-400 text-[10px]">{res.cedula}</span></td>
                    <td className="p-3 font-bold">{res.destino} <span className="block text-[10px] text-slate-500">{res.turno}</span></td>
                    <td className="p-3 text-[#d90429] font-black">${res.total}</td>
                    <td className="p-3">
                      <span className={`px-3 py-1 rounded font-bold text-[10px] uppercase ${res.estado.includes('Ingresado') ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {res.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}