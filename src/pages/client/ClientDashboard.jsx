import React, { useState, useEffect, useRef, useContext } from 'react'
import { MapPin, ShieldCheck, Bus, CheckCircle2, Ticket, QrCode, ScanFace, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react'
import { DatabaseContext } from '../../context/DatabaseContext'

export default function ClientDashboard({ userSession }) {
  const { agregarReserva } = useContext(DatabaseContext)
  const [step, setStep] = useState('booking')
  
  // Variables del formulario de viaje
  const [formData, setFormData] = useState({
    origin: 'Quito (Av. 6 de Diciembre y Orellana)',
    destination: 'Coca',
    timeSlot: '05:00 AM (Turno Matutino Fijo)',
    passengers: 1,
    unitType: 'normal'
  })

  // Precios base por modalidad
  const prices = { normal: 12, exclusivo: 80, encomienda: 8 }
  const totalCost = formData.passengers * prices[formData.unitType]

  // Carrusel gigante de imágenes superior
  const [currentSlide, setCurrentSlide] = useState(0)
  const sliderImages = [
    { url: 'https://www.eluniverso.com/resizer/v2/GHTFU53BFRDVDGSUA4JIEU4D6I.JPG?auth=0f24d8141bece8f2af8601224dd5aebf0ec537baf06ec5cf9cd8134a321b512e&width=1005&height=670&quality=75&smart=true', title: 'Flota de Buses Interprovinciales TeLlevo', subtitle: 'Conectando Quito con el Oriente ecuatoriano de forma directa.' },
    { url: 'https://d35y5t5rad2lom.cloudfront.net/images/upload/76292/card/6609df0b8f20d8.55972365.jpg', title: 'Seguridad y Confort en Ruta', subtitle: 'Unidades monitoreadas por GPS satelital 24/7.' },
    { url: 'https://multipasajes.travel/wp-content/uploads/2021/06/velotax1.jpg', title: 'Transporte Privado y SUVs Exclusivos', subtitle: 'Servicio puerta a puerta personalizado para tu comodidad.' },
    { url: 'https://www.radiopichincha.com/wp-content/uploads/2021/05/buses-interprovinciales-1.png', title: 'Encomiendas Express Garantizadas', subtitle: 'Tus paquetes entregados en el mismo tiempo del viaje.' }
  ]

  // Cambiar slide automáticamente cada 4 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [sliderImages.length])

  // Variables para la cámara web de biometría
  const videoRef = useRef(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanComplete, setScanComplete] = useState(false)

  // Control de cámara web
  useEffect(() => {
    if (step === 'biometric' && !scanComplete) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then((stream) => { if (videoRef.current) videoRef.current.srcObject = stream })
        .catch((err) => console.log("Error cámara:", err))
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop())
      }
    }
  }, [step, scanComplete])

  const handleScan = () => {
    setIsScanning(true)
    setTimeout(() => {
      setIsScanning(false)
      setScanComplete(true)
    }, 3000)
  }

  const handlePayment = () => {
    agregarReserva({
      nombre: userSession.nombre,
      cedula: userSession.cedula,
      origen: formData.origin,
      destino: formData.destination,
      turno: formData.timeSlot,
      unidad: formData.unitType,
      pasajeros: formData.passengers,
      total: totalCost,
      estado: 'Confirmado'
    })
    setStep('confirmation')
  }

  return (
    <div className="relative min-h-screen">
      <style>{`
        .scanner-line { position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: rgba(16, 185, 129, 0.8); box-shadow: 0 0 10px rgba(16, 185, 129, 0.8); animation: scan 2s infinite linear; }
        @keyframes scan { 0% { top: 0%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
      `}</style>

      {/* FONDO INSTITUCIONAL GRIS (SILUETAS DE QUITO) */}
      <div className="fixed inset-0 pointer-events-none opacity-10" 
           style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/city-blueprint.png")', zIndex: -1 }}>
      </div>

      <div className="space-y-8">
        
        {/* CARRUSEL GIGANTE DESLIZABLE SUPERIOR */}
        <div className="relative h-80 md:h-96 w-full bg-slate-900 overflow-hidden shadow-xl">
          {sliderImages.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
              style={{ transition: 'opacity 1s ease-in-out, transform 6s ease-out' }}
            >
              <img src={slide.url} alt="Banner TeLlevo" className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2545] via-[#0b2545]/40 to-transparent flex items-center justify-center text-center p-6">
                <div className="max-w-3xl space-y-3">
                  <span className="bg-[#d90429] text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow tracking-widest">
                    Transporte Turístico Oficial — Ecuador
                  </span>
                  <h1 className="text-2xl md:text-4xl font-black text-white tracking-wide drop-shadow-md">{slide.title}</h1>
                  <p className="text-slate-200 text-xs md:text-sm font-medium drop-shadow">{slide.subtitle}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Botones de navegación manual del carrusel */}
          <button 
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1))} 
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2.5 rounded-full transition-colors backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setCurrentSlide((prev) => (prev + 1) % sliderImages.length)} 
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-2.5 rounded-full transition-colors backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicadores de puntos (Dots) */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {sliderImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all ${idx === currentSlide ? 'w-8 bg-[#d90429]' : 'w-2 bg-white/50'}`}
              ></button>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 pb-12">
          {step === 'booking' && (
            <div className="space-y-12">
              
              {/* FORMULARIO DE PLANIFICACIÓN DE VIAJE */}
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
                <h2 className="text-2xl font-black text-[#0b2545] mb-6 flex items-center gap-2 border-b pb-4">
                  <Bus className="w-8 h-8 text-[#d90429]" /> Planifica tu Viaje — Puerta a Puerta
                </h2>
                
                <form onSubmit={(e) => { e.preventDefault(); setStep('biometric'); }} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Columna Izquierda: Origen, Destino, Horarios */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-bold text-slate-700 uppercase">Punto de Origen (Puerta)</label>
                        <input 
                          type="text" 
                          value={formData.origin} 
                          onChange={(e)=>setFormData({...formData, origin: e.target.value})} 
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm mt-1 focus:border-[#d90429] outline-none font-semibold text-slate-800" 
                          required 
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-[#0b2545] uppercase">Destino (Rutas Oriente)</label>
                        <select 
                          value={formData.destination} 
                          onChange={(e)=>setFormData({...formData, destination: e.target.value})} 
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm mt-1 focus:border-[#d90429] outline-none font-semibold text-slate-800"
                        >
                          <option value="Coca">El Coca (Puerto Francisco de Orellana)</option>
                          <option value="Tena">Tena (Napo)</option>
                          <option value="Puyo">Puyo (Pastaza)</option>
                          <option value="Baeza">Baeza</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-[#0b2545] uppercase">Horario de Salida Fijo</label>
                        <select 
                          value={formData.timeSlot} 
                          onChange={(e)=>setFormData({...formData, timeSlot: e.target.value})} 
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm mt-1 focus:border-[#d90429] outline-none font-semibold text-slate-800"
                        >
                          <option value="05:00 AM (Turno Matutino Fijo)">05:00 AM - Turno Matutino Fijo</option>
                          <option value="12:00 PM (Turno Mediodía)">12:00 PM - Turno Mediodía</option>
                          <option value="17:00 PM (Turno Tarde/Noche)">17:00 PM - Turno Tarde/Noche</option>
                        </select>
                      </div>
                    </div>

                    {/* Columna Derecha: Exclusividad, Pasajeros y Contador */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-bold text-[#0b2545] uppercase">Modalidad / Exclusividad de Unidad</label>
                        <select 
                          value={formData.unitType} 
                          onChange={(e)=>setFormData({...formData, unitType: e.target.value})} 
                          className="w-full bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-sm mt-1 focus:border-[#d90429] outline-none font-bold text-[#0b2545]"
                        >
                          <option value="normal">Asiento Normal / Compartido ($12 p/p)</option>
                          <option value="exclusivo">SUV Exclusivo Privado ($80 Total)</option>
                          <option value="encomienda">Encomienda Express ($8)</option>
                        </select>
                      </div>

                      {formData.unitType !== 'exclusivo' && formData.unitType !== 'encomienda' && (
                        <div>
                          <label className="text-xs font-bold text-[#0b2545] uppercase">Cantidad de Pasajeros</label>
                          <input 
                            type="number" 
                            min="1" 
                            max="10" 
                            value={formData.passengers} 
                            onChange={(e)=>setFormData({...formData, passengers: parseInt(e.target.value) || 1})} 
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm mt-1 focus:border-[#d90429] outline-none font-bold text-slate-800" 
                          />
                        </div>
                      )}

                      {/* CONTADOR DE CUENTA TOTAL */}
                      <div className="bg-[#0b2545] p-5 rounded-xl text-white shadow-lg border-b-4 border-[#d90429] mt-6">
                        <p className="text-xs text-blue-200 uppercase font-black tracking-widest mb-1">Total a Pagar</p>
                        <p className="text-4xl font-black">${totalCost.toFixed(2)} USD</p>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full mt-6 bg-[#d90429] hover:bg-red-700 text-white font-black py-4 rounded-xl shadow-lg transition-colors text-sm uppercase tracking-wider"
                  >
                    Confirmar Viaje y Verificar Identidad →
                  </button>
                </form>
              </div>

            </div>
          )}

         {/* PASO 2: BIOMETRÍA CON BOTÓN DE SEGURIDAD */}
        {step === 'biometric' && (
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 max-w-xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-red-100 text-[#d90429] rounded-full flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0b2545]">Verificación Biométrica</h3>
            </div>

            <div className="border-2 border-dashed border-slate-300 p-2 rounded-2xl bg-slate-50 relative overflow-hidden">
              <div className="relative w-full h-56 bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
                {!scanComplete ? (
                   <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover transform scale-x-[-1]"></video>
                ) : (
                  <div className="absolute inset-0 bg-emerald-600 flex flex-col items-center justify-center text-white">
                    <CheckCircle2 className="w-16 h-16 text-white mb-2" />
                    <span className="font-black tracking-widest uppercase text-sm">Rostro Verificado</span>
                  </div>
                )}
                
                {isScanning && <div className="scanner-line"></div>}
              </div>
              
              {!scanComplete ? (
                <div className="flex flex-col gap-2 mt-2">
                  <button onClick={() => {
                      // Intentar encender la cámara manualmente al hacer click
                      navigator.mediaDevices.getUserMedia({ video: true })
                        .then(stream => { if(videoRef.current) videoRef.current.srcObject = stream })
                        .catch(err => alert("Por favor, permite el acceso a la cámara en la barra de direcciones del navegador."));
                  }} className="w-full bg-slate-800 text-white font-bold py-2 rounded-xl text-xs">
                    Activar Cámara
                  </button>
                  <button onClick={handleScan} disabled={isScanning} className="w-full bg-[#0b2545] hover:bg-blue-950 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2">
                    {isScanning ? <span className="animate-pulse">Analizando...</span> : <><ScanFace className="w-4 h-4" /> Iniciar Escaneo Facial</>}
                  </button>
                </div>
              ) : (
                <button onClick={() => setStep('checkout')} className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 rounded-xl text-xs shadow-lg">
                  Proceder al Pago
                </button>
              )}
            </div>
            <button onClick={() => setStep('booking')} className="w-full bg-slate-200 text-slate-700 font-bold py-2 rounded-xl text-xs">Regresar</button>
          </div>
        )}

          {/* PASO 3: PAGO */}
          {step === 'checkout' && (
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 max-w-xl mx-auto">
              <h3 className="text-xl font-black text-[#0b2545] mb-4">Confirmación de Pago</h3>
              <div className="bg-slate-50 p-4 rounded-xl text-xs space-y-2 mb-6">
                <div className="flex justify-between"><span className="text-slate-500 font-bold">Pasajero:</span><span className="font-bold">{userSession.nombre}</span></div>
                <div className="flex justify-between"><span className="text-slate-500 font-bold">Destino:</span><span className="font-bold text-[#0b2545]">{formData.destination}</span></div>
                <div className="flex justify-between"><span className="text-slate-500 font-bold">Turno:</span><span className="font-bold">{formData.timeSlot}</span></div>
                <div className="border-t pt-2 flex justify-between font-black text-sm"><span>Total:</span><span className="text-[#d90429]">${totalCost.toFixed(2)}</span></div>
              </div>
              <button onClick={handlePayment} className="w-full bg-[#d90429] hover:bg-red-700 text-white font-black py-3 rounded-xl shadow-lg uppercase text-xs">Pagar y Emitir Boleto</button>
            </div>
          )}

          {/* PASO 4: CONFIRMACIÓN */}
          {step === 'confirmation' && (
            <div className="bg-white p-8 rounded-2xl shadow-xl border-4 border-[#0b2545] text-center max-w-md mx-auto space-y-4">
              <QrCode className="w-24 h-24 text-[#0b2545] mx-auto" />
              <h3 className="text-xl font-black text-[#0b2545]">¡Boleto Emitido con Éxito!</h3>
              <p className="text-xs text-slate-500">Presente su cédula en el torniquete biométrico de la estación.</p>
              <button onClick={() => { setStep('booking'); setScanComplete(false); }} className="w-full bg-[#0b2545] text-white py-3 rounded-xl font-bold text-xs">Realizar Otra Reserva</button>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}