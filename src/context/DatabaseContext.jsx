import React, { createContext, useState } from 'react';

export const DatabaseContext = createContext();

export function DatabaseProvider({ children }) {
  const [reservas, setReservas] = useState([]);
  const [sesionActual, setSesionActual] = useState(null);

  // Guardar nueva reserva
  const agregarReserva = (nuevaReserva) => {
    setReservas([...reservas, { ...nuevaReserva, id: Date.now(), estado: 'Confirmado' }]);
  };

  // NUEVO: Función para el torniquete de la EPN (Admin)
  const actualizarEstadoReserva = (id, nuevoEstado) => {
    setReservas(reservas.map(res => res.id === id ? { ...res, estado: nuevoEstado } : res));
  };

  return (
    <DatabaseContext.Provider value={{ reservas, agregarReserva, actualizarEstadoReserva, sesionActual, setSesionActual }}>
      {children}
    </DatabaseContext.Provider>
  );
}