import React, { useState, useEffect } from 'react';
import { Menu, ChevronDown, X, User, LogOut, Settings, LayoutDashboard } from 'lucide-react';
import { NotificationDropdown } from './NotificationDropdown'; 

export const Header = ({ setView, currentView, userRole, resetFlow }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_email');
    window.location.reload();
  };

  const navItemClass = (viewName) => `
    group flex items-center text-[13px] font-bold uppercase tracking-wide cursor-pointer transition-colors duration-200 relative h-full flex items-center
    ${currentView === viewName || (viewName === 'publicaciones_root' && (currentView === 'publicaciones' || currentView === 'blogs')) 
      ? 'text-[var(--color-secondary)]' 
      : 'text-[var(--color-primary)] hover:opacity-80'}
  `;

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-[var(--color-bg)] shadow-md py-2' : 'bg-[var(--color-bg)] py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center relative">
        
        {/* LOGOTIPO */}
        <div className="flex items-center space-x-3 cursor-pointer group" onClick={resetFlow}>
          <div className="flex flex-col transform group-hover:scale-105 transition-transform duration-300">
             <div className="flex space-x-0.5 mb-0.5">
                <div className="w-2.5 h-2.5 bg-[var(--color-primary)] rounded-[1px]"></div>
                <div className="w-2.5 h-2.5 bg-[var(--color-primary)] rounded-[1px]"></div>
                <div className="w-2.5 h-2.5 bg-[var(--color-accent)] rounded-[1px]"></div>
             </div>
             <div className="w-full h-2.5 bg-[var(--color-secondary)] rounded-[1px] mb-0.5"></div>
             <div className="flex space-x-0.5">
                <div className="w-2.5 h-2.5 bg-[var(--color-accent)] rounded-[1px]"></div>
                <div className="w-2.5 h-2.5 bg-[var(--color-accent)] rounded-[1px]"></div>
                <div className="w-2.5 h-2.5 bg-[var(--color-primary)] rounded-[1px]"></div>
             </div>
          </div>
          <div className={`font-black leading-none ${isScrolled ? 'text-xs' : 'text-sm'}`} style={{ color: 'var(--color-primary)' }}>
            <span className="block tracking-tight text-current">INSTITUTO SUPERIOR</span>
            <span className="block tracking-tight">TECNOLÓGICO DE LA</span>
            <span className="block tracking-tight">ECONOMÍA SOCIAL,</span>
            <span className="block tracking-tight text-[var(--color-accent)]">POPULAR Y SOLIDARIA</span>
          </div>
        </div>

        {/* MENÚ DE ESCRITORIO */}
        <nav className="hidden xl:flex items-center space-x-8 h-full">
          <button onClick={() => setView('home')} className={navItemClass('home')}>Inicio</button>
          
          <div className="relative group h-full flex items-center">
            <button className={navItemClass('somos')}>
              Somos ISTEPS <ChevronDown size={14} className="ml-1 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 mt-0 w-56 bg-[var(--color-bg)] shadow-xl rounded-b-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-[var(--color-primary)] z-50 ring-1 ring-black/5">
              <button onClick={() => setView('autoridades')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-primary)] hover:text-white text-xs font-bold text-gray-500 border-b border-gray-100/10 uppercase transition-colors">Autoridades</button>
              <button onClick={() => setView('mesa_tecnica')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-primary)] hover:text-white text-xs font-bold text-gray-500 border-b border-gray-100/10 uppercase transition-colors">Mesa Técnica</button>
              <button onClick={() => setView('transparencia')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-primary)] hover:text-white text-xs font-bold text-gray-500 uppercase transition-colors">Transparencia</button>
            </div>
          </div>

          <div className="relative group h-full flex items-center">
            <button onClick={() => setView('oferta')} className={navItemClass('oferta')}>
              Oferta Académica <ChevronDown size={14} className="ml-1 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 mt-0 w-64 bg-[var(--color-bg)] shadow-xl rounded-b-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-[var(--color-accent)] z-50 ring-1 ring-black/5">
              <div className="px-4 py-3 hover:bg-[var(--color-accent)] hover:text-white cursor-pointer text-xs font-bold text-gray-500 transition-colors">TECNOLÓGIAS SUPERIORES</div>
              <div className="px-4 py-3 hover:bg-[var(--color-accent)] hover:text-white cursor-pointer text-xs font-bold text-gray-500 transition-colors">EDUCACIÓN CONTINUA</div>
            </div>
          </div>

          <div className="relative group h-full flex items-center">
            <button className={navItemClass('publicaciones_root')}>
              Publicaciones <ChevronDown size={14} className="ml-1 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full left-0 mt-0 w-56 bg-[var(--color-bg)] shadow-xl rounded-b-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-[var(--color-secondary)] z-50 ring-1 ring-black/5">
              <button onClick={() => setView('publicaciones')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-secondary)] hover:text-white text-xs font-bold text-gray-500 border-b border-gray-100/10 uppercase transition-colors">Revistas / Libros</button>
              <button onClick={() => setView('blogs')} className="block w-full text-left px-4 py-3 hover:bg-[var(--color-secondary)] hover:text-white text-xs font-bold text-gray-500 uppercase transition-colors">Blogs y Artículos</button>
            </div>
          </div>
          
          <button onClick={() => setView('noticias')} className={navItemClass('noticias')}>Noticias</button>

          {/* MENU USUARIO & NOTIFICACIONES */}
          {userRole ? (
            <div className="flex items-center gap-4">
              
              {/* BOTÓN PANEL ADMIN */}
              {userRole === 'admin' && (
                <button 
                  onClick={() => setView('secret_admin_panel')}
                  className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  title="Ir al Panel de Administración"
                >
                  <LayoutDashboard size={14} className="text-teal-400" />
                  PANEL ADMIN
                </button>
              )}

              {/* CENTRO DE NOTIFICACIONES */}
              <NotificationDropdown userEmail={localStorage.getItem('user_email')} />

              <div className="relative">
                <button 
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-[var(--color-bg)] px-3 py-1.5 rounded-full border border-gray-200/20 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center">
                    <User size={16} />
                  </div>
                  <span className="text-xs font-bold uppercase" style={{ color: 'var(--color-primary)' }}>{userRole === 'admin' ? 'Admin' : 'Estudiante'}</span>
                  <ChevronDown size={14} style={{ color: 'var(--color-primary)' }} />
                </button>

                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-[var(--color-bg)] shadow-xl rounded-xl border border-gray-100/10 overflow-hidden z-50 animate-fade-in-up ring-1 ring-black/5">
                    <button 
                      onClick={() => { setView('perfil'); setUserMenuOpen(false); }}
                      className="w-full text-left px-4 py-3 text-sm text-gray-500 hover:bg-[var(--color-primary)] hover:text-white flex items-center gap-2 transition-colors"
                    >
                      <Settings size={16} /> Mi Perfil
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-500 hover:text-white flex items-center gap-2 border-t border-gray-100/10 transition-colors"
                    >
                      <LogOut size={16} /> Cerrar Sesión
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <button 
              onClick={() => setView('contacto')} 
              className="border-2 px-4 py-1.5 rounded transition-all font-bold uppercase text-[13px] tracking-wide"
              style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
              onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--color-primary)'; e.target.style.color = 'white'; }}
              onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--color-primary)'; }}
            >
              Contacto
            </button>
          )}
        </nav>

        {/* MENÚ MÓVIL */}
        <button className="xl:hidden text-[var(--color-primary)]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* DRAWER MÓVIL */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-[var(--color-bg)] shadow-2xl border-t border-gray-100/10 flex flex-col h-screen animate-fade-in-up z-40 overflow-y-auto pb-20">
          {userRole && (
             <div className="bg-[var(--color-primary)] p-6 text-white mb-2">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"><User size={20}/></div>
                   <div>
                      <p className="text-xs opacity-70 uppercase font-bold">Bienvenido</p>
                      <p className="font-bold text-lg capitalize">{userRole}</p>
                   </div>
                </div>
                
                {userRole === 'admin' && (
                    <button onClick={() => { setView('secret_admin_panel'); setMobileMenuOpen(false); }} className="mt-4 w-full bg-gray-900 py-3 rounded text-sm font-bold flex items-center justify-center gap-2 text-teal-400 border border-teal-500/30 shadow-lg">
                       <LayoutDashboard size={16}/> IR AL PANEL ADMIN
                    </button>
                )}

                <button onClick={() => { setView('perfil'); setMobileMenuOpen(false); }} className="mt-2 w-full bg-white/10 py-2 rounded text-sm font-bold flex items-center justify-center gap-2">
                   <Settings size={16}/> Configurar Perfil
                </button>
             </div>
          )}

          <button onClick={() => { setView('home'); setMobileMenuOpen(false); }} className="px-8 py-4 text-left font-bold text-gray-500 hover:text-[var(--color-primary)] border-b border-gray-100/10">Inicio</button>
          
          <div className="bg-black/5 px-8 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Somos ISTEPS</div>
          <button onClick={() => { setView('autoridades'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-primary)]">Autoridades</button>
          <button onClick={() => { setView('mesa_tecnica'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-primary)]">Mesa Técnica</button>
          <button onClick={() => { setView('transparencia'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-primary)]">Transparencia</button>
          
          <div className="bg-black/5 px-8 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mt-2">Oferta</div>
          <button onClick={() => { setView('oferta'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-primary)]">Ver Carreras</button>
          
          <div className="bg-black/5 px-8 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mt-2">Publicaciones</div>
          <button onClick={() => { setView('publicaciones'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-secondary)]">Revistas</button>
          <button onClick={() => { setView('blogs'); setMobileMenuOpen(false); }} className="px-12 py-3 text-left text-sm font-medium text-gray-500 hover:text-[var(--color-secondary)]">Blogs</button>

          <button onClick={() => { setView('noticias'); setMobileMenuOpen(false); }} className="px-8 py-4 text-left font-bold text-gray-500 hover:text-[var(--color-primary)] border-b border-t border-gray-100/10 mt-2">Noticias</button>
          <button onClick={() => { setView('contacto'); setMobileMenuOpen(false); }} className="px-8 py-4 text-left font-bold text-gray-500 hover:text-[var(--color-primary)] border-b border-gray-100/10">Contacto</button>
          
          {userRole && (
             <button onClick={handleLogout} className="px-8 py-4 text-left font-bold text-red-500 bg-red-50/10 border-t border-gray-100/10 mt-4 flex items-center gap-2">
                <LogOut size={18}/> Cerrar Sesión
             </button>
          )}
        </div>
      )}
    </header>
  );
};