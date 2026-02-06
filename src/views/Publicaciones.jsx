import React, { useState } from 'react';
import { Search, FileText, Calendar, Pencil, Trash2, Plus, X, Save, Upload, Image as ImageIcon, Download } from 'lucide-react';

export const Publicaciones = ({ userRole }) => {
  const [publications, setPublications] = useState([
    { id: 1, title: "Revista Economía Social Vol. 4", date: "Abril 2024", cat: "Investigación", cover: null },
    { id: 2, title: "Manual de Cooperativismo", date: "Enero 2024", cat: "Guía Didáctica", cover: null },
    { id: 3, title: "Informe de Rendición de Cuentas 2023", date: "Marzo 2024", cat: "Institucional", cover: null },
    { id: 4, title: "Boletín Estadístico Semestral", date: "Dic 2023", cat: "Estadística", cover: null },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'Investigación': return 'bg-blue-100 text-blue-800';
      case 'Guía Didáctica': return 'bg-green-100 text-green-800';
      case 'Institucional': return 'bg-orange-100 text-orange-800';
      case 'Estadística': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddNew = () => setEditingItem({ id: Date.now(), title: '', date: new Date().toLocaleDateString(), cat: 'Investigación', cover: null, mode: 'add' });
  const handleEdit = (pub) => setEditingItem({ ...pub, mode: 'edit' });
  const handleDelete = (id) => { if(window.confirm("¿Eliminar?")) setPublications(publications.filter(p => p.id !== id)); };
  const handleFileUpload = (e) => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onloadend = () => setEditingItem({ ...editingItem, cover: r.result }); r.readAsDataURL(f); } };
  
  const handleSave = () => {
    if (editingItem.mode === 'add') {
        const { mode, ...newItem } = editingItem;
        setPublications([newItem, ...publications]);
    } else {
        setPublications(publications.map(p => p.id === editingItem.id ? editingItem : p));
    }
    setEditingItem(null);
  };

  const filteredPubs = publications.filter(pub => pub.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-12 animate-fade-in-up relative transition-colors duration-500">
      
      {/* MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up text-gray-800">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Pencil size={18}/> {editingItem.mode === 'add' ? 'Nueva Publicación' : 'Editar Publicación'}</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-center">
                  <div className="w-full h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center relative group overflow-hidden">
                      {editingItem.cover ? <img src={editingItem.cover} className="w-full h-full object-cover" alt="Cover" /> : <div className="text-center text-gray-400"><ImageIcon className="mx-auto mb-1"/><span className="text-xs">Subir Portada</span></div>}
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={handleFileUpload} />
                  </div>
              </div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><input type="text" value={editingItem.title} onChange={e => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
              <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Fecha</label><input type="text" value={editingItem.date} onChange={e => setEditingItem({...editingItem, date: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Categoría</label><select value={editingItem.cat} onChange={e => setEditingItem({...editingItem, cat: e.target.value})} className="w-full border p-2 rounded text-sm bg-white"><option>Investigación</option><option>Guía Didáctica</option><option>Institucional</option><option>Estadística</option></select></div>
              </div>
              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg"><Save size={20} /> Guardar</button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200/20 pb-4">
          <div>
            <h2 className="text-3xl font-black" style={{ color: 'var(--color-primary)' }}>Publicaciones</h2>
            <p className="text-gray-500 mt-2">Repositorio digital de conocimiento y transparencia.</p>
          </div>
          <div className="mt-4 md:mt-0 w-full md:w-auto flex items-center gap-3">
            <div className="relative flex-grow md:flex-grow-0">
                <input type="text" placeholder="Buscar documento..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none text-sm transition-colors focus:border-[var(--color-primary)] text-gray-800" />
                <Search size={16} className="absolute left-3 top-3 text-gray-400" />
            </div>
            {userRole === 'admin' && <button onClick={handleAddNew} className="bg-green-600 text-white p-2 rounded-full shadow hover:bg-green-700 transition"><Plus size={20} /></button>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPubs.length > 0 ? filteredPubs.map((pub) => (
              <div key={pub.id} className="bg-[var(--color-bg)] rounded-lg shadow hover:shadow-lg transition duration-300 flex flex-col h-full border border-gray-200/20 group relative overflow-hidden">
                {userRole === 'admin' && (
                    <div className="absolute top-2 right-2 z-20 flex gap-2">
                        <button onClick={() => handleEdit(pub)} className="bg-yellow-400 p-1.5 rounded-full text-white shadow hover:scale-110"><Pencil size={14}/></button>
                        <button onClick={() => handleDelete(pub.id)} className="bg-red-500 p-1.5 rounded-full text-white shadow hover:scale-110"><Trash2 size={14}/></button>
                    </div>
                )}
                <div className="h-48 bg-gray-200 w-full rounded-t-lg relative overflow-hidden flex items-center justify-center">
                    {pub.cover ? <img src={pub.cover} alt={pub.title} className="w-full h-full object-cover" /> : <FileText size={48} className="text-gray-300"/>}
                    <div className="absolute inset-0 bg-gray-800/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"><button className="bg-white text-gray-800 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wide hover:bg-gray-100">Descargar PDF</button></div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                    <span className={`self-start text-[10px] font-bold uppercase px-2 py-1 rounded mb-3 ${getCategoryColor(pub.cat)}`}>{pub.cat}</span>
                    <h3 className="font-bold text-lg mb-2 leading-tight flex-grow cursor-pointer transition-colors" style={{ color: 'var(--color-primary)' }}>{pub.title}</h3>
                    <div className="text-xs text-gray-400 flex items-center mt-4 pt-4 border-t border-gray-100/10"><Calendar size={12} className="mr-1" /> {pub.date}</div>
                </div>
              </div>
          )) : <div className="col-span-full text-center py-10 text-gray-400">No se encontraron publicaciones.</div>}
        </div>
      </div>
    </div>
  );
};