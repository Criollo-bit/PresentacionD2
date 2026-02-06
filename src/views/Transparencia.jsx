import React, { useState } from 'react';
import { FileText, Download, ChevronLeft, Building2, Banknote, FileBarChart, CalendarCheck, Pencil, Trash2, Plus, X, Save, Upload } from 'lucide-react';

const INITIAL_DOCS = {
  normativa: { title: "Normativa Institucional", docs: [{ id: 1, title: "Estatuto del Instituto Superior Tecnológico", size: "925 KB", date: "Ene 2024" }] },
  economica: { title: "Información Económica", docs: [{ id: 4, title: "Reglamento de Tasas y Aranceles", size: "400 KB", date: "Vigente" }] },
  rendicion: { title: "Rendición de Cuentas", docs: [{ id: 6, title: "Informe de Gestión y Rendición de Cuentas 2023", size: "4.8 MB", date: "Marzo 2024" }] },
  planificacion: { title: "Planificación Institucional", docs: [{ id: 7, title: "Plan Estratégico Institucional 2024-2028", size: "3.5 MB", date: "Vigente" }] }
};

export const Transparencia = ({ userRole }) => {
  const [documentsData, setDocumentsData] = useState(INITIAL_DOCS);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [introData, setIntroData] = useState({
    title: "“La educación, herramienta para mejorar las condiciones de vida”",
    desc: "El eje diferenciador de nuestro Instituto es una educación emancipadora..."
  });
  const [editingItem, setEditingItem] = useState(null); 

  const handleEditIntro = () => setEditingItem({ type: 'intro', ...introData });
  const handleEditCategory = (catId) => setEditingItem({ type: 'category', catId, title: documentsData[catId].title });
  const handleAddDoc = (catId) => setEditingItem({ type: 'doc', mode: 'add', catId, title: '', size: '0 KB', date: new Date().toLocaleDateString() });
  const handleEditDoc = (catId, doc) => setEditingItem({ type: 'doc', mode: 'edit', catId, ...doc });
  const handleDeleteDoc = (catId, docId) => { if(window.confirm("¿Eliminar?")) { const updatedDocs = documentsData[catId].docs.filter(d => d.id !== docId); setDocumentsData({ ...documentsData, [catId]: { ...documentsData[catId], docs: updatedDocs } }); } };
  const handleFileUpload = (e) => { const file = e.target.files[0]; if (file) setEditingItem({ ...editingItem, title: file.name.replace(/\.[^/.]+$/, ""), size: (file.size/1024).toFixed(1)+" KB" }); };

  const handleSave = () => {
    if (editingItem.type === 'intro') setIntroData({ title: editingItem.title, desc: editingItem.desc });
    else if (editingItem.type === 'category') setDocumentsData({ ...documentsData, [editingItem.catId]: { ...documentsData[editingItem.catId], title: editingItem.title } });
    else if (editingItem.type === 'doc') {
      const catId = editingItem.catId;
      let newDocsList = [...documentsData[catId].docs];
      if (editingItem.mode === 'add') newDocsList.push({ id: Date.now(), title: editingItem.title, size: editingItem.size, date: editingItem.date });
      else newDocsList = newDocsList.map(d => d.id === editingItem.id ? { ...d, title: editingItem.title, size: editingItem.size, date: editingItem.date } : d);
      setDocumentsData({ ...documentsData, [catId]: { ...documentsData[catId], docs: newDocsList } });
    }
    setEditingItem(null);
  };

  const DocumentCard = ({ doc, catId }) => (
    <div className="bg-[var(--color-bg)] border border-gray-200/20 rounded-lg p-5 mb-4 flex flex-col md:flex-row items-center justify-between shadow-sm hover:shadow-md transition-all duration-300 group relative">
      {userRole === 'admin' && (
        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => handleEditDoc(catId, doc)} className="p-1.5 bg-yellow-400 text-white rounded-full hover:scale-110 shadow"><Pencil size={14}/></button>
          <button onClick={() => handleDeleteDoc(catId, doc.id)} className="p-1.5 bg-red-500 text-white rounded-full hover:scale-110 shadow"><Trash2 size={14}/></button>
        </div>
      )}
      <div className="flex items-center w-full md:w-auto mb-4 md:mb-0">
         <div className="mr-5 relative">
            <div className="absolute inset-0 bg-red-100/50 rounded-lg transform rotate-6 scale-90"></div>
            <div className="relative bg-white border border-red-100 p-3 rounded-lg shadow-sm">
              <FileText size={32} className="text-red-600" strokeWidth={1.5} />
              <span className="absolute bottom-1 right-1 text-[8px] font-bold text-red-600 bg-red-50 px-1 rounded">PDF</span>
            </div>
         </div>
         <div>
            <h4 className="font-bold text-sm md:text-base mb-1 transition-colors group-hover:text-[var(--color-primary)]" style={{ color: 'var(--color-secondary)' }}>
                {doc.title}
            </h4>
            <div className="flex items-center text-xs text-gray-400 space-x-3">
               <span className="flex items-center"><span className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-1.5"></span>{doc.size}</span>
               <span className="hidden md:inline text-gray-300">|</span>
               <span className="flex items-center">{doc.date}</span>
            </div>
         </div>
      </div>
      <button className="w-full md:w-auto text-white text-xs font-bold py-2.5 px-6 rounded transition-colors uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90" style={{ backgroundColor: 'var(--color-primary)' }}>
          Descargar <Download size={14} />
      </button>
    </div>
  );

  const CategoryButton = ({ id, icon: Icon, label }) => (
    <button onClick={() => setSelectedCategory(id)} className="flex flex-col items-center group w-full max-w-[200px] mx-auto">
      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-4 shadow-lg transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: 'var(--color-primary)' }}>
        <Icon size={40} className="text-white" />
      </div>
      <span className="font-bold text-sm text-center transition-colors uppercase leading-tight" style={{ color: 'var(--color-secondary)' }}>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pb-20 animate-fade-in-up font-sans relative transition-colors duration-500">
      
      {/* MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up text-gray-800">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Pencil size={18}/> Editar</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-6 space-y-4">
              {editingItem.type === 'intro' && (
                <>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><textarea rows={2} value={editingItem.title} onChange={e => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Descripción</label><textarea rows={5} value={editingItem.desc} onChange={e => setEditingItem({...editingItem, desc: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
                </>
              )}
              {editingItem.type === 'category' && (
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Nombre</label><input type="text" value={editingItem.title} onChange={e => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
              )}
              {editingItem.type === 'doc' && (
                <>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center bg-gray-50"><Upload className="mx-auto text-gray-400 mb-2"/><span className="text-xs text-gray-500 block mb-2">Selecciona un PDF</span><input type="file" accept=".pdf" onChange={handleFileUpload} className="text-xs"/></div>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><input type="text" value={editingItem.title} onChange={e => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-xs font-bold text-gray-500 uppercase">Tamaño</label><input type="text" value={editingItem.size} onChange={e => setEditingItem({...editingItem, size: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
                    <div><label className="text-xs font-bold text-gray-500 uppercase">Fecha</label><input type="text" value={editingItem.date} onChange={e => setEditingItem({...editingItem, date: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
                  </div>
                </>
              )}
              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg"><Save size={20} /> Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="container mx-auto px-4 pt-12 pb-6">
        <div className="flex items-center border-l-4 pl-4 mb-4" style={{ borderColor: 'var(--color-secondary)' }}>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--color-primary)' }}>Transparencia</h1>
        </div>
        <p className="text-xs text-gray-400 mb-10">Home &gt; Transparencia</p>

        {!selectedCategory && (
          <div className="text-center max-w-4xl mx-auto mb-16 relative group">
            {userRole === 'admin' && <button onClick={handleEditIntro} className="absolute top-0 right-0 bg-yellow-400 text-white p-2 rounded-full shadow hover:scale-110 opacity-0 group-hover:opacity-100 transition-opacity"><Pencil size={16}/></button>}
            <h2 className="text-xl md:text-2xl font-bold mb-6" style={{ color: 'var(--color-secondary)' }}>{introData.title}</h2>
            <p className="text-gray-500 text-sm leading-relaxed text-justify md:text-center">{introData.desc}</p>
            <div className="w-full h-px bg-gray-200 mt-10"></div>
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        {!selectedCategory ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-8 justify-items-center">
            <CategoryButton id="normativa" icon={Building2} label={documentsData.normativa.title} />
            <CategoryButton id="economica" icon={Banknote} label={documentsData.economica.title} />
            <CategoryButton id="rendicion" icon={FileBarChart} label={documentsData.rendicion.title} />
            <div className="md:col-span-3 flex justify-center w-full"><CategoryButton id="planificacion" icon={CalendarCheck} label={documentsData.planificacion.title} /></div>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <button onClick={() => setSelectedCategory(null)} className="flex items-center text-gray-500 hover:opacity-80 mb-8 font-bold text-sm transition-colors"><ChevronLeft size={20} className="mr-1" /> Volver al menú</button>
            <div className="mb-8 flex items-center justify-between">
               <div className="flex items-center group relative">
                    <div className="w-1 h-8 mr-3 rounded-full" style={{ backgroundColor: 'var(--color-secondary)' }}></div>
                    <h2 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>{documentsData[selectedCategory].title}</h2>
                    {userRole === 'admin' && <button onClick={() => handleEditCategory(selectedCategory)} className="ml-3 text-gray-300 hover:text-yellow-500 transition"><Pencil size={18}/></button>}
               </div>
               {userRole === 'admin' && <button onClick={() => handleAddDoc(selectedCategory)} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition flex items-center gap-2 text-sm shadow-md"><Plus size={16}/> Agregar</button>}
            </div>
            <div className="space-y-4">
              {documentsData[selectedCategory].docs.length > 0 ? documentsData[selectedCategory].docs.map((doc) => <DocumentCard key={doc.id} doc={doc} catId={selectedCategory} />) : <div className="text-center py-10 text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">No hay documentos.</div>}
            </div>
          </div>
        )}
      </div>
      
      {!selectedCategory && <div className="container mx-auto px-4 mt-16"><div className="w-full h-px bg-gray-200"></div></div>}
    </div>
  );
};