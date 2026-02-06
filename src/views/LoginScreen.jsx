import React, { useState } from 'react';
import { ArrowLeft, User, Lock, ArrowRight, Loader } from 'lucide-react';

// URL de tu servidor Node.js
const API_BASE_URL = 'http://localhost:3000/api'; 

export const LoginScreen = ({ onLoginSuccess, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(''); 

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    })
    .then(res => res.json())
    .then(data => {
        setLoading(false);

        if (data.success) {
            // [CORRECCIÓN CLAVE] Pasamos TODO el objeto user (email y role)
            // Esto es vital para que App.jsx reciba el email y funcione el Perfil
            onLoginSuccess(data.user); 
        } else {
            setError(data.message || 'Error de credenciales.');
        }
    })
    .catch(() => {
        setLoading(false);
        setError('Error de conexión con el servidor (Revisa si Node.js está activo en el puerto 3000).');
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gray-100 p-4" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Fondo con Blobs Dinámicos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full blur-3xl opacity-10" style={{ backgroundColor: 'var(--color-primary)' }}></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full blur-3xl opacity-10" style={{ backgroundColor: 'var(--color-secondary)' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-xl animate-fade-in-up">
        <button 
          onClick={onBack} 
          className="mb-6 flex items-center text-gray-500 hover:brightness-75 transition font-bold text-base"
          style={{ color: 'var(--color-primary)' }} 
        >
          <ArrowLeft size={20} className="mr-2" /> Volver al inicio
        </button>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          
          {/* Header del Login */}
          <div 
            className="p-10 text-center text-white"
            style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' }}
          >
            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 backdrop-blur-sm shadow-lg">
              <User size={40} />
            </div>
            <h2 className="text-3xl font-black tracking-tight">Acceso Estudiantes / Admin</h2>
            <p className="text-white/80 text-base mt-2 font-medium">Ingresa tus credenciales institucionales</p>
          </div>

          <form onSubmit={handleLogin} className="p-10 space-y-8">
            
            {error && (
                <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm font-medium">
                    {error}
                </div>
            )}
            
            {/* Campo Correo */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-600 uppercase ml-1 tracking-wide">Correo</label>
              <div className="relative group">
                <User className="absolute left-4 top-4 text-gray-400 transition" size={24} />
                <input 
                  type="email" placeholder="admin@isteps.edu.ec"
                  className="w-full pl-12 pr-4 py-4 text-lg rounded-xl border border-gray-200 outline-none transition bg-gray-50 focus:bg-white focus:ring-2 focus:ring-opacity-50"
                  style={{ '--tw-ring-color': 'var(--color-primary)', borderColor: 'transparent' }}
                  onFocus={(e) => { e.target.style.borderColor = 'var(--color-primary)'; e.target.previousSibling.style.color = 'var(--color-primary)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.previousSibling.style.color = '#9ca3af'; }}
                  value={email} onChange={(e) => setEmail(e.target.value)} required
                />
              </div>
            </div>

            {/* Campo Contraseña */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-600 uppercase ml-1 tracking-wide">Contraseña</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-4 text-gray-400 transition" size={24} />
                <input 
                  type="password" placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 text-lg rounded-xl border border-gray-200 outline-none transition bg-gray-50 focus:bg-white focus:ring-2 focus:ring-opacity-50"
                  style={{ '--tw-ring-color': 'var(--color-primary)' }}
                  onFocus={(e) => { e.target.style.borderColor = 'var(--color-primary)'; e.target.previousSibling.style.color = 'var(--color-primary)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.previousSibling.style.color = '#9ca3af'; }}
                  value={password} onChange={(e) => setPassword(e.target.value)} required
                />
              </div>
            </div>

            <button 
              type="submit" disabled={loading}
              className="w-full py-4 rounded-xl font-black text-lg text-white shadow-xl shadow-teal-200 transform transition-all hover:-translate-y-1 hover:shadow-2xl active:scale-95 flex justify-center items-center"
              style={{ backgroundColor: loading ? '#cbd5e0' : 'var(--color-secondary)' }}
            >
              {loading ? <Loader className="animate-spin" /> : <>INGRESAR AL PORTAL <ArrowRight size={24} className="ml-2" /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};