import React, { useState, useContext } from 'react';
import { DatabaseContext } from '../context/DatabaseContext';
import { Bus, User, Lock, ShieldCheck } from 'lucide-react';

export default function Login() {
  const { setSesionActual } = useContext(DatabaseContext);
  const [rol, setRol] = useState('client');
  const [cedula, setCedula] = useState('');
  const [nombres, setNombres] = useState('');
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (rol === 'admin') {
      // Credenciales fáciles de Admin solicitadas
      if (usuario === 'admin' && password === 'admin123') {
        setSesionActual({ role: 'admin', nombre: 'Administrador Principal' });
      } else {
        setError('Usuario o contraseña incorrectos.');
      }
    } else {
      // Login de Cliente/Turista
      if (cedula.length >= 10 && nombres.length > 3) {
        setSesionActual({ role: 'client', cedula, nombre: nombres });
      } else {
        setError('Ingrese una cédula (mínimo 10 dígitos) y nombres válidos.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="bg-[#0b2545] p-8 text-center">
          <div className="bg-[#d90429] w-16 h-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg border-2 border-white mb-4">
            <Bus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-black text-white">TeLlevo Ecuador</h1>
        </div>

        <form onSubmit={handleLogin} className="p-8 space-y-4">
          <div className="flex gap-2 mb-6">
            <button type="button" onClick={() => setRol('client')} className={`w-1/2 py-2 text-sm font-bold rounded-lg transition-all ${rol === 'client' ? 'bg-[#d90429] text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>Turista</button>
            <button type="button" onClick={() => setRol('admin')} className={`w-1/2 py-2 text-sm font-bold rounded-lg transition-all ${rol === 'admin' ? 'bg-[#0b2545] text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>Admin / Staff</button>
          </div>

          {error && <p className="text-xs text-red-600 bg-red-50 p-2 rounded text-center font-bold">{error}</p>}

          {rol === 'admin' ? (
            <>
              <div>
                <label className="text-xs font-bold text-slate-500">Usuario Administrador</label>
                <div className="relative mt-1">
                  <ShieldCheck className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
                  <input 
                    type="text" 
                    value={usuario} 
                    onChange={(e) => setUsuario(e.target.value)} 
                    placeholder="Ej. admin" 
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 font-semibold focus:outline-none focus:border-[#d90429]" 
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Contraseña</label>
                <div className="relative mt-1">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
                  <input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="••••••••" 
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 font-semibold focus:outline-none focus:border-[#d90429]" 
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="text-xs font-bold text-slate-500">Número de Cédula</label>
                <div className="relative mt-1">
                  <User className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
                  <input 
                    type="text" 
                    value={cedula} 
                    onChange={(e) => setCedula(e.target.value)} 
                    placeholder="Ingrese su cédula" 
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 font-semibold focus:outline-none focus:border-[#d90429]" 
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Nombres Completos</label>
                <input 
                  type="text" 
                  value={nombres} 
                  onChange={(e) => setNombres(e.target.value)} 
                  placeholder="Ej. Juan Pérez" 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 font-semibold mt-1 focus:outline-none focus:border-[#d90429]" 
                />
              </div>
            </>
          )}

          <button type="submit" className="w-full mt-6 bg-[#d90429] hover:bg-red-700 text-white font-black py-3 rounded-xl shadow-lg transition-colors">Ingresar al Sistema</button>
        </form>
      </div>
    </div>
  );
}