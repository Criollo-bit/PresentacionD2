import React, { useState, useEffect } from 'react';
import { Save, RotateCcw, X, PaintBucket, AlertTriangle, MessageSquare, ChevronLeft, Shield, LogOut } from 'lucide-react';

const API_BASE_URL = 'http://localhost:3000/api'; 
// Este es el tema por defecto que usaremos si el backend falla o para el reset
const defaultTheme = {
  primary: '#407978',
  secondary: '#608045', 
  accent: '#CA6C4E',
  yellow: '#EAA638',
  background: '#F8F5E6'
};

export const AdminDashboard = ({ currentTheme, onThemeChange, onResetTheme, onLogout, setView, onModalUpdate }) => {
  const [colors, setColors] = useState(currentTheme);
  const [modalConfig, setModalConfig] = useState({ isActive: false, title: '', message: '' });
  const [themeStatus, setThemeStatus] = useState('');
  const [modalStatus, setModalStatus] = useState('');

  // 1. Cargar estado del modal al iniciar
  useEffect(() => {
    fetch(`${API_BASE_URL}/emergency-modal`)
      .then(res => res.json())
      .then(data => {
        if (data.title) setModalConfig({ isActive: data.isActive, title: data.title, message: data.message });
      })
      .catch(err => setThemeStatus("Error: No se pudo cargar el estado del modal."));
  }, []);

  // Sincronizar el estado interno de colors si App.jsx actualiza currentTheme (ej. al guardar)
  useEffect(() => {
    setColors(currentTheme);
  }, [currentTheme]);

  // --- Funciones de Temas ---
  const handleColorChange = (e) => {
    setColors({ ...colors, [e.target.name]: e.target.value });
  };

  const handleSaveTheme = () => {
    setThemeStatus('Guardando tema...');
    fetch(`${API_BASE_URL}/theme`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(colors),
    })
    .then(res => res.json())
    .then(data => {
      onThemeChange(data.theme); // Llama a App.jsx para actualizar el tema global
      setThemeStatus('¡Tema guardado con éxito!');
    })
    .catch(() => setThemeStatus('Error al guardar el tema.'));
  };

  const handleResetTheme = () => {
    // Aquí usamos el defaultTheme estático ya que el backend no tiene un endpoint de 'reset'
    onThemeChange(defaultTheme); 
    setColors(defaultTheme);
    handleSaveTheme(); // Guarda el default en el backend para persistencia
  };

  // --- Funciones de Modales ---
  const handleModalSave = () => {
    setModalStatus('Guardando modal...');
    fetch(`${API_BASE_URL}/emergency-modal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
          isActive: modalConfig.isActive,
          title: modalConfig.title,
          message: modalConfig.message
      }),
    })
    .then(res => res.json())
    .then(() => {
      setModalStatus('¡Modal de emergencia guardado! Estudiantes lo verán al siguiente login.');
      // Opcional: Llamar a una prop de App.jsx para forzar la actualización del modal
      // onModalUpdate(); 
    })
    .catch(() => setModalStatus('Error al guardar el modal.'));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-10 font-sans">
      <div className="flex justify-between items-center mb-6">
          <button onClick={() => setView('home')} className="flex items-center text-gray-600 hover:text-blue-500 transition font-bold text-sm">
            <ChevronLeft size={18} className="mr-2" /> Volver al Sitio
          </button>
          <button onClick={onLogout} className="flex items-center text-red-500 hover:text-red-700 transition font-bold text-sm">
            Cerrar Sesión <LogOut size={18} className="ml-2" />
          </button>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-10 border-t-4 border-[var(--color-primary)]">
        
        <h1 className="text-3xl font-black text-gray-800 mb-8 flex items-center">
          <Shield size={32} className="mr-3 text-[var(--color-primary)]" /> Panel de Control Maestro
        </h1>

        {/* CONTROLES DE TEMA DINÁMICO */}
        <div className="mb-10 p-6 border rounded-xl bg-gray-50">
          <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center"><PaintBucket size={20} className="mr-2 text-blue-600" /> Control de Apariencia Web</h2>
          <p className="text-sm font-medium text-gray-500 mb-4">Estado de Guardado: <span className="text-blue-600">{themeStatus}</span></p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {Object.keys(defaultTheme).map((key) => (
              <div key={key}>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">{key.toUpperCase()}</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="color" 
                    name={key} 
                    value={colors[key]} 
                    onChange={handleColorChange} 
                    className="h-10 w-full rounded cursor-pointer border border-gray-300"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end gap-4">
            <button 
              onClick={handleResetTheme} 
              className="flex items-center text-gray-500 hover:text-red-500 border border-gray-300 px-4 py-2 rounded-lg transition"
            >
              <RotateCcw size={16} className="mr-2" /> Resetear Colores
            </button>
            <button 
              onClick={handleSaveTheme} 
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-bold flex items-center transition"
            >
              <Save size={18} className="mr-2" /> Aplicar Tema
            </button>
          </div>
        </div>

        {/* CONTROLES DE MODAL EMERGENTE */}
        <div className="p-6 border rounded-xl bg-red-50 border-red-200">
          <h2 className="text-xl font-bold text-red-700 mb-4 flex items-center"><AlertTriangle size={20} className="mr-2" /> Modal de Emergencia (Estudiantes)</h2>
          <p className="text-sm font-medium text-gray-500 mb-4">Estado de Guardado: <span className="text-red-600">{modalStatus}</span></p>
          
          <div className="mb-4">
            <label className="flex items-center text-sm font-medium text-gray-700 cursor-pointer">
              <input 
                type="checkbox" 
                checked={modalConfig.isActive}
                onChange={(e) => setModalConfig({ ...modalConfig, isActive: e.target.checked })}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500 mr-2"
              />
              Activar Modal de Emergencia (Visible al loguearse)
            </label>
          </div>

          <div className="space-y-4">
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Título del Modal</label>
              <input 
                type="text" 
                value={modalConfig.title} 
                onChange={(e) => setModalConfig({ ...modalConfig, title: e.target.value })}
                className="w-full border border-gray-300 p-2 rounded-lg"
                placeholder="Ej: Suspensión de Clases"
              />
             </div>
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje Detallado</label>
              <textarea 
                rows="3"
                value={modalConfig.message} 
                onChange={(e) => setModalConfig({ ...modalConfig, message: e.target.value })}
                className="w-full border border-gray-300 p-2 rounded-lg"
                placeholder="Detalles sobre el aviso para los estudiantes."
              />
             </div>
          </div>

          <div className="mt-6 text-right">
             <button 
                onClick={handleModalSave} 
                className="bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-lg font-bold flex items-center ml-auto transition"
              >
                <MessageSquare size={18} className="mr-2" /> Guardar Modal
              </button>
          </div>
        </div>

      </div>
    </div>
  );
};