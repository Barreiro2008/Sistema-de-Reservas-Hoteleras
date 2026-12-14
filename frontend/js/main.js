/**
 * Estadia — Módulo principal compartido (utilidades, fechas, moneda y barra de navegación).
 */

function getTodayISO(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatCOP(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function calcNights(fechaEntrada, fechaSalida) {
  if (!fechaEntrada || !fechaSalida) return 0;
  const start = new Date(`${fechaEntrada}T00:00:00`);
  const end = new Date(`${fechaSalida}T00:00:00`);
  const diffMs = end - start;
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

function parseServicesList(servicios) {
  if (Array.isArray(servicios)) return servicios;
  if (!servicios || typeof servicios !== 'string') return [];
  return servicios
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
}

function resolveAssetPath(assetRelPath, basePath = '') {
  if (!assetRelPath) return `${basePath}assets/images/hotel-cartagena.jpg`;
  if (assetRelPath.startsWith('http://') || assetRelPath.startsWith('https://')) return assetRelPath;
  return `${basePath}${assetRelPath}`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text == null ? '' : String(text);
  return div.innerHTML;
}

function showAlert(box, type, message) {
  if (!box) return;
  box.className = `alert alert-${type}`;
  box.textContent = message;
  box.style.display = 'block';
}

function hideAlert(box) {
  if (!box) return;
  box.style.display = 'none';
}

function initNavbar(basePath = '', activeKey = '') {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === activeKey) {
      link.classList.add('active');
    }
  });

  const actionsContainer = document.getElementById('nav-actions');
  if (!actionsContainer) return;

  const session = typeof getSession === 'function' ? getSession() : null;
  if (session && session.token) {
    const adminBtn = session.rol === 'ADMIN'
      ? `<a href="${basePath}pages/admin/dashboard.html" class="btn btn-outline btn-sm">Panel Admin</a>`
      : '';
    actionsContainer.innerHTML = `
      <span class="tag" title="Sesión activa">${escapeHtml(session.nombre)} (${escapeHtml(session.rol)})</span>
      ${adminBtn}
      <button type="button" id="btn-logout" class="btn btn-outline btn-sm">Cerrar sesión</button>
    `;
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        clearSession();
        window.location.href = `${basePath}index.html`;
      });
    }
  } else {
    actionsContainer.innerHTML = `
      <a href="${basePath}pages/login.html" class="btn btn-outline btn-sm">Iniciar sesión</a>
      <a href="${basePath}pages/registro.html" class="btn btn-primary btn-sm">Registrarse</a>
    `;
  }
}

function requireAuth(expectedRole = null, redirectPrefix = '../') {
  const session = typeof getSession === 'function' ? getSession() : null;
  if (!session || !session.token) {
    const redirect = encodeURIComponent(window.location.href);
    window.location.href = `${redirectPrefix}pages/login.html?redirect=${redirect}`;
    return null;
  }
  if (expectedRole && session.rol !== expectedRole) {
    window.location.href = `${redirectPrefix}index.html`;
    return null;
  }
  return session;
}
