import React, { useState, useEffect } from 'react';
import { Monitor, BookOpen, GraduationCap, FileText, Bell, AlertCircle, X, User } from 'lucide-react';

export const StudentPlatforms = ({ userRole }) => {
  const platforms = [
    { name: 'Entorno Virtual (EVA)', color: 'bg-blue-600', icon: <Monitor size={32} /> },
    { name: 'Gestión Académica (SGA)', color: 'bg-green-600', icon: <BookOpen size={32} /> },
    { name: 'Moodle Institucional', color: 'bg-orange-500', icon: <GraduationCap size={32} /> },
    { name: 'Biblioteca Virtual', color: 'bg-purple-600', icon: <FileText size={32} /> },
  ];

  const [notice, setNotice] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/student-message')
        .then(res => res.json())
        .then(data => { if (data.isActive) setNotice(data); })
        .catch(err => console.error("Error avisos:", err));
  }, []);

  return (
    <>
      {notice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
           <div className="bg-[var(--color-bg)] rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative transform transition-all scale-100 animate-fade-in-up">
              <div className="bg-blue-600 p-6 flex items-start justify-between relative z-10">
                 <div className="flex items-center gap-3 text-white"><div className="bg-white/20 p-2 rounded-lg"><Bell size={24} /></div><h3 className="text-xl font-bold">Comunicado Institucional</h3></div>
                 <button onClick={() => setNotice(null)} className="text-white/80 hover:text-white transition"><X size={24} /></button>
              </div>
              <div className="p-0">
                 {notice.image && <div className="w-full h-48 overflow-hidden bg-gray-100 border-b border-gray-100"><img src={notice.image} alt="Aviso" className="w-full h-full object-cover" /></div>}
                 <div className="p-8">
                    <h4 className="text-2xl font-black mb-4" style={{ color: 'var(--color-primary)' }}>{notice.title}</h4>
                    <div className="text-gray-500 text-base leading-relaxed whitespace-pre-line">{notice.message}</div>
                    <button onClick={() => setNotice(null)} className="mt-8 w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200">Entendido</button>
                 </div>
              </div>
           </div>
        </div>
      )}

      <div className="min-h-screen py-12 transition-colors duration-500" style={{ backgroundColor: 'var(--color-bg)' }}>
        
        <div className="container mx-auto px-4 mb-8">
             <div className="flex items-center gap-4 bg-[var(--color-bg)] p-4 rounded-xl shadow-sm border border-gray-200/20 max-w-6xl mx-auto">
                 <div className="w-12 h-12 bg-gray-100/10 rounded-full flex items-center justify-center text-gray-400 border border-gray-200/20"><User size={24} /></div>
                 <div><h1 className="font-bold text-lg" style={{ color: 'var(--color-primary)' }}>Hola, Estudiante</h1><p className="text-xs text-gray-500">Bienvenido a tu panel de control</p></div>
             </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-black mb-2" style={{ color: 'var(--color-primary)' }}>Panel del Estudiante</h2>
            <p className="text-gray-500">Acceso directo a tus herramientas institucionales</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            {platforms.map((plat, idx) => (
              <div key={idx} className={`${plat.color} text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center text-center h-56 cursor-pointer group relative overflow-hidden`} onClick={() => alert(`Abriendo ${plat.name}...`)}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300" style={{ backgroundColor: 'var(--color-primary)' }}></div>
                <div className="bg-white/20 p-5 rounded-full mb-4 shadow-inner group-hover:scale-110 transition-transform relative z-10">{plat.icon}</div>
                <span className="font-bold text-lg leading-tight relative z-10">{plat.name}</span>
                <span className="text-[10px] uppercase tracking-widest opacity-70 mt-3 border border-white/30 px-2 py-0.5 rounded relative z-10">Ingresar</span>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-[var(--color-bg)] rounded-xl shadow-md overflow-hidden border-t-4" style={{ borderColor: 'var(--color-primary)' }}>
              <div className="p-6 border-b border-gray-100/10 flex items-center justify-between bg-gray-50/5">
                <h3 className="font-bold text-xl flex items-center" style={{ color: 'var(--color-primary)' }}><Bell className="mr-2" size={20} /> Comunicados Urgentes</h3>
                <span className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full animate-pulse">2 Nuevos</span>
              </div>
              <div className="divide-y divide-gray-100/10">
                <div className="p-6 hover:bg-gray-50/5 transition-colors flex gap-4">
                  <div className="flex-shrink-0 mt-1"><AlertCircle className="text-red-500" size={24} /></div>
                  <div>
                    <h4 className="font-bold mb-1" style={{ color: 'var(--color-text)' }}>Cierre de Matrículas Extraordinarias</h4>
                    <p className="text-sm text-gray-500 leading-relaxed mb-2">Estimado estudiante, recuerde que el proceso de matriculación extraordinaria finaliza impostergablemente este <strong>Viernes 15 a las 17:00</strong>.</p>
                    <span className="text-xs text-gray-400 font-medium">Hace 2 horas • Secretaría General</span>
                  </div>
                </div>
                <div className="p-6 hover:bg-gray-50/5 transition-colors flex gap-4">
                  <div className="flex-shrink-0 mt-1"><Monitor size={24} style={{ color: 'var(--color-secondary)' }} /></div>
                  <div>
                    <h4 className="font-bold mb-1" style={{ color: 'var(--color-text)' }}>Mantenimiento Programado del EVA</h4>
                    <p className="text-sm text-gray-500 leading-relaxed mb-2">La plataforma virtual estará fuera de servicio por actualizaciones de seguridad este sábado de 22:00 a 23:30.</p>
                    <span className="text-xs text-gray-400 font-medium">Ayer • Soporte Técnico</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50/5 p-3 text-center">
                <button className="text-sm font-bold hover:underline" style={{ color: 'var(--color-primary)' }}>Ver todos los comunicados</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};