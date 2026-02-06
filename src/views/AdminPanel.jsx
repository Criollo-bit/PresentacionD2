import React, { useState, useEffect } from 'react';
import { X, Save, RotateCcw, LogOut, Layout, AlertTriangle, MessageSquare, Upload, Image as ImageIcon, BarChart2, TrendingUp, Users, Eye, PieChart as PieChartIcon, Activity, Calendar, FileText, Download, CheckCircle, Clock, Shield, Lock } from 'lucide-react';

export const AdminPanel = ({ currentTheme, onSave, onClose, onReset, onLogout, onModalUpdate, emergencyModal }) => {
  // --- ESTADO NAVEGACIÓN ---
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'reports' | 'security'

  // --- ESTADOS GENERALES ---
  const [theme, setTheme] = useState(currentTheme);
  const [modalConfig, setModalConfig] = useState(emergencyModal);
  const [studentMsg, setStudentMsg] = useState({ isActive: false, title: '', message: '', image: null });

  // --- ESTADOS DASHBOARD ---
  const [stats, setStats] = useState({ total_visits: 0, top_careers: [], roles_activity: [], trend: { labels: [], data: [] } });
  const [chartType, setChartType] = useState('barras'); 
  const [filter, setFilter] = useState('7d'); 

  // --- ESTADOS REPORTES ---
  const [reports, setReports] = useState([]);
  const [newReport, setNewReport] = useState({ tipo: 'visitas', formato: 'csv', fechaInicio: '', fechaFin: '', periodFilter: '7d' });
  const [generating, setGenerating] = useState(false);

  // --- [NUEVO] ESTADOS AUDITORÍA ---
  const [auditLogs, setAuditLogs] = useState([]);

  // --- CARGA DE DATOS INICIAL ---
  useEffect(() => {
    fetch('http://localhost:3000/api/student-message').then(res=>res.json()).then(setStudentMsg).catch(console.error);
    loadReports();
    loadAuditLogs();
  }, []);

  // Recarga Stats (Dashboard)
  useEffect(() => {
    if (activeTab === 'dashboard') {
        fetch(`http://localhost:3000/api/analytics/stats?period=${filter}`)
            .then(res => res.json()).then(setStats).catch(console.error);
    }
    // Recarga Logs (Seguridad)
    if (activeTab === 'security') {
        loadAuditLogs();
    }
  }, [filter, activeTab]);

  const loadReports = () => fetch('http://localhost:3000/api/reports').then(res=>res.json()).then(setReports).catch(console.error);
  const loadAuditLogs = () => fetch('http://localhost:3000/api/audit-logs').then(res=>res.json()).then(setAuditLogs).catch(console.error);

  // --- HANDLERS GENERALES ---
  const handleColorChange = (e) => setTheme({ ...theme, [e.target.name]: e.target.value });
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setStudentMsg({ ...studentMsg, image: reader.result });
      reader.readAsDataURL(file);
    }
  };
  const handleSaveAll = () => {
    onSave(theme); onModalUpdate(modalConfig);
    fetch('http://localhost:3000/api/student-message', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(studentMsg) })
    .then(res => res.json()).then(() => { alert('¡Guardado!'); loadAuditLogs(); }).catch(() => alert('Error'));
  };

  // --- HANDLER GENERAR REPORTE ---
  const handleGenerateReport = () => {
    setGenerating(true);
    fetch('http://localhost:3000/api/reports/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newReport)
    })
    .then(res => res.json())
    .then(() => {
        setGenerating(false);
        setTimeout(() => { loadReports(); loadAuditLogs(); }, 2500); 
        loadReports(); 
    })
    .catch(() => setGenerating(false));
  };

  // --- LÓGICA VISUAL GRÁFICOS ---
  const maxVisits = stats.top_careers.length > 0 ? Math.max(...stats.top_careers.map(c => parseInt(c.visitas))) : 1;
  const maxTrend = stats.trend?.data?.length > 0 ? Math.max(...stats.trend.data) : 1;
  const getConicGradient = () => {
    if (!stats.roles_activity.length) return 'conic-gradient(#374151 0% 100%)';
    let gradient = 'conic-gradient('; let currentDeg = 0;
    const total = stats.roles_activity.reduce((acc, curr) => acc + parseInt(curr.count), 0);
    const colors = ['#14b8a6', '#f59e0b', '#3b82f6', '#ef4444']; 
    stats.roles_activity.forEach((role, index) => {
        const val = parseInt(role.count); const deg = (val / total) * 360;
        gradient += `${colors[index % colors.length]} ${currentDeg}deg ${currentDeg + deg}deg, `; currentDeg += deg;
    });
    return gradient.slice(0, -2) + ')';
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900 text-white overflow-y-auto animate-fade-in-up">
      
      {/* HEADER */}
      <div className="bg-gray-800 p-6 shadow-xl border-b border-gray-700 sticky top-0 z-10 flex justify-between items-center">
        <div className="flex items-center gap-8">
           <div>
             <h2 className="text-2xl font-black text-white flex items-center gap-2"><Layout className="text-teal-400" /> Panel de Control</h2>
             <p className="text-gray-400 text-sm">Configuración global del sistema ISTEPS</p>
           </div>
           
           {/* [NUEVO] NAVEGACIÓN TABS */}
           <div className="hidden md:flex bg-gray-900 rounded-lg p-1 gap-1">
              <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 transition ${activeTab === 'dashboard' ? 'bg-teal-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
                 <BarChart2 size={16}/> Dashboard
              </button>
              <button onClick={() => setActiveTab('reports')} className={`px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 transition ${activeTab === 'reports' ? 'bg-teal-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
                 <FileText size={16}/> Reportes
              </button>
              <button onClick={() => setActiveTab('security')} className={`px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 transition ${activeTab === 'security' ? 'bg-teal-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
                 <Shield size={16}/> Seguridad
              </button>
           </div>
        </div>

        <div className="flex gap-4">
            <button onClick={onLogout} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-bold transition text-sm"><LogOut size={18} /> Salir</button>
            <button onClick={onClose} className="bg-gray-700 hover:bg-gray-600 p-2 rounded-full transition"><X size={24} /></button>
        </div>
      </div>

      <div className="container mx-auto p-8 max-w-6xl space-y-8">

        {/* ----------------------------------------------------- */}
        {/* VISTA 1: DASHBOARD */}
        {/* ----------------------------------------------------- */}
        {activeTab === 'dashboard' && (
            <>
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 relative overflow-hidden">
                        <div className="absolute right-0 top-0 p-4 opacity-10"><Eye size={100} /></div>
                        <h3 className="text-gray-400 text-sm font-bold uppercase mb-2">Visitas ({filter})</h3>
                        <p className="text-4xl font-black text-white animate-fade-in-up">{stats.total_visits}</p>
                        <div className="text-green-400 text-xs font-bold mt-2 flex items-center gap-1"><TrendingUp size={12}/> Actividad Reciente</div>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 relative overflow-hidden">
                        <div className="absolute right-0 top-0 p-4 opacity-10"><Users size={100} /></div>
                        <h3 className="text-gray-400 text-sm font-bold uppercase mb-2">Actividad por Rol</h3>
                        <div className="space-y-1">
                            {stats.roles_activity && stats.roles_activity.map((r, i) => (
                                <div key={i} className="flex justify-between text-sm"><span className="capitalize text-gray-300">{r.usuario_role}</span><span className="font-bold">{r.count}</span></div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 relative overflow-hidden">
                        <div className="absolute right-0 top-0 p-4 opacity-10"><BarChart2 size={100} /></div>
                        <h3 className="text-gray-400 text-sm font-bold uppercase mb-2">Top 3 Carreras</h3>
                        <ul className="space-y-2">
                            {stats.top_careers && stats.top_careers.slice(0,3).map((c, i) => (
                                <li key={i} className="flex justify-between text-sm border-b border-gray-700 pb-1 last:border-0"><span className="truncate w-32" title={c.carrera}>{c.carrera}</span><span className="font-mono text-yellow-400 font-bold">{c.visitas}</span></li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
                    <div className="bg-gray-700/30 p-4 border-b border-gray-700 flex flex-col xl:flex-row justify-between items-center gap-4">
                        <h4 className="font-bold text-gray-300 flex items-center gap-2 text-lg"><Activity size={20} className="text-teal-400"/> Visualización de Datos</h4>
                        <div className="flex flex-col md:flex-row gap-4 items-center">
                            <div className="flex bg-gray-900 rounded-lg p-1 gap-1">
                                {['24h', '7d', '30d', '1y'].map((f) => (
                                    <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded text-xs font-bold transition-all uppercase ${filter === f ? 'bg-gray-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>{f}</button>
                                ))}
                            </div>
                            <div className="w-px h-6 bg-gray-600 hidden md:block"></div>
                            <div className="flex bg-gray-900 rounded-lg p-1 gap-1">
                                <button onClick={() => setChartType('barras')} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${chartType === 'barras' ? 'bg-teal-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}><BarChart2 size={14} /> Oferta</button>
                                <button onClick={() => setChartType('dona')} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${chartType === 'dona' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}><PieChartIcon size={14} /> Roles</button>
                                <button onClick={() => setChartType('lineas')} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${chartType === 'lineas' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}><TrendingUp size={14} /> Tendencia</button>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 min-h-[350px] flex items-center justify-center bg-gray-800 transition-all duration-500">
                        {chartType === 'barras' && (
                            <div className="w-full space-y-4 animate-fade-in-up">
                                <h5 className="text-sm text-gray-400 font-bold mb-4 uppercase tracking-wider text-center">Carreras más visitadas</h5>
                                {stats.top_careers.length > 0 ? stats.top_careers.map((c, i) => (
                                    <div key={i} className="group">
                                        <div className="flex justify-between text-sm mb-1"><span className="font-medium text-gray-300 group-hover:text-teal-400 transition">{c.carrera}</span><span className="font-mono text-gray-400">{c.visitas} visitas</span></div>
                                        <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden"><div className="bg-teal-500 h-full rounded-full transition-all duration-1000 ease-out group-hover:bg-teal-400 relative" style={{ width: `${(parseInt(c.visitas) / maxVisits) * 100}%` }}></div></div>
                                    </div>
                                )) : <div className="text-center text-gray-500">Sin datos</div>}
                            </div>
                        )}
                        {chartType === 'dona' && (
                            <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full animate-fade-in-up">
                                <div className="relative w-48 h-48 rounded-full shadow-2xl transition-all duration-1000" style={{ background: getConicGradient() }}>
                                    <div className="absolute inset-0 m-auto w-32 h-32 bg-gray-800 rounded-full flex items-center justify-center">
                                        <div className="text-center"><span className="block text-2xl font-black text-white">{stats.roles_activity.reduce((acc, curr) => acc + parseInt(curr.count), 0)}</span><span className="text-[10px] text-gray-400 uppercase tracking-widest">Eventos</span></div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    {stats.roles_activity.map((r, i) => {
                                        const colors = ['bg-teal-500', 'bg-amber-500', 'bg-blue-500', 'bg-red-500'];
                                        return <div key={i} className="flex items-center gap-3"><div className={`w-3 h-3 rounded-full ${colors[i % colors.length]}`}></div><div className="flex flex-col"><span className="text-sm font-bold text-gray-200 capitalize">{r.usuario_role}</span><span className="text-xs text-gray-500">{r.count} acciones</span></div></div>
                                    })}
                                </div>
                            </div>
                        )}
                        {chartType === 'lineas' && (
                            <div className="w-full h-full flex flex-col animate-fade-in-up">
                                <h5 className="text-sm text-gray-400 font-bold mb-6 uppercase tracking-wider text-center flex items-center justify-center gap-2"><Calendar size={14}/> Tendencia de Visitas ({filter})</h5>
                                <div className="flex items-end justify-between gap-2 h-64 w-full px-2 border-b border-l border-gray-600 relative">
                                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">{[...Array(5)].map((_, i) => <div key={i} className="w-full h-px bg-gray-400"></div>)}</div>
                                    {stats.trend?.data?.length > 0 ? stats.trend.data.map((val, i) => (
                                        <div key={i} className="flex flex-col items-center justify-end h-full w-full group relative">
                                            <div className="w-1 md:w-3 bg-gradient-to-t from-purple-900 to-purple-500 rounded-t transition-all duration-500 group-hover:to-purple-300 relative z-10" style={{ height: `${(val / maxTrend) * 90}%` }}></div>
                                            <span className="text-[9px] md:text-[10px] text-gray-500 mt-2 truncate w-full text-center">{stats.trend.labels[i]}</span>
                                        </div>
                                    )) : <div className="w-full text-center text-gray-500 self-center">Cargando tendencia...</div>}
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                <section className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
                   <h3 className="text-xl font-bold mb-6 text-teal-400 flex items-center gap-2">🎨 Identidad Visual</h3>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div><label className="block text-xs uppercase font-bold text-gray-500 mb-2">Color Primario</label><div className="flex items-center gap-2 bg-gray-700 p-2 rounded-lg"><input type="color" name="primary" value={theme.primary} onChange={handleColorChange} className="bg-transparent border-none w-8 h-8 cursor-pointer" /><span className="font-mono text-sm">{theme.primary}</span></div></div>
                      <div><label className="block text-xs uppercase font-bold text-gray-500 mb-2">Color Secundario</label><div className="flex items-center gap-2 bg-gray-700 p-2 rounded-lg"><input type="color" name="secondary" value={theme.secondary} onChange={handleColorChange} className="bg-transparent border-none w-8 h-8 cursor-pointer" /><span className="font-mono text-sm">{theme.secondary}</span></div></div>
                      <div><label className="block text-xs uppercase font-bold text-gray-500 mb-2">Fondo</label><div className="flex items-center gap-2 bg-gray-700 p-2 rounded-lg"><input type="color" name="background" value={theme.background} onChange={handleColorChange} className="bg-transparent border-none w-8 h-8 cursor-pointer" /><span className="font-mono text-sm">{theme.background}</span></div></div>
                   </div>
                </section>

                <section className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
                    <h3 className="text-xl font-bold mb-6 text-yellow-400 flex items-center gap-2"><AlertTriangle /> Aviso de Emergencia (Público)</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 mb-4 p-4 bg-gray-700/50 rounded-lg">
                            <input type="checkbox" checked={modalConfig.isActive} onChange={(e) => setModalConfig({...modalConfig, isActive: e.target.checked})} className="w-5 h-5 accent-yellow-500" />
                            <label className="font-bold cursor-pointer" onClick={() => setModalConfig({...modalConfig, isActive: !modalConfig.isActive})}>Activar Modal en Pantalla de Inicio</label>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><label className="block text-xs text-gray-400 mb-1">Título</label><input type="text" value={modalConfig.title} onChange={(e) => setModalConfig({...modalConfig, title: e.target.value})} className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white outline-none" /></div>
                            <div><label className="block text-xs text-gray-400 mb-1">Mensaje</label><textarea value={modalConfig.message} onChange={(e) => setModalConfig({...modalConfig, message: e.target.value})} className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white outline-none resize-none" rows={1} /></div>
                        </div>
                    </div>
                </section>

                <section className="bg-gray-800 rounded-2xl p-8 border border-gray-700 relative overflow-hidden">
                    <h3 className="text-xl font-bold mb-6 text-blue-400 flex items-center gap-2"><MessageSquare /> Comunicado a Estudiantes (Privado)</h3>
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg w-fit">
                            <input type="checkbox" checked={studentMsg.isActive} onChange={(e) => setStudentMsg({...studentMsg, isActive: e.target.checked})} className="w-5 h-5 accent-blue-500 cursor-pointer" />
                            <label className="font-bold text-blue-100 cursor-pointer" onClick={() => setStudentMsg({...studentMsg, isActive: !studentMsg.isActive})}>Mostrar comunicado al iniciar sesión</label>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div><label className="block text-xs font-bold text-blue-300 mb-2 uppercase">Título</label><input type="text" value={studentMsg.title} onChange={(e) => setStudentMsg({...studentMsg, title: e.target.value})} className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white outline-none" /></div>
                                <div><label className="block text-xs font-bold text-blue-300 mb-2 uppercase">Mensaje</label><textarea value={studentMsg.message} onChange={(e) => setStudentMsg({...studentMsg, message: e.target.value})} className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white outline-none h-32 resize-none" /></div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-blue-300 mb-2 uppercase">Imagen Adjunta</label>
                                <div className="w-full h-48 bg-gray-700 border-2 border-dashed border-gray-500 rounded-xl flex items-center justify-center relative overflow-hidden group hover:border-blue-400 transition-colors">
                                    {studentMsg.image ? (
                                        <><img src={studentMsg.image} alt="Preview" className="w-full h-full object-cover" /><button onClick={() => setStudentMsg({...studentMsg, image: null})} className="absolute top-2 right-2 bg-red-500 p-1 rounded-full text-white shadow-lg"><X size={16} /></button></>
                                    ) : (<div className="text-center text-gray-400"><Upload className="mx-auto mb-2" /><span className="text-xs">Subir imagen</span></div>)}
                                    <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        )}

        {/* ----------------------------------------------------- */}
        {/* VISTA 2: REPORTES */}
        {/* ----------------------------------------------------- */}
        {activeTab === 'reports' && (
            <>
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-gray-800 rounded-2xl border border-gray-700 p-8 h-fit">
                        <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2"><FileText className="text-teal-400" /> Generar Nuevo Reporte</h3>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Tipo de Datos</label>
                                <select className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white outline-none focus:border-teal-500" value={newReport.tipo} onChange={(e) => setNewReport({...newReport, tipo: e.target.value})}>
                                    <option value="visitas">Registro de Visitas (Analytics)</option>
                                    <option value="usuarios">Listado de Usuarios y Roles</option>
                                    <option value="leads">Leads / Interesados</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Periodo</label>
                                <div className="flex bg-gray-900 rounded-lg p-1 gap-1 mb-4">
                                    {['24h', '7d', '30d', '1y'].map((f) => (
                                        <button key={f} onClick={() => setNewReport({...newReport, periodFilter: f, fechaInicio: '', fechaFin: ''})} className={`flex-1 px-3 py-2 rounded text-xs font-bold transition-all uppercase ${newReport.periodFilter === f ? 'bg-gray-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>{f}</button>
                                    ))}
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="block text-[10px] text-gray-500 mb-1">O Personalizado (Inicio)</label><input type="date" className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-white text-sm outline-none" value={newReport.fechaInicio} onChange={(e) => setNewReport({...newReport, fechaInicio: e.target.value, periodFilter: null})} /></div>
                                    <div><label className="block text-[10px] text-gray-500 mb-1">Fin</label><input type="date" className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-white text-sm outline-none" value={newReport.fechaFin} onChange={(e) => setNewReport({...newReport, fechaFin: e.target.value, periodFilter: null})} /></div>
                                </div>
                            </div>
                            <div className="pt-2">
                                <button onClick={handleGenerateReport} disabled={generating} className={`w-full py-4 rounded-xl font-bold text-lg flex justify-center items-center gap-2 transition ${generating ? 'bg-gray-600 cursor-not-allowed' : 'bg-teal-500 hover:bg-teal-400 text-gray-900 shadow-lg'}`}>{generating ? <><Activity className="animate-spin"/> Generando...</> : <><Download size={20}/> Solicitar Reporte</>}</button>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-800 rounded-2xl border border-gray-700 p-8">
                        <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2"><Clock className="text-blue-400" /> Historial de Descargas</h3>
                        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                            {reports.length === 0 ? <div className="text-center text-gray-500 py-10 italic">No hay reportes generados.</div> : reports.map((rep) => (
                                <div key={rep.id} className="bg-gray-700/30 p-4 rounded-xl border border-gray-700 flex justify-between items-center group hover:bg-gray-700/50 transition">
                                    <div><h4 className="font-bold text-sm text-gray-200">{rep.nombre}</h4><div className="flex items-center gap-2 mt-1"><span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold ${rep.estado === 'completado' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{rep.estado}</span><span className="text-xs text-gray-500">{new Date(rep.creado_en).toLocaleDateString()}</span></div></div>
                                    {rep.estado === 'completado' && rep.url_descarga && (<a href={rep.url_descarga} download={rep.nombre} className="bg-gray-800 p-2 rounded-lg hover:bg-teal-500 hover:text-white text-teal-400 transition" title="Descargar Archivo"><Download size={20} /></a>)}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </>
        )}

        {/* ----------------------------------------------------- */}
        {/* [NUEVO] VISTA 3: AUDITORÍA Y SEGURIDAD */}
        {/* ----------------------------------------------------- */}
        {activeTab === 'security' && (
            <section className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
                <div className="p-8 border-b border-gray-700 bg-gray-750 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2"><Shield className="text-purple-400" /> Registro de Auditoría (Audit Logs)</h3>
                    <button onClick={loadAuditLogs} className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-white transition">Refrescar</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-gray-900/50 text-gray-200 uppercase font-bold text-xs">
                            <tr>
                                <th className="px-6 py-4">Fecha / Hora</th>
                                <th className="px-6 py-4">Usuario</th>
                                <th className="px-6 py-4">Acción</th>
                                <th className="px-6 py-4">Detalle</th>
                                <th className="px-6 py-4">IP Origen</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {auditLogs.length === 0 ? (
                                <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500 italic">No hay registros de auditoría aún.</td></tr>
                            ) : (
                                auditLogs.map((log) => (
                                    <tr key={log.id} className="hover:bg-gray-700/30 transition">
                                        <td className="px-6 py-4 whitespace-nowrap">{new Date(log.creado_en).toLocaleString()}</td>
                                        <td className="px-6 py-4 font-medium text-white">{log.usuario_email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                                                log.accion.includes('LOGIN') ? 'bg-green-500/20 text-green-400' : 
                                                log.accion.includes('UPDATE') ? 'bg-blue-500/20 text-blue-400' :
                                                log.accion.includes('FAILED') ? 'bg-red-500/20 text-red-400' :
                                                'bg-purple-500/20 text-purple-400'
                                            }`}>
                                                {log.accion}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-300 max-w-xs truncate" title={log.detalle}>{log.detalle}</td>
                                        <td className="px-6 py-4 font-mono text-xs">{log.ip_origen}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        )}

        {/* Footer Actions (Solo Dashboard) */}
        {activeTab === 'dashboard' && (
            <div className="flex justify-end gap-4 pt-8 border-t border-gray-700 pb-12">
               <button onClick={() => { const def = onReset(); setTheme(def); }} className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-gray-400 hover:text-white hover:bg-gray-700 transition"><RotateCcw size={20} /> Restaurar Tema</button>
               <button onClick={handleSaveAll} className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold bg-teal-500 hover:bg-teal-400 text-gray-900 shadow-lg transform hover:-translate-y-1 transition text-lg"><Save size={20} /> Guardar Todo</button>
            </div>
        )}

      </div>
    </div>
  );
};