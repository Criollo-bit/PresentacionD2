export const db = {
  // [NUEVO] Función para enviar analítica al servidor
  trackEvent: (tipo, url, detalle = '') => {
    const role = localStorage.getItem('user_role') || 'guest';
    
    // Envío silencioso al backend (no detiene la ejecución)
    fetch('http://localhost:3000/api/analytics/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo, url, detalle, role })
    }).catch(err => console.warn("Error tracking analytics", err));
  },

  // [TUS FUNCIONES ORIGINALES]
  save: (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event('storage'));
  },
  get: (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }
};