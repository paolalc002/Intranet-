// Sidebar HTML template — inject with: document.getElementById('sidebar-root').innerHTML = getSidebar('inicio');
function getSidebar(activePage) {
  return `
  <button class="menu-toggle" id="menu-toggle"><i data-lucide="menu"></i></button>
  <div class="sidebar-overlay" id="sidebar-overlay"></div>
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-logo">
      <svg class="logo-svg" viewBox="0 0 160 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g>
          <!-- Leaf icon -->
          <ellipse cx="18" cy="14" rx="10" ry="14" fill="white" transform="rotate(-30 18 14)"/>
          <ellipse cx="22" cy="10" rx="6" ry="10" fill="#2B8A8A" transform="rotate(-30 22 10)"/>
          <!-- J -->
          <text x="10" y="48" font-family="Nunito, sans-serif" font-weight="900" font-size="42" fill="white" letter-spacing="-2">juver</text>
        </g>
      </svg>
      <div class="sidebar-tagline">Cada día exprimimos lo mejor de nosotros</div>
    </div>
    <nav class="sidebar-nav">
      <a href="../index.html" class="${activePage === 'inicio' ? 'active' : ''}">
        <i data-lucide="home"></i> Inicio
      </a>
      <a href="../pages/buscar.html" class="${activePage === 'buscar' ? 'active' : ''}">
        <i data-lucide="search"></i> Buscar
      </a>
      <a href="../pages/noticias.html" class="${activePage === 'noticias' ? 'active' : ''}">
        <i data-lucide="newspaper"></i> Noticias
      </a>
      <a href="../pages/vosotros.html" class="${activePage === 'vosotros' ? 'active' : ''}">
        <i data-lucide="users"></i> Vosotros
      </a>
      <a href="../pages/recursos.html" class="${activePage === 'recursos' ? 'active' : ''}">
        <i data-lucide="folder-open"></i> Recursos
      </a>
      <a href="../pages/buzon.html" class="${activePage === 'buzon' ? 'active' : ''}">
        <i data-lucide="mail"></i> Buzón
      </a>
    </nav>
    <div class="sidebar-bottom">
      <a href="../pages/perfil.html">
        <i data-lucide="user-circle"></i> Bea Cuevas
      </a>
      <a href="../index.html" onclick="localStorage.clear()">
        <i data-lucide="log-out"></i> Cerrar sesión
      </a>
    </div>
  </aside>`;
}
