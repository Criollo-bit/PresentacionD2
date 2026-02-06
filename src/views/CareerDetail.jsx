import React, { useState } from 'react';
import { 
  ArrowLeft, GraduationCap, Clock, Shield, DollarSign, 
  Calendar, Zap, CreditCard, MapPin, CheckSquare 
} from 'lucide-react';

// --- COMPONENTE DE TARJETA DE DETALLES Y COSTOS ---
const InfoAndCostCard = ({ details }) => (
    // Borde superior usa el color secundario (Amarillo/Dorado del tema)
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border-t-4 mb-8" style={{borderColor: 'var(--color-secondary)'}}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
        
        {/* COLUMNA 1: DETALLES */}
        <div className="pr-0 lg:pr-8">
          <h2 className="text-xl font-extrabold mb-6 flex items-center text-gray-800">
            <GraduationCap size={24} className="mr-2" style={{color: 'var(--color-primary)'}} />
            Detalles y Logística
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <Clock size={20} className="text-gray-400 mb-2"/>
              <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Duración</span>
              <span className="font-bold text-sm block text-gray-800">{details.info.duration}</span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <MapPin size={20} className="text-gray-400 mb-2"/>
              <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Modalidad</span>
              <span className="font-bold text-sm block text-gray-800">{details.info.modality}</span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <Shield size={20} className="text-gray-400 mb-2"/>
              <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Jornada</span>
              <span className="font-bold text-sm block text-gray-800">{details.info.schedule}</span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <GraduationCap size={20} className="text-gray-400 mb-2"/>
              <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Título</span>
              <span className="font-bold text-sm block text-gray-800">Tecnólogo/a</span>
            </div>
          </div>
        </div>

        {/* COLUMNA 2: FINANZAS */}
        <div className="pt-6 lg:pt-0 lg:pl-8">
          <h2 className="text-xl font-extrabold mb-6 flex items-center text-gray-800">
            <DollarSign size={24} className="mr-2" style={{color: 'var(--color-accent)'}} />
            Inversión y Finanzas
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-gray-700 pb-2 border-b border-gray-100">
              <span className="flex items-center text-sm font-medium"><CreditCard size={16} className="mr-2 text-gray-400"/> Matrícula Única:</span>
              <span className="text-xl font-black" style={{color: 'var(--color-primary)'}}>${details.costs.matricula}</span>
            </div>
            <div className="flex justify-between items-center text-gray-700 pb-2 border-b border-gray-100">
              <span className="flex items-center text-sm font-medium"><Calendar size={16} className="mr-2 text-gray-400"/> Costo Total del Ciclo:</span>
              <span className="text-xl font-black" style={{color: 'var(--color-primary)'}}>${details.costs.ciclo}</span>
            </div>
            
            <div className="bg-orange-50/50 p-5 rounded-xl border border-orange-100 relative overflow-hidden">
               {/* Decoración de fondo */}
               <div className="absolute -right-6 -top-6 w-16 h-16 bg-orange-100 rounded-full opacity-50"></div>
               
               <span className="block text-[10px] font-black mb-2 uppercase tracking-widest text-orange-600">Opciones de Financiamiento:</span>
               <div className="flex justify-between items-end text-gray-800 relative z-10">
                 <div>
                    <span className="text-lg font-extrabold block">5 Cuotas</span>
                    <span className="text-[10px] font-bold text-white bg-green-500 px-2 py-0.5 rounded-md uppercase tracking-wide shadow-sm">¡Sin Intereses!</span>
                 </div>
                 <div className="text-right">
                    <span className="text-3xl font-black block leading-none" style={{color: 'var(--color-accent)'}}>${details.costs.montoCuota}</span>
                    <span className="text-[9px] text-gray-500 font-medium">Monto mensual</span>
                 </div>
               </div>
            </div>
            
             <div className="pt-1">
                <p className="text-xs font-medium flex items-start text-gray-600 leading-snug">
                    <CheckSquare size={14} className="mr-2 text-green-500 flex-shrink-0 mt-0.5"/>
                    Acceso a laboratorios especializados y convenios internacionales.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
);

export const CareerDetail = ({ career, viewCounts, onBack, onRegister }) => {
  const [activeTab, setActiveTab] = useState('presentacion');

  const details = {
    coordinator: {
      name: "Aroca Izurieta Carlos Enrique",
      title: "Magister en Negocios Internacionales",
      subtitle: "Licenciatura en Administración de Empresas",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
    },
    info: {
      title: "Tecnología Superior en Administración de las organizaciones de la Economía Popular y Solidaria",
      duration: "4 Semestres",
      modality: "Híbrida",
      schedule: "Nocturna",
      titleAwarded: "Tecnólogo/a",
    },
    costs: {
      matricula: 80,
      ciclo: 780,
      cuotas: 5,
      montoCuota: 126,
    },
    stats: {
      total: viewCounts[career?.id] || 768,
      today: 11
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'presentacion':
        return (
          <div className="animate-fade-in-up">
            <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4 border-gray-100">¡Te doy la bienvenida al sendero de la transformación y el triunfo!</h3>
            
            <div className="space-y-6 text-base text-gray-600 leading-relaxed text-justify font-light">
              <p>
                Nuestro programa <strong className="font-bold text-gray-800">Administración de las organizaciones de la Economía Popular y Solidaria</strong> busca formar profesionales capaces de fortalecer y potenciar el trabajo de las diversas organizaciones que forman parte del sistema económico, popular, social y solidario.
              </p>
              <p>
                Estamos comprometidos en forjar una generación de líderes que no solo entiendan la gestión, sino que la redefinan. Desde el primer día, te sumergirás en experiencias que te capacitarán para crear bienes y servicios que trasciendan lo convencional.
              </p>
              
              {/* Cita con borde de color acento */}
              <div className="p-4 border-l-4 bg-gray-50 rounded-r-lg" style={{borderColor: 'var(--color-accent)'}}>
                  <p className="font-medium text-gray-800 flex gap-3">
                     <Zap size={24} className="flex-shrink-0 text-yellow-500 fill-yellow-500"/>
                     <span>
                        Imagina un mundo donde cada decisión que tomas como profesional no solo contribuye a tu éxito personal, sino que también mejora la calidad de vida de las comunidades. 
                        <span className="block mt-2 font-bold" style={{color: 'var(--color-accent)'}}>Únete a nosotros en este viaje de descubrimiento.</span>
                     </span>
                  </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
               {/* Botón de Registro dinámico */}
               <button 
                onClick={onRegister} 
                className="text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center text-sm uppercase tracking-wider flex-1"
                style={{ backgroundColor: 'var(--color-primary)' }}
               >
                 ¡Regístrate Ahora!
               </button>
               <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-8 rounded-lg shadow-sm transition-all flex items-center justify-center text-sm uppercase tracking-wider flex-1">
                 <Calendar size={18} className="mr-2"/> Requisitos y Fechas
               </button>
            </div>
          </div>
        );
      case 'salida': return <div className="p-10 text-center text-gray-500">Información detallada sobre la Salida Profesional...</div>;
      case 'perfil': return <div className="p-10 text-center text-gray-500">Información sobre las competencias...</div>;
      case 'malla': return <div className="p-10 text-center text-gray-500">Malla Curricular...</div>;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20 font-sans">
      
      {/* HEADER DE NAVEGACIÓN */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <button 
            onClick={onBack} 
            className="flex items-center text-gray-500 hover:opacity-80 transition font-bold text-sm"
          >
            {/* El icono cambia de color al hacer hover mediante CSS inline o clases, aquí usamos hover simple */}
            <ArrowLeft size={18} className="mr-2" /> Volver a Oferta Académica
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-10 max-w-7xl">
        {/* TÍTULO PRINCIPAL */}
        <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-3 leading-tight tracking-tight">
            {details.info.title}
            </h1>
            {/* Barra decorativa debajo del título usa el color secundario */}
            <div className="h-1.5 w-24 rounded-full" style={{backgroundColor: 'var(--color-secondary)'}}></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* === COLUMNA IZQUIERDA === */}
          <div className="lg:col-span-4 space-y-8 order-1 lg:order-1">
            
            {/* TARJETA DIRECTOR DE CARRERA */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden relative group">
                {/* Barra lateral de color (Accent) */}
                <div className="absolute left-0 top-0 bottom-0 w-2" style={{backgroundColor: 'var(--color-accent)'}}></div>
                
                <div className="p-8">
                    <div className="border-b border-gray-100 pb-4 mb-6">
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-gray-400">
                            Director de la Carrera
                        </h4>
                    </div>

                    <div className="flex flex-col items-center text-center">
                        <div className="w-28 h-28 rounded-full p-1 border-2 border-gray-100 mb-5 relative">
                             <img 
                                src={details.coordinator.image} 
                                alt="Coordinador" 
                                className="w-full h-full object-cover rounded-full shadow-md filter grayscale group-hover:grayscale-0 transition-all duration-500" 
                             />
                        </div>
                        
                        <h4 className="font-black text-gray-900 text-lg leading-tight mb-2">
                            {details.coordinator.name}
                        </h4>
                        <p className="text-sm font-bold mb-1" style={{color: 'var(--color-primary)'}}>
                            {details.coordinator.title}
                        </p>
                        <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed">
                            {details.coordinator.subtitle}
                        </p>
                    </div>
                </div>
            </div>

            {/* ILUSTRACIÓN COHETE */}
            <div className="flex justify-center items-center py-4">
                <div className="relative w-72 h-72 bg-gray-50 rounded-full flex items-center justify-center shadow-inner">
                  <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent rounded-full"></div>
                  <span className="text-[120px] filter drop-shadow-2xl transform hover:-translate-y-2 transition-transform duration-500 cursor-pointer">
                    🚀
                  </span> 
                </div>
            </div>
          </div>

          {/* === COLUMNA DERECHA === */}
          <div className="lg:col-span-8 space-y-8 order-2 lg:order-2">
            
            {/* 1. INFO Y COSTOS */}
            <InfoAndCostCard details={details} />

            {/* 2. PESTAÑAS */}
            <div className="bg-white rounded-xl shadow-lg border-t border-gray-100 overflow-hidden min-h-[600px]">
               {/* Header de Pestañas */}
               <div className="flex border-b border-gray-200 bg-white">
                 {[
                   { id: 'presentacion', label: '1. Presentación' },
                   { id: 'salida', label: '2. Salida Profesional' },
                   { id: 'perfil', label: '3. Perfil Profesional' },
                   { id: 'malla', label: '4. Malla Curricular' }
                 ].map((tab) => (
                   <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id)}
                     // Estilos dinámicos para pestaña activa vs inactiva
                     className={`flex-1 py-5 px-4 text-sm font-bold transition-all relative outline-none`}
                     style={{
                        color: activeTab === tab.id ? 'var(--color-secondary)' : '#6B7280'
                     }}
                   >
                     {tab.label}
                     {activeTab === tab.id && (
                        <span className="absolute bottom-0 left-0 w-full h-1" style={{backgroundColor: 'var(--color-secondary)'}}></span>
                     )}
                   </button>
                 ))}
               </div>

               {/* Contenido Pestañas */}
               <div className="p-8 md:p-12">
                 {renderTabContent()}
               </div>
            </div>
          </div>

        </div>

        {/* 3. FOOTER ESTADÍSTICO */}
        <div className="mt-16 bg-white rounded-xl shadow p-6 border-t-4 border-gray-300 max-w-4xl mx-auto">
            <h2 className="text-lg md:text-xl font-black text-gray-700 mb-4 uppercase text-center">
              Interés y Tráfico de la Carrera
            </h2>
            
            <div className="w-full h-2 bg-gray-200 rounded-full mb-6 relative overflow-hidden max-w-xl mx-auto">
              <div 
                className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000" 
                style={{ 
                    width: `${Math.min(100, (details.stats.today / details.stats.total) * 100 * 5)}%`,
                    backgroundColor: 'var(--color-primary)' 
                }} 
              ></div>
            </div>

            <div className="flex justify-center gap-16 text-gray-700 font-bold text-base">
              <div className='flex items-center'>Total de visitas: <span className="text-xl ml-2" style={{color: 'var(--color-primary)'}}>{details.stats.total}</span></div>
              <div className='flex items-center'>Visitas de hoy: <span className="text-xl ml-2 text-red-500">{details.stats.today}</span></div>
            </div>
        </div>

      </div>
    </div>
  );
};