import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export const Contacto = () => {
  return (
    <div className="min-h-screen py-12 animate-fade-in-up transition-colors duration-500" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200/20" style={{ backgroundColor: 'var(--color-bg)' }}>
          
          {/* Lado Izquierdo (Info) - Mantener contraste oscuro o usar color primario */}
          <div className="bg-gray-800 text-white p-10 md:p-14 flex flex-col justify-between relative">
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-6">Ponte en Contacto</h2>
              <p className="text-gray-300 mb-10">¿Tienes dudas sobre el proceso de admisión? Estamos aquí para ayudarte.</p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="mr-4" style={{ color: 'var(--color-secondary)' }} />
                  <div><h4 className="font-bold">Dirección Matriz</h4><p className="text-sm text-gray-400">Av. América y Rumipamba, Quito - Ecuador</p></div>
                </div>
                <div className="flex items-center"><Mail className="mr-4" style={{ color: 'var(--color-secondary)' }} /><span>admisiones@isteps.edu.ec</span></div>
                <div className="flex items-center"><Phone className="mr-4" style={{ color: 'var(--color-secondary)' }} /><span>(02) 256-7890</span></div>
              </div>
            </div>
          </div>

          {/* Lado Derecho (Formulario) */}
          <div className="p-10 md:p-14 bg-[var(--color-bg)]">
            <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-primary)' }}>Envíanos un mensaje</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" className="w-full bg-gray-50 border p-3 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none text-gray-800" placeholder="Nombre" style={{ '--tw-ring-color': 'var(--color-primary)' }} />
                <input type="text" className="w-full bg-gray-50 border p-3 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none text-gray-800" placeholder="Apellido" style={{ '--tw-ring-color': 'var(--color-primary)' }} />
              </div>
              <input type="email" className="w-full bg-gray-50 border p-3 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none text-gray-800" placeholder="Correo" style={{ '--tw-ring-color': 'var(--color-primary)' }} />
              <textarea rows="4" className="w-full bg-gray-50 border p-3 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none text-gray-800" placeholder="Mensaje" style={{ '--tw-ring-color': 'var(--color-primary)' }}></textarea>
              <button type="button" className="w-full text-white font-bold py-4 rounded-lg hover:opacity-90 transition-opacity shadow-md" style={{ backgroundColor: 'var(--color-primary)' }}>Enviar Mensaje</button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};