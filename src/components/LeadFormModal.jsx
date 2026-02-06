import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

export const LeadFormModal = ({ isOpen, onClose, onSubmit, careerTitle }) => {
  const [formData, setFormData] = useState({
    email: '', location: '', province: '', country: 'Ecuador', age: '', gender: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative">
        <button onClick={onClose} className="absolute top-2 right-2 p-2 text-white hover:bg-white/20 rounded-full z-10"><X size={20} /></button>
        
        {/* Header con Color Primario Dinámico */}
        <div className="p-6 text-white text-center" style={{ backgroundColor: 'var(--color-primary)' }}>
          <h3 className="text-xl font-bold">¡Estás a un paso!</h3>
          <p className="text-sm opacity-90 mt-2">
            Completa tus datos para desbloquear la información de: <br/>
            {/* Texto resaltado con Color Secundario Dinámico */}
            <span className="font-black text-lg block mt-1" style={{ color: 'var(--color-secondary)' }}>{careerTitle}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Correo Electrónico</label>
            <input required type="email" className="w-full border border-gray-300 rounded p-2 text-sm bg-gray-50" placeholder="ejemplo@correo.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">País</label>
              <select className="w-full border border-gray-300 rounded p-2 text-sm bg-gray-50" value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})}>
                <option>Ecuador</option><option>Colombia</option><option>Perú</option><option>Otro</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Provincia</label>
              <input required type="text" className="w-full border border-gray-300 rounded p-2 text-sm bg-gray-50" placeholder="Ej. Azuay" value={formData.province} onChange={e => setFormData({...formData, province: e.target.value})} />
            </div>
          </div>
           <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Dirección / Ciudad</label>
              <input required type="text" className="w-full border border-gray-300 rounded p-2 text-sm bg-gray-50" placeholder="Ej. Cuenca, Av. Loja" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
            </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Edad</label>
              <input required type="number" min="16" max="99" className="w-full border border-gray-300 rounded p-2 text-sm bg-gray-50" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Género</label>
              <select className="w-full border border-gray-300 rounded p-2 text-sm bg-gray-50" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                <option value="">Seleccione</option><option value="M">Masculino</option><option value="F">Femenino</option><option value="O">Otro</option>
              </select>
            </div>
          </div>
          
          {/* Botón de Enviar con Color Secundario Dinámico */}
          <button 
            type="submit" 
            className="w-full py-3 rounded-lg font-bold text-white shadow-lg mt-4 flex justify-center items-center hover:opacity-90 transition-opacity" 
            style={{ backgroundColor: 'var(--color-secondary)' }}
          >
            Ver Información <ArrowRight size={18} className="ml-2"/>
          </button>
        </form>
      </div>
    </div>
  );
};