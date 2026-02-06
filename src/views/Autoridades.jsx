import React, { useState } from 'react';
import { User, Pencil, Trash2, Plus, X, Save, Upload, Mail } from 'lucide-react';

export const Autoridades = ({ userRole }) => {
  const [team, setTeam] = useState([
    { id: 1, name: "Richard Yunga", role: "Rector", email: "r.yunga@isteps.edu.ec", image: null, bio: "Profesional de cuarto nivel en Administración de Empresas..." },
    { id: 2, name: "Gabriela Mancero", role: "Vicerrectora (E)", email: "m.mancero@isteps.edu.ec", image: null, bio: "Información biográfica en construcción." },
    { id: 3, name: "Juliana Galarza", role: "Representante Docentes", email: "j.galarza@isteps.edu.ec", image: null, bio: "Docente destacada con trayectoria en..." },
    { id: 4, name: "Juan Albuja", role: "Representante Docentes", email: "j.albuja@isteps.edu.ec", image: null, bio: "Ingeniero especialista en sistemas..." },
    { id: 5, name: "Daniela Cando", role: "Representante Estudiantes", email: "d.cando@isteps.edu.ec", image: null, bio: "Estudiante destacada de la carrera de..." },
  ]);

  const [activeTab, setActiveTab] = useState('Rector');
  const [editingItem, setEditingItem] = useState(null); 

  const handleEditClick = (member) => setEditingItem({ ...member });
  const handleAddNew = () => setEditingItem({ id: Date.now(), name: "Nuevo Integrante", role: "Cargo Nuevo", email: "correo@isteps.edu.ec", image: null, bio: "Biografía pendiente." });
  const handleDelete = (id) => { if (window.confirm("¿Eliminar?")) setTeam(team.filter(t => t.id !== id)); };
  const handleFileUpload = (e) => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onloadend = () => setEditingItem({ ...editingItem, image: r.result }); r.readAsDataURL(f); } };
  const handleSave = () => { const exists = team.some(t => t.id === editingItem.id); if (exists) setTeam(team.map(t => t.id === editingItem.id ? editingItem : t)); else setTeam([...team, editingItem]); setEditingItem(null); };

  const activeMemberData = team.find(t => t.role.includes(activeTab)) || team[0];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pb-20 animate-fade-in-up font-sans relative transition-colors duration-500">
      
      {/* --- MODAL DE EDICIÓN --- */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up max-h-[90vh] overflow-y-auto">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white sticky top-0 z-10">
              <h3 className="font-bold flex items-center gap-2"><Pencil size={18}/> Editar Autoridad</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-6 space-y-4 text-gray-800">
              <div className="flex flex-col items-center mb-4">
                <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden relative group cursor-pointer">
                    {editingItem.image ? <img src={editingItem.image} className="w-full h-full object-cover" alt="Preview" /> : <User className="text-gray-400" />}
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileUpload} accept="image/*" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-bold text-gray-500 uppercase">Nombre</label><input type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none text-sm"/></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Cargo</label><input type="text" value={editingItem.role} onChange={e => setEditingItem({...editingItem, role: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none text-sm"/></div>
              </div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Correo</label><input type="email" value={editingItem.email} onChange={e => setEditingItem({...editingItem, email: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none text-sm"/></div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Biografía</label><textarea rows={5} value={editingItem.bio} onChange={e => setEditingItem({...editingItem, bio: e.target.value})} className="w-full border p-2 rounded focus:ring-2 ring-teal-500 outline-none text-sm resize-none"></textarea></div>
              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-2 shadow-lg"><Save size={20} /> Guardar Cambios</button>
            </div>
          </div>
        </div>
      )}

      {/* 1. HEADER DE LA SECCIÓN */}
      <div className="py-10 border-b border-gray-100/10" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container mx-auto px-4">
           <div className="flex items-center justify-between">
             <div className="flex items-center">
               <div className="h-8 w-1.5 mr-4 rounded-full" style={{ backgroundColor: 'var(--color-secondary)' }}></div>
               <h1 className="text-4xl font-bold" style={{ color: 'var(--color-primary)' }}>Autoridades</h1>
             </div>
             {userRole === 'admin' && (
                 <button onClick={handleAddNew} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition flex items-center gap-2 text-sm shadow-md">
                   <Plus size={16}/> Agregar Nuevo
                 </button>
             )}
           </div>
           <p className="text-xs text-gray-400 mt-3 ml-6">Home &gt; Autoridades</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16">
        
        {/* 2. ÓRGANO COLEGIADO SUPERIOR (Círculos) */}
        <div className="text-center mb-20">
          <h2 className="text-2xl font-bold mb-12" style={{ color: 'var(--color-primary)' }}>Órgano Colegiado Superior</h2>
          
          <div className="flex flex-wrap justify-center gap-10 lg:gap-16">
            {team.map((member) => (
              <div key={member.id} className="flex flex-col items-center w-40 group relative">
                {userRole === 'admin' && (
                  <div className="absolute -top-2 -right-2 z-20 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEditClick(member)} className="bg-yellow-400 p-1.5 rounded-full text-white shadow hover:scale-110"><Pencil size={12}/></button>
                    <button onClick={() => handleDelete(member.id)} className="bg-red-500 p-1.5 rounded-full text-white shadow hover:scale-110"><Trash2 size={12}/></button>
                  </div>
                )}
                {/* Círculo */}
                <div 
                  onClick={() => setActiveTab(member.role)} 
                  className="w-32 h-32 rounded-full border-2 border-dashed p-1.5 mb-5 flex items-center justify-center transition-all duration-300 group-hover:border-solid group-hover:scale-105 cursor-pointer"
                  style={{ 
                    borderColor: activeTab === member.role ? 'var(--color-secondary)' : 'var(--color-primary)',
                    backgroundColor: activeTab === member.role ? 'var(--color-bg)' : 'transparent' 
                  }}
                >
                   <div className="w-full h-full rounded-full bg-gray-100 overflow-hidden relative shadow-inner">
                      {member.image ? <img src={member.image} alt={member.name} className="w-full h-full object-cover" /> : <User className="w-full h-full text-gray-300 absolute top-3 p-4" strokeWidth={1} />}
                   </div>
                </div>
                <h3 className="font-bold text-sm text-center mb-1 transition-colors group-hover:brightness-110" style={{ color: 'var(--color-secondary)' }}>{member.name}</h3>
                <p className="font-bold text-[11px] uppercase text-center mb-1 tracking-wide" style={{ color: 'var(--color-primary)' }}>{member.role}</p>
                <p className="text-gray-400 text-[10px] text-center truncate w-full">{member.email}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. SECCIÓN DE DETALLE */}
        <div className="max-w-5xl mx-auto">
           <div className="flex justify-center border-b border-gray-200/20 mb-10 overflow-x-auto">
             {team.slice(0, 3).map((member) => (
               <button
                 key={member.id}
                 onClick={() => setActiveTab(member.role)}
                 className={`px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 relative top-[2px] hover:opacity-80 whitespace-nowrap`}
                 style={{
                   borderColor: activeTab === member.role ? 'var(--color-secondary)' : 'transparent',
                   color: activeTab === member.role ? 'var(--color-secondary)' : 'var(--color-primary)'
                 }}
               >
                 {member.role}
               </button>
             ))}
           </div>

           <div className="border border-gray-200/20 rounded-xl p-8 lg:p-12 shadow-sm bg-[var(--color-bg)] relative group/bio transition-colors duration-500">
             {userRole === 'admin' && (
                 <button onClick={() => handleEditClick(activeMemberData)} className="absolute top-4 right-4 bg-yellow-400 text-white p-2 rounded-full shadow hover:scale-110 z-10" title="Editar"><Pencil size={18} /></button>
             )}

             <div className="flex flex-col items-center">
                 <div className="w-full max-w-2xl h-80 lg:h-96 bg-gray-100 rounded-lg overflow-hidden mb-10 shadow-md relative">
                    {activeMemberData.image ? <img src={activeMemberData.image} alt={activeMemberData.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200"><User size={120} strokeWidth={0.5} /></div>}
                 </div>
                 <div className="w-full text-left max-w-4xl mx-auto">
                    <div className="flex justify-between items-end mb-6 border-l-4 pl-4" style={{ borderColor: 'var(--color-accent)' }}>
                        <div>
                            <h3 className="text-xl font-bold" style={{ color: 'var(--color-primary)' }}>{activeMemberData.name}</h3>
                            <span className="text-sm font-medium text-gray-500">{activeMemberData.email}</span>
                        </div>
                    </div>
                    <div className="space-y-5 text-sm text-gray-500 leading-relaxed text-justify font-light whitespace-pre-line">
                        {activeMemberData.bio || "Información biográfica en construcción."}
                    </div>
                 </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};