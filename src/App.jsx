import React, { useState, useEffect } from 'react';
import { GraduationCap, Users, BookOpen, CheckCircle } from 'lucide-react';

// Utilidades
import { db } from './utils/db';

// Componentes Globales
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LeadFormModal } from './components/LeadFormModal';
import { EmergencyModal } from './components/EmergencyModal';

// Vistas
import { LoginScreen } from './views/LoginScreen';
import { AcademicOffer } from './views/AcademicOffer';
import { StudentPlatforms } from './views/StudentPlatforms';
import { SomosISTEPS } from './views/SomosISTEPS';
import { Publicaciones } from './views/Publicaciones';
import { Blogs } from './views/Blogs';
import { Noticias } from './views/Noticias';
import { Contacto } from './views/Contacto';
import { Autoridades } from './views/Autoridades';
import { MesaTecnica } from './views/MesaTecnica';
import { Transparencia } from './views/Transparencia';
import { CareerDetail } from './views/CareerDetail';
import { AdminPanel } from './views/AdminPanel';
import { UserProfile } from './views/UserProfile'; 

// Configuración por defecto (Claro)
const defaultTheme = {
  primary: '#407978',
  secondary: '#608045',
  background: '#F8F5E6',
  accent: '#CA6C4E',
  yellow: '#EAA638'
};

// Configuración Oscura
const darkTheme = {
  primary: '#4fd1c5', // Teal más brillante para fondo oscuro
  secondary: '#9ae6b4',
  background: '#1a202c', // Gris muy oscuro (Casi negro)
  accent: '#fbd38d',
  yellow: '#f6e05e'
};

export default function App() {
  const [view, setView] = useState('home'); 
  const [userType, setUserType] = useState(null); 
  
  // Auth State
  const [userRole, setUserRole] = useState(localStorage.getItem('user_role') || null);
  const [userEmail, setUserEmail] = useState(localStorage.getItem('user_email') || null); 

  const [isModalOpen, setIsModalOpen] = useState(true);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [viewCounts, setViewCounts] = useState({});

  // Tema y Modal Emergencia
  const [customTheme, setCustomTheme] = useState(defaultTheme);
  const [emergencyModal, setEmergencyModal] = useState({ isActive: false, title: "", message: "" });

  // Init
  useEffect(() => {
    // Cargar contadores locales
    const savedCounts = db.get('isteps_career_views') || {};
    setViewCounts(savedCounts);

    // Cargar Tema del Usuario si está logueado
    if (userEmail) {
        fetch(`http://localhost:3000/api/user/preferences/${userEmail}`)
            .then(res => res.json())
            .then(prefs => {
                if (prefs.tema === 'oscuro') setCustomTheme(darkTheme);
                else {
                    // Si no es oscuro, intentar cargar tema custom local o default
                    const savedTheme = localStorage.getItem('isteps_theme');
                    if (savedTheme) {
                        try { setCustomTheme(JSON.parse(savedTheme)); } catch (e) { console.error(e); }
                    } else {
                        setCustomTheme(defaultTheme);
                    }
                }
            })
            .catch(console.error);
    } else {
        // Si no hay usuario, cargar tema local
        const savedTheme = localStorage.getItem('isteps_theme');
        if (savedTheme) {
            try { setCustomTheme(JSON.parse(savedTheme)); } catch (e) { console.error(e); }
        }
    }
    
    // Cargar config de emergencia pública al iniciar
    fetch('http://localhost:3000/api/emergency-modal')
      .then(res => res.json())
      .then(data => setEmergencyModal(data))
      .catch(err => console.error(err));

  }, [userEmail]); // Re-ejecutar si cambia el usuario (login/logout)

  // --- HANDLERS TEMA ---
  const handleSaveTheme = (newTheme) => {
    setCustomTheme(newTheme);
    localStorage.setItem('isteps_theme', JSON.stringify(newTheme));
    alert("¡Diseño actualizado!");
    setView('home'); 
  };

  const handleResetTheme = () => {
    setCustomTheme(defaultTheme);
    localStorage.removeItem('isteps_theme');
    return defaultTheme;
  };

  // Función para aplicar modo oscuro/claro desde el perfil
  const toggleDarkMode = (isDark) => {
      setCustomTheme(isDark ? darkTheme : defaultTheme);
  };

  // --- AUTH HANDLERS ---
  const handleLogout = () => {
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_email');
    setUserRole(null);
    setUserEmail(null);
    setCustomTheme(defaultTheme); // Resetear tema al salir
    setView('home');
    alert('Sesión cerrada.');
  };

  const handleUserTypeSelect = (type) => {
    if (type === 'student') {
      setIsModalOpen(false);
      setView('login');
    } else {
      setUserType('new');
      setIsModalOpen(false);
      setView('oferta'); 
    }
  };

  // Handler Login
  const handleLoginSuccess = (userData) => {
    const role = userData.role || 'student';
    const email = userData.email;

    setUserRole(role);
    setUserEmail(email);
    
    localStorage.setItem('user_role', role);
    localStorage.setItem('user_email', email);
    
    setIsModalOpen(false);

    if (role === 'admin') {
      setView('secret_admin_panel');
    } else {
      setView('platforms');
    }
  };

  // --- CAREER HANDLERS ---
  const handleCareerClick = (career) => {
    setSelectedCareer(career);
    
    // TRACKING DE EVENTO AL BACKEND
    db.trackEvent('view_career', '/oferta', career.title);

    setShowLeadForm(true);
  };

  const handleLeadSubmit = (data) => {
    const currentLeads = db.get('isteps_leads') || [];
    const newLead = { ...data, careerInterested: selectedCareer.title, date: new Date().toISOString() };
    db.save('isteps_leads', [...currentLeads, newLead]);

    // Actualizamos contador local
    const currentCounts = db.get('isteps_career_views') || {};
    const newCount = (currentCounts[selectedCareer.id] || 0) + 1;
    const updatedCounts = { ...currentCounts, [selectedCareer.id]: newCount };
    db.save('isteps_career_views', updatedCounts);
    setViewCounts(updatedCounts);
    
    db.trackEvent('lead_submitted', '/lead-form', selectedCareer.title);

    setShowLeadForm(false);
    setView('career_detail'); 
  };

  // --- ESTILOS DINÁMICOS ---
  const appStyles = {
    '--color-primary': customTheme.primary,
    '--color-secondary': customTheme.secondary,
    '--color-bg': customTheme.background,
    '--color-accent': customTheme.accent,
    '--color-yellow': customTheme.yellow || '#EAA638',
  };

  // --- ROUTER ---
  const renderCurrentView = () => {
    switch(view) {
      case 'secret_admin_panel': 
        return (
          <AdminPanel 
            currentTheme={customTheme} 
            onSave={handleSaveTheme} 
            onClose={() => setView('home')}
            onReset={handleResetTheme}
            onLogout={handleLogout}
            onModalUpdate={(newConfig) => setEmergencyModal(newConfig)}
            emergencyModal={emergencyModal}
          />
        );

      case 'home': return <SomosISTEPS userRole={userRole} />;
      case 'somos': return <SomosISTEPS userRole={userRole} />;
      
      case 'autoridades': return <Autoridades userRole={userRole} />;
      case 'mesa_tecnica': return <MesaTecnica userRole={userRole} />;
      case 'transparencia': return <Transparencia userRole={userRole} />;
      
      case 'oferta': 
        return <AcademicOffer onSelectCareer={handleCareerClick} viewCounts={viewCounts} userRole={userRole} />;
      
      case 'career_detail': 
        return (
          <CareerDetail 
            career={selectedCareer} 
            viewCounts={viewCounts} 
            onBack={() => setView('oferta')}
            onRegister={() => alert("Redirigiendo al sistema de matriculación...")}
          />
        );

      case 'publicaciones': return <Publicaciones userRole={userRole} />;
      case 'blogs': return <Blogs userRole={userRole} />;
      case 'noticias': return <Noticias userRole={userRole} />;
      case 'contacto': return <Contacto />;
      
      case 'platforms': return <StudentPlatforms userRole={userRole} />;
      
      // [MODIFICADO] Pasamos la función toggleDarkMode al perfil
      case 'perfil': return <UserProfile userEmail={userEmail} onThemeChange={toggleDarkMode} />;
      
      default: return <SomosISTEPS userRole={userRole} />;
    }
  };

  return (
    <div style={appStyles} className="font-sans text-[#2C3E50] bg-[var(--color-bg)] min-h-screen flex flex-col transition-colors duration-500">
      
      {/* MODAL BIENVENIDA */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#2C3E50]/95 to-[var(--color-primary)]/90"></div>
            <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" className="w-full h-full object-cover grayscale opacity-20 mix-blend-overlay" alt="Background" />
          </div>
          <div className="relative z-10 w-full max-w-5xl animate-fade-in-up">
            <div className="text-center text-white mb-12">
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-2 drop-shadow-xl">ISTEPS</h1>
              <p className="text-xl md:text-2xl font-light text-gray-300 tracking-wide">Instituto Superior Tecnológico</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-12">
              
              <button onClick={() => handleUserTypeSelect('student')} className="group relative bg-white hover:bg-[#F8F5E6] p-10 rounded-3xl transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl text-left overflow-hidden border-b-8 border-[var(--color-primary)]">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-125">
                    <GraduationCap size={150} color={customTheme.primary} />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center mb-6 text-[var(--color-primary)]"><Users size={24} /></div>
                  <h3 className="text-3xl font-black mb-3 text-gray-800 transition">Soy ISTEPS</h3>
                  <p className="text-gray-500 mb-8 font-medium">Ingresa a tus aulas virtuales, revisa notas y gestiona tus trámites.</p>
                  <span className="inline-flex items-center font-bold text-[var(--color-primary)] border-b-2 border-transparent group-hover:border-[var(--color-primary)] transition-all pb-1">Ir a mi portal</span>
                </div>
              </button>

              <button onClick={() => handleUserTypeSelect('new')} className="group relative bg-gradient-to-br from-[var(--color-primary)] to-[#2C3E50] p-10 rounded-3xl transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-900/50 text-left overflow-hidden border-b-8 border-[#608045]">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-125"><BookOpen size={150} color="white" /></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6 text-white"><CheckCircle size={24} /></div>
                  <h3 className="text-3xl font-black mb-3 text-white">Estoy interesado</h3>
                  <p className="text-teal-100 mb-8 font-medium">Conoce nuestra oferta académica y forma parte del cambio.</p>
                  <span className="inline-flex items-center font-bold text-white border-b-2 border-transparent group-hover:border-white transition-all pb-1">Ver Carreras</span>
                </div>
              </button>

            </div>
          </div>
        </div>
      )}

      {/* MODAL EMERGENCIA PÚBLICO */}
      {userRole !== 'admin' && userRole !== null && emergencyModal.isActive && (
          <EmergencyModal 
              config={emergencyModal} 
              onClose={() => setEmergencyModal({...emergencyModal, isActive: false})} 
          />
      )}

      {/* HEADER & MAIN */}
      {!isModalOpen && view !== 'login' && view !== 'secret_admin_panel' && (
        <>
          <Header setView={setView} currentView={view} userRole={userRole} resetFlow={() => setIsModalOpen(true)} />
          <main className="flex-grow transition-colors duration-500">{renderCurrentView()}</main>
          <Footer onSecretTrigger={() => setView('secret_admin_panel')} />
        </>
      )}

      {/* PANTALLA COMPLETA */}
      {!isModalOpen && (view === 'login' || view === 'secret_admin_panel') && (
        <main className="flex-grow">
            {view === 'login' 
              ? <LoginScreen onLoginSuccess={handleLoginSuccess} onBack={() => setIsModalOpen(true)} />
              : renderCurrentView() 
            }
        </main>
      )}
      
      <LeadFormModal isOpen={showLeadForm} onClose={() => setShowLeadForm(false)} onSubmit={handleLeadSubmit} careerTitle={selectedCareer?.title} />
    </div>
  );
}