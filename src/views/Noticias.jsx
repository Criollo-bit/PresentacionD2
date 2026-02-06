import React, { useState } from 'react';
import { Pencil, Trash2, Plus, X, Save, Upload, Image as ImageIcon, Calendar } from 'lucide-react';

export const Noticias = ({ userRole }) => {
  const [newsList, setNewsList] = useState([
    { id: 1, title: "Graduación de la 5ta Promoción", date: "15 Nov 2024", excerpt: "Celebramos el éxito de 150 nuevos profesionales...", image: null, isFeatured: true },
    { id: 2, title: "Firma de Convenio", date: "12 Nov 2024", excerpt: "Fortalecemos lazos...", image: null, isFeatured: false },
    { id: 3, title: "Inicio de Matrículas", date: "05 Nov 2024", excerpt: "Todo lo que necesitas saber...", image: null, isFeatured: false },
    { id: 4, title: "Estudiantes presentan proyectos", date: "28 Oct 2024", excerpt: "La feria de ciencias...", image: null, isFeatured: false },
  ]);

  const [editingItem, setEditingItem] = useState(null);
  const featuredNews = newsList.find(n => n.isFeatured) || newsList[0];
  const sideNews = newsList.filter(n => n.id !== featuredNews.id);

  const handleAddNew = () => setEditingItem({ id: Date.now(), title: '', date: new Date().toLocaleDateString(), excerpt: '', image: null, isFeatured: false, mode: 'add' });
  const handleEdit = (item) => setEditingItem({ ...item, mode: 'edit' });
  const handleDelete = (id) => { if(window.confirm("¿Eliminar?")) setNewsList(newsList.filter(n => n.id !== id)); };
  const handleFileUpload = (e) => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onloadend = () => setEditingItem({ ...editingItem, image: r.result }); r.readAsDataURL(f); } };
  const handleSave = () => {
    let updatedList = editingItem.isFeatured ? newsList.map(n => ({ ...n, isFeatured: false })) : [...newsList];
    if (editingItem.mode === 'add') updatedList = [{ ...editingItem, mode: undefined }, ...updatedList];
    else updatedList = updatedList.map(n => n.id === editingItem.id ? { ...editingItem, mode: undefined } : n);
    setNewsList(updatedList);
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-12 animate-fade-in-up relative transition-colors duration-500">
      
      {/* MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up text-gray-800">
            <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><Pencil size={18}/> {editingItem.mode === 'add' ? 'Nueva Noticia' : 'Editar Noticia'}</h3>
              <button onClick={() => setEditingItem(null)} className="hover:text-red-400"><X /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="w-full h-40 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center relative group overflow-hidden">
                  {editingItem.image ? <img src={editingItem.image} className="w-full h-full object-cover" alt="Preview" /> : <ImageIcon className="text-gray-400"/>}
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={handleFileUpload} />
              </div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Título</label><input type="text" value={editingItem.title} onChange={e => setEditingItem({...editingItem, title: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
              <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-xs font-bold text-gray-500 uppercase">Fecha</label><input type="text" value={editingItem.date} onChange={e => setEditingItem({...editingItem, date: e.target.value})} className="w-full border p-2 rounded text-sm"/></div>
                  <div className="flex items-center"><label className="flex items-center cursor-pointer gap-2 mt-4"><input type="checkbox" checked={editingItem.isFeatured} onChange={e => setEditingItem({...editingItem, isFeatured: e.target.checked})} className="w-5 h-5 text-teal-600 rounded"/> <span className="text-sm font-bold text-gray-700">¿Destacada?</span></label></div>
              </div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Resumen</label><textarea rows={3} value={editingItem.excerpt} onChange={e => setEditingItem({...editingItem, excerpt: e.target.value})} className="w-full border p-2 rounded text-sm resize-none"/></div>
              <button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 mt-4 shadow-lg"><Save size={20} /> Guardar</button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-black uppercase tracking-wide" style={{ color: 'var(--color-primary)' }}>Actualidad Institucional</h2>
            {userRole === 'admin' && <button onClick={handleAddNew} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition flex items-center gap-2 shadow-md"><Plus size={18}/> Nueva Noticia</button>}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* DESTACADA */}
          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer h-96">
            {userRole === 'admin' && <div className="absolute top-4 right-4 z-20 flex gap-2"><button onClick={(e) => { e.stopPropagation(); handleEdit(featuredNews); }} className="bg-yellow-400 p-2 rounded-full text-white shadow hover:scale-110"><Pencil size={18}/></button></div>}
            {featuredNews.image ? <img src={featuredNews.image} alt="Destacada" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <div className="absolute inset-0 bg-gray-800 flex items-center justify-center"><ImageIcon size={64} className="text-gray-600"/></div>}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white w-full">
              <span className="text-white text-xs font-bold px-3 py-1 rounded mb-3 inline-block shadow-sm" style={{ backgroundColor: 'var(--color-secondary)' }}>Destacado</span>
              <h3 className="text-2xl md:text-3xl font-bold mb-2 transition-colors line-clamp-2 hover:text-[var(--color-secondary)]">{featuredNews.title}</h3>
              <p className="text-gray-300 line-clamp-2 max-w-xl text-sm md:text-base">{featuredNews.excerpt}</p>
              <div className="mt-4 flex items-center text-xs text-gray-400"><Calendar size={12} className="mr-1"/> {featuredNews.date}</div>
            </div>
          </div>

          {/* LATERAL */}
          <div className="flex flex-col space-y-6 h-96 overflow-y-auto pr-2 custom-scrollbar">
            {sideNews.map((item) => (
              <div key={item.id} className="flex gap-4 group cursor-pointer relative bg-[var(--color-bg)] p-2 rounded-lg hover:bg-gray-100/10 transition border border-transparent hover:border-gray-200/20">
                {userRole === 'admin' && <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition flex gap-1 bg-white/80 p-1 rounded-full shadow-sm"><button onClick={(e) => { e.stopPropagation(); handleEdit(item); }} className="text-yellow-500 hover:text-yellow-600"><Pencil size={14}/></button><button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }} className="text-red-500 hover:text-red-600"><Trash2 size={14}/></button></div>}
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">{item.image ? <img src={item.image} alt="Thumb" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon size={24}/></div>}</div>
                <div>
                  <span className="text-xs font-bold block mb-1" style={{ color: 'var(--color-primary)' }}>{item.date}</span>
                  <h4 className="font-bold text-sm leading-snug mb-1 transition-colors group-hover:opacity-80 line-clamp-2" style={{ color: 'var(--color-primary)' }}>{item.title}</h4>
                  <p className="text-xs text-gray-500 line-clamp-2">{item.excerpt}</p>
                </div>
              </div>
            ))}
            <button className="mt-auto w-full py-3 border-2 font-bold rounded-lg transition-all hover:text-white text-sm uppercase tracking-wider" style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }} onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--color-primary)'; e.target.style.color = 'white'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--color-primary)'; }}>Ver Archivo de Noticias</button>
          </div>
        </div>
      </div>
    </div>
  );
};