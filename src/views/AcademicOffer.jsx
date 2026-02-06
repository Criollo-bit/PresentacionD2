import React, { useState } from 'react';
import { Award, ChevronDown, Gift, Eye, ArrowRight, Monitor, Users, FileText, CheckCircle, Star, Pencil, Trash2, Plus, X, Save, BookOpen, Shield, Code, TrendingUp, HeartPulse, Building, Briefcase } from 'lucide-react';

const ICON_MAP = {
  Users: <Users size={28} />,
  FileText: <FileText size={28} />,
  Monitor: <Monitor size={28} />,
  CheckCircle: <CheckCircle size={28} />,
  Shield: <Shield size={28} />,
  Code: <Code size={28} />,
  TrendingUp: <TrendingUp size={28} />,
  HeartPulse: <HeartPulse size={28} />,
  Building: <Building size={28} />,
  Briefcase: <Briefcase size={28} />
};

export const AcademicOffer = ({ onSelectCareer, viewCounts, userRole }) => { 
  const [activeSection, setActiveSection] = useState('academic');
  const toggleSection = (section) => setActiveSection(activeSection === section ? null : section);

  const [offerData, setOfferData] = useState({
    careers: [
      { id: 'admin_eps', title: 'Administración de la EPS', desc: 'Gestiona organizaciones de la Economía Popular y Solidaria.', iconName: 'Users' },
      { id: 'finanzas_eps', title: 'Gestión de Finanzas EPS', desc: 'Domina las finanzas inclusivas y el cooperativismo.', iconName: 'TrendingUp' },
      { id: 'desarrollo_software', title: 'Desarrollo de Software', desc: 'Crea soluciones tecnológicas innovadoras.', iconName: 'Code' },
      { id: 'seguridad_ciudadana', title: 'Seguridad Ciudadana', desc: 'Formación integral para la gestión de riesgos.', iconName: 'Shield' }
    ],
    courses: [
      { id: 'curso_excel', title: 'Excel para Negocios', desc: 'Automatiza tus tareas y gestiona datos.', type: 'Curso Gratuito' },
      { id: 'curso_marketing', title: 'Marketing Digital Básico', desc: 'Aprende a vender tus ideas en redes sociales.', type: 'Curso Gratuito' },
      { id: 'curso_liderazgo', title: 'Liderazgo Comunitario', desc: 'Herramientas para guiar equipos.', type: 'Curso Gratuito' },
    ]
  });

  const [editingItem, setEditingItem] = useState(null);

  const handleEdit = (type, item) => setEditingItem({ type, mode: 'edit', ...item });
  const handleAdd = (type) => setEditingItem({ type, mode: 'add', id: `new_${Date.now()}`, title: '', desc: '', iconName: 'Users' });
  const handleDelete = (type, id) => { if (window.confirm("¿Eliminar?")) { const listKey = type === 'career' ? 'careers' : 'courses'; setOfferData({ ...offerData, [listKey]: offerData[listKey].filter(c => c.id !== id) }); } };
  
  const handleSave = () => {
    const listKey = editingItem.type === 'career' ? 'careers' : 'courses';
    const currentList = [...offerData[listKey]];
    if (editingItem.mode === 'add') {
      const newItem = { id: editingItem.id, title: editingItem.title, desc: editingItem.desc, ...(editingItem.type === 'career' && { iconName: editingItem.iconName }) };
      setOfferData({ ...offerData, [listKey]: [...currentList, newItem] });
    } else {
      const updatedList = currentList.map(item => item.id === editingItem.id ? { ...item, title: editingItem.title, desc: editingItem.desc, ...(editingItem.type === 'career' && { iconName: editingItem.iconName }) } : item);
      setOfferData({ ...offerData, [listKey]: updatedList });
    }
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[var(--color-bg)] transition-colors duration-500">
      
      {/* --- MODAL --- */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up text-gray-800">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Pencil size={18}/> {editingItem.mode === 'add' ? 'Agregar' : 'Editar'}</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-6 space-y-4">
              <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><input type="text" value={editingItem.title} onChange={(e) => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Descripción</label><textarea rows={3} value={editingItem.desc} onChange={(e) => setEditingItem({...editingItem, desc: e.target.value})} className="w-full border p-2 rounded text-sm resize-none"/></div>
              {editingItem.type === 'career' && (
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Icono</label><select value={editingItem.iconName} onChange={(e) => setEditingItem({...editingItem, iconName: e.target.value})} className="w-full border p-2 rounded text-sm">{Object.keys(ICON_MAP).map(icon => <option key={icon} value={icon}>{icon}</option>)}</select></div>
              )}
              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg"><Save size={20} /> Guardar</button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40rem] h-[40rem] bg-[var(--color-primary)] rounded-full blur-3xl mix-blend-multiply opacity-5"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40rem] h-[40rem] bg-[var(--color-secondary)] rounded-full blur-3xl mix-blend-multiply opacity-5"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl py-16 relative z-10">
        
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight" style={{ color: 'var(--color-primary)' }}>
            Tu Futuro <span className="relative inline-block"><span className="relative z-10" style={{ color: 'var(--color-secondary)' }}>Empieza Aquí</span></span>
          </h2>
          <p className="text-gray-500 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed">
            Elige tu camino hacia el éxito. ¿Buscas un título profesional de tercer nivel o potenciar habilidades específicas con cursos rápidos?
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">

          {/* SECCIÓN 1: CARRERAS */}
          <div className="transform transition-all duration-300 hover:-translate-y-1">
            <button onClick={() => toggleSection('academic')} className={`w-full text-left p-0 rounded-3xl shadow-xl transition-all duration-300 bg-[var(--color-bg)] border border-gray-200/20 overflow-hidden group relative ${activeSection === 'academic' ? 'ring-4 shadow-2xl' : 'hover:shadow-2xl'}`} style={{ '--tw-ring-color': 'var(--color-primary)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-3 transition-all duration-300 group-hover:w-4 bg-[var(--color-primary)]"></div>
              <div className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 pl-10 relative z-10">
                <div className="flex items-center gap-6 flex-1">
                  <div className="p-5 rounded-2xl transition-colors duration-500 shadow-sm bg-gray-100/10 text-[var(--color-primary)] group-hover:text-white group-hover:bg-[var(--color-primary)]"><Award size={48} strokeWidth={1.5} /></div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold transition-colors" style={{ color: 'var(--color-primary)' }}>Oferta Académica</h3>
                    <span className="text-sm font-medium opacity-70 block mb-2" style={{ color: 'var(--color-secondary)' }}>Carreras de 3er Nivel</span>
                    <p className="text-gray-500 text-base leading-relaxed max-w-2xl">Títulos validados por SENESCYT en 2 años.</p>
                  </div>
                </div>
                <div className={`bg-gray-100/10 p-3 rounded-full transition-transform duration-500 transform ${activeSection === 'academic' ? 'rotate-180' : ''}`}><ChevronDown size={32} className="text-gray-400" /></div>
              </div>
            </button>

            <div className={`relative transition-all duration-500 ease-in-out origin-top ${activeSection === 'academic' ? 'opacity-100 max-h-[3000px] mt-6' : 'opacity-0 max-h-0 overflow-hidden mt-0'}`}>
              {userRole === 'admin' && <div className="flex justify-end mb-4 px-2"><button onClick={() => handleAdd('career')} className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-md font-bold flex items-center gap-2 hover:bg-green-700 transition"><Plus size={18}/> Agregar Carrera</button></div>}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {offerData.careers.map((career) => (
                  <div key={career.id} onClick={() => userRole !== 'admin' && onSelectCareer(career)} className="bg-[var(--color-bg)] p-6 rounded-2xl border border-gray-200/20 shadow-md hover:shadow-xl transition-all cursor-pointer group/card flex flex-col h-full hover:border-[var(--color-primary)] relative">
                    {userRole === 'admin' && <div className="absolute top-2 right-2 z-20 flex gap-2"><button onClick={(e) => { e.stopPropagation(); handleEdit('career', career); }} className="bg-yellow-400 p-2 rounded-full text-white shadow hover:scale-110"><Pencil size={16}/></button><button onClick={(e) => { e.stopPropagation(); handleDelete('career', career.id); }} className="bg-red-500 p-2 rounded-full text-white shadow hover:scale-110"><Trash2 size={16}/></button></div>}
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 rounded-lg bg-gray-100/10 text-[var(--color-primary)] group-hover/card:scale-110 transition-transform shadow-sm">{ICON_MAP[career.iconName] || <BookOpen size={28}/>}</div>
                      <div className="flex items-center space-x-1 text-xs font-bold text-gray-500 bg-gray-100/10 px-2 py-1 rounded-full border border-gray-200/20"><Eye size={12} /><span>{viewCounts[career.id] || 0}</span></div>
                    </div>
                    <h4 className="font-bold text-xl mb-2 transition-colors" style={{ color: 'var(--color-primary)' }}>{career.title}</h4>
                    <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed">{career.desc}</p>
                    <div className="pt-4 border-t border-gray-200/20"><span className="text-sm font-bold flex items-center group-hover/card:translate-x-2 transition-transform text-[var(--color-primary)]">Ver Malla Curricular <ArrowRight size={18} className="ml-2" /></span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: CURSOS */}
          <div className="transform transition-all duration-300 hover:-translate-y-1">
            <button onClick={() => toggleSection('continuous')} className={`w-full text-left p-0 rounded-3xl shadow-xl transition-all duration-300 bg-[var(--color-bg)] border border-gray-200/20 overflow-hidden group relative ${activeSection === 'continuous' ? 'ring-4 shadow-2xl' : 'hover:shadow-2xl'}`} style={{ '--tw-ring-color': 'var(--color-secondary)' }}>
              <div className="absolute left-0 top-0 bottom-0 w-3 transition-all duration-300 group-hover:w-4 bg-[var(--color-secondary)]"></div>
              <div className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 pl-10 relative z-10">
                <div className="flex items-center gap-6 flex-1">
                  <div className="p-5 rounded-2xl transition-colors duration-500 shadow-sm relative bg-gray-100/10 text-[var(--color-secondary)] group-hover:text-white group-hover:bg-[var(--color-secondary)]"><Gift size={48} strokeWidth={1.5} /><span className="absolute top-1 right-1 -mt-1 -mr-1 w-5 h-5 bg-red-500 rounded-full border-4 border-white animate-pulse"></span></div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2"><h3 className="text-2xl md:text-3xl font-bold transition-colors" style={{ color: 'var(--color-secondary)' }}>Educación Continua</h3><span className="text-white text-sm font-black px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider transform -rotate-2 animate-pulse hover:rotate-0 transition-transform" style={{ backgroundColor: 'var(--color-secondary)' }}>¡100% Gratis!</span></div>
                    <p className="text-gray-500 text-base leading-relaxed max-w-2xl">Cursos rápidos y prácticos.</p>
                  </div>
                </div>
                <div className={`bg-gray-100/10 p-3 rounded-full transition-transform duration-500 transform ${activeSection === 'continuous' ? 'rotate-180' : ''}`}><ChevronDown size={32} className="text-gray-400" /></div>
              </div>
            </button>

            <div className={`relative transition-all duration-500 ease-in-out origin-top ${activeSection === 'continuous' ? 'opacity-100 max-h-[3000px] mt-6' : 'opacity-0 max-h-0 overflow-hidden mt-0'}`}>
               {userRole === 'admin' && <div className="flex justify-end mb-4 px-2"><button onClick={() => handleAdd('course')} className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-md font-bold flex items-center gap-2 hover:bg-green-700 transition"><Plus size={18}/> Agregar Curso</button></div>}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {offerData.courses.map((course) => (
                    <div key={course.id} onClick={() => userRole !== 'admin' && onSelectCareer({ ...course, isCourse: true })} className="bg-[var(--color-bg)] p-6 rounded-2xl border border-gray-200/20 shadow-md hover:shadow-xl transition-all cursor-pointer group/card flex flex-col h-full relative overflow-hidden hover:border-[var(--color-secondary)]">
                       {userRole === 'admin' && <div className="absolute top-2 right-2 z-20 flex gap-2"><button onClick={(e) => { e.stopPropagation(); handleEdit('course', course); }} className="bg-yellow-400 p-2 rounded-full text-white shadow hover:scale-110"><Pencil size={16}/></button><button onClick={(e) => { e.stopPropagation(); handleDelete('course', course.id); }} className="bg-red-500 p-2 rounded-full text-white shadow hover:scale-110"><Trash2 size={16}/></button></div>}
                       <div className="absolute top-4 right-12 bg-gray-100/10 text-xs font-black px-3 py-1.5 rounded-full tracking-wider" style={{ color: 'var(--color-secondary)' }}>SIN COSTO</div>
                       <div className="mb-4 pr-12"><h4 className="font-bold text-gray-800 text-xl mb-2" style={{ color: 'var(--color-primary)' }}>{course.title}</h4><p className="text-sm text-gray-500 leading-relaxed">{course.desc}</p></div>
                       <div className="mt-auto pt-4 flex justify-end"><button className="text-base font-bold text-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 group-hover/card:scale-105" style={{ backgroundColor: 'var(--color-secondary)' }}>Inscribirme Gratis <ArrowRight size={20} /></button></div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};