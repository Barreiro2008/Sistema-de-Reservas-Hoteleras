/**
 * Estadia — Módulo principal compartido (datos de demostración, sesión, favoritos, QR y utilidades).
 * NOTA: En la Semana 2 y 3, las operaciones sobre localStorage serán reemplazadas
 * por peticiones fetch() hacia la API REST de Spring Boot + PostgreSQL.
 */

const STORAGE_KEYS = {
  HOTELS: 'estadia_demo_hotels_v2',
  ROOMS: 'estadia_demo_rooms_v2',
  RESERVATIONS: 'estadia_demo_reservations_v2',
  USERS: 'estadia_demo_users_v2',
  SESSION: 'estadia_demo_session_v2',
  FAVORITES: 'estadia_demo_favorites_v2',
  AUDIT: 'estadia_demo_audit_v2',
};

const INITIAL_HOTELS = [
  {
    id: 1,
    nombre: 'Hotel Muralla Real',
    ciudad: 'Cartagena',
    departamento: 'Bolívar',
    pais: 'Colombia',
    direccion: 'Calle del Arsenal #8-45, Centro Histórico',
    telefono: '+57 605 664 1200',
    email: 'contacto@murallareal.demo',
    tipo: 'Hotel Boutique',
    calificacion: 4.8,
    lat: 10.4216,
    lng: -75.5469,
    servicios: ['Wi-Fi', 'Piscina', 'Desayuno incluido', 'Aire acondicionado'],
    imagen: 'assets/images/hotel-cartagena.jpg',
    descripcion: 'Alojamiento colonial renovado a pasos del centro amurallado, con patio interior y piscina en terraza.',
    activo: true,
  },
  {
    id: 2,
    nombre: 'Hotel Mirador del Poblado',
    ciudad: 'Medellín',
    departamento: 'Antioquia',
    pais: 'Colombia',
    direccion: 'Carrera 43A #11-80, El Poblado',
    telefono: '+57 604 312 4500',
    email: 'reservas@miradorpoblado.demo',
    tipo: 'Hotel Urbano',
    calificacion: 4.7,
    lat: 6.2088,
    lng: -75.5658,
    servicios: ['Wi-Fi', 'Gimnasio', 'Parqueadero', 'Desayuno incluido'],
    imagen: 'assets/images/hotel-medellin.jpg',
    descripcion: 'Espacios modernos rodeados de zonas verdes, ideales para viajes de trabajo o descanso en el Valle de Aburrá.',
    activo: true,
  },
  {
    id: 3,
    nombre: 'Hotel Parque 93',
    ciudad: 'Bogotá',
    departamento: 'Cundinamarca',
    pais: 'Colombia',
    direccion: 'Calle 93B #13-22, Chapinero',
    telefono: '+57 601 620 8890',
    email: 'info@hotelparque93.demo',
    tipo: 'Hotel Ejecutivo',
    calificacion: 4.6,
    lat: 4.6767,
    lng: -74.0483,
    servicios: ['Wi-Fi', 'Restaurante', 'Parqueadero', 'Sala de reuniones'],
    imagen: 'assets/images/hotel-bogota.jpg',
    descripcion: 'Ubicación estratégica frente a zona gastronómica y empresarial, con habitaciones insonorizadas.',
    activo: true,
  },
  {
    id: 4,
    nombre: 'Posada Bahía Serena',
    ciudad: 'Santa Marta',
    departamento: 'Magdalena',
    pais: 'Colombia',
    direccion: 'Carrera 2 #18-10, Rodadero Sur',
    telefono: '+57 605 422 7710',
    email: 'hola@bahiaserena.demo',
    tipo: 'Resort Frente al Mar',
    calificacion: 4.5,
    lat: 11.2022,
    lng: -74.2266,
    servicios: ['Wi-Fi', 'Piscina', 'Acceso a playa', 'Aire acondicionado'],
    imagen: 'assets/images/hotel-santamarta.jpg',
    descripcion: 'Ambiente tranquilo frente al mar Caribe con piscina al aire libre y habitaciones familiares.',
    activo: true,
  },
  {
    id: 5,
    nombre: 'Ecohotel Senderos del Magdalena',
    ciudad: 'Neiva',
    departamento: 'Huila',
    pais: 'Colombia',
    direccion: 'Km 4 vía Rivera — Acceso Desierto de la Tatacoa',
    telefono: '+57 608 871 3340',
    email: 'reservas@senderosdelhuila.demo',
    tipo: 'Hotel Campestre',
    calificacion: 4.8,
    lat: 2.9273,
    lng: -75.2819,
    servicios: ['Wi-Fi', 'Piscina', 'Desayuno incluido', 'Parqueadero', 'Aire acondicionado'],
    imagen: 'assets/images/hero-hotel.jpg',
    descripcion: 'Punto de partida ideal para explorar el Desierto de la Tatacoa, las termales de Rivera y San Agustín.',
    activo: true,
  },
];

const INITIAL_ROOMS = [
  { id: 101, hotelId: 1, codigo: '101', tipo: 'Estándar', capacidad: 2, camas: 1, precio: 240000, estado: 'DISPONIBLE', servicios: ['Wi-Fi', 'Aire acondicionado', 'TV'], imagen: 'assets/images/room-estandar.jpg', descripcion: 'Habitación luminosa con cama doble y baño privado.' },
  { id: 102, hotelId: 1, codigo: '204', tipo: 'Suite', capacidad: 4, camas: 2, precio: 420000, estado: 'DISPONIBLE', servicios: ['Wi-Fi', 'Balcón', 'Minibar', 'Aire acondicionado'], imagen: 'assets/images/room-suite.jpg', descripcion: 'Suite amplia con balcón al patio central y sala de estar.' },
  { id: 201, hotelId: 2, codigo: '301', tipo: 'Doble', capacidad: 3, camas: 2, precio: 260000, estado: 'DISPONIBLE', servicios: ['Wi-Fi', 'Escritorio', 'TV'], imagen: 'assets/images/room-doble.jpg', descripcion: 'Dos camas semidobles, escritorio ergonómico y vista a la ciudad.' },
  { id: 202, hotelId: 2, codigo: '502', tipo: 'Suite', capacidad: 2, camas: 1, precio: 380000, estado: 'DISPONIBLE', servicios: ['Wi-Fi', 'Jacuzzi', 'Cafetera'], imagen: 'assets/images/room-suite.jpg', descripcion: 'Suite ejecutiva en piso alto con vista panorámica.' },
  { id: 301, hotelId: 3, codigo: '405', tipo: 'Estándar', capacidad: 2, camas: 1, precio: 210000, estado: 'DISPONIBLE', servicios: ['Wi-Fi', 'Calefacción', 'Caja fuerte'], imagen: 'assets/images/room-estandar.jpg', descripcion: 'Habitación tranquila orientada al patio interior.' },
  { id: 302, hotelId: 3, codigo: '410', tipo: 'Doble', capacidad: 4, camas: 2, precio: 310000, estado: 'MANTENIMIENTO', servicios: ['Wi-Fi', 'TV', 'Escritorio'], imagen: 'assets/images/room-doble.jpg', descripcion: 'Habitación doble en mantenimiento preventivo.' },
  { id: 401, hotelId: 4, codigo: '108', tipo: 'Familiar', capacidad: 5, camas: 3, precio: 350000, estado: 'DISPONIBLE', servicios: ['Wi-Fi', 'Aire acondicionado', 'Terraza'], imagen: 'assets/images/room-doble.jpg', descripcion: 'Habitación familiar cerca de la piscina y salida a la playa.' },
  { id: 501, hotelId: 5, codigo: 'C-01', tipo: 'Suite', capacidad: 3, camas: 2, precio: 290000, estado: 'DISPONIBLE', servicios: ['Wi-Fi', 'Aire acondicionado', 'Terraza'], imagen: 'assets/images/room-suite.jpg', descripcion: 'Cabaña privada rodeada de naturaleza, ideal para rutas por el Huila.' },
];

const INITIAL_USERS = [
  { id: 1, nombre: 'Juan Manuel Barreiro', email: 'cliente@estadia.demo', telefono: '3001234567', password: 'Password123', rol: 'CLIENTE' },
  { id: 2, nombre: 'Administrador General', email: 'admin@estadia.demo', telefono: '3009876543', password: 'Admin123', rol: 'ADMIN' },
];

function getTodayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

function createInitialReservations() {
  return [
    {
      id: 1,
      codigo: 'RES-20261130-1001',
      usuarioEmail: 'cliente@estadia.demo',
      usuarioNombre: 'Juan Manuel Barreiro',
      hotelId: 1,
      habitacionId: 101,
      fechaEntrada: getTodayISO(2),
      fechaSalida: getTodayISO(5),
      huespedes: 2,
      noches: 3,
      precioTotal: 720000,
      estado: 'CONFIRMADA',
      observaciones: 'Llegada después de las 15:00.',
      motivoCancelacion: '',
      creadoEn: new Date().toISOString(),
    },
    {
      id: 2,
      codigo: 'RES-20261130-1002',
      usuarioEmail: 'cliente@estadia.demo',
      usuarioNombre: 'Juan Manuel Barreiro',
      hotelId: 2,
      habitacionId: 201,
      fechaEntrada: getTodayISO(7),
      fechaSalida: getTodayISO(9),
      huespedes: 2,
      noches: 2,
      precioTotal: 520000,
      estado: 'PENDIENTE',
      observaciones: 'Piso alto si es posible.',
      motivoCancelacion: '',
      creadoEn: new Date().toISOString(),
    },
    {
      id: 3,
      codigo: 'RES-20261130-1003',
      usuarioEmail: 'cliente@estadia.demo',
      usuarioNombre: 'Juan Manuel Barreiro',
      hotelId: 5,
      habitacionId: 501,
      fechaEntrada: getTodayISO(10),
      fechaSalida: getTodayISO(13),
      huespedes: 2,
      noches: 3,
      precioTotal: 870000,
      estado: 'CONFIRMADA',
      observaciones: 'Tour nocturno al Desierto de la Tatacoa.',
      motivoCancelacion: '',
      creadoEn: new Date().toISOString(),
    },
  ];
}

function createInitialAuditLog() {
  return [
    { id: 1, actor: 'admin@estadia.demo', accion: 'Confirmó reserva RES-20261130-1001', fecha: new Date().toLocaleString('es-CO') },
    { id: 2, actor: 'admin@estadia.demo', accion: 'Registró Ecohotel Senderos del Magdalena (Huila)', fecha: new Date().toLocaleString('es-CO') },
  ];
}

function seedDemoData() {
  if (!localStorage.getItem(STORAGE_KEYS.HOTELS)) {
    localStorage.setItem(STORAGE_KEYS.HOTELS, JSON.stringify(INITIAL_HOTELS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ROOMS)) {
    localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(INITIAL_ROOMS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.RESERVATIONS)) {
    localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(createInitialReservations()));
  }
  if (!localStorage.getItem(STORAGE_KEYS.FAVORITES)) {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify([1, 5]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.AUDIT)) {
    localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify(createInitialAuditLog()));
  }
}

function getHotels() {
  seedDemoData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.HOTELS) || '[]');
}

function saveHotels(list) {
  localStorage.setItem(STORAGE_KEYS.HOTELS, JSON.stringify(list));
}

function getRooms() {
  seedDemoData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.ROOMS) || '[]');
}

function saveRooms(list) {
  localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(list));
}

function getReservations() {
  seedDemoData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.RESERVATIONS) || '[]');
}

function saveReservations(list) {
  localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(list));
}

function getUsers() {
  seedDemoData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
}

function saveUsers(list) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(list));
}

function getSession() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION) || 'null');
}

function setSession(user) {
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

function getFavorites() {
  seedDemoData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES) || '[]');
}

function isFavorite(hotelId) {
  return getFavorites().includes(Number(hotelId));
}

function toggleFavorite(hotelId) {
  const id = Number(hotelId);
  const favs = getFavorites();
  const next = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(next));
  return next.includes(id);
}

function getAuditLog() {
  seedDemoData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.AUDIT) || '[]');
}

function addAuditLog(accion) {
  const session = getSession();
  const actor = session ? session.email : 'admin@estadia.demo';
  const list = getAuditLog();
  list.unshift({
    id: Date.now(),
    actor,
    accion,
    fecha: new Date().toLocaleString('es-CO'),
  });
  localStorage.setItem(STORAGE_KEYS.AUDIT, JSON.stringify(list.slice(0, 20)));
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

/**
 * Regla RN-001: Verifica si una habitación tiene reservas activas (PENDIENTE o CONFIRMADA)
 * que se superpongan con [fechaEntrada, fechaSalida).
 */
function hasDateOverlap(habitacionId, fechaEntrada, fechaSalida, excludeId = null) {
  const reservations = getReservations();
  return reservations.some(r => {
    if (excludeId && r.id === excludeId) return false;
    if (Number(r.habitacionId) !== Number(habitacionId)) return false;
    if (r.estado !== 'PENDIENTE' && r.estado !== 'CONFIRMADA') return false;
    return r.fechaEntrada < fechaSalida && r.fechaSalida > fechaEntrada;
  });
}

function isRoomOccupiedOnDate(habitacionId, dateISO) {
  const reservations = getReservations();
  return reservations.some(r => {
    if (Number(r.habitacionId) !== Number(habitacionId)) return false;
    if (r.estado !== 'PENDIENTE' && r.estado !== 'CONFIRMADA') return false;
    return dateISO >= r.fechaEntrada && dateISO < r.fechaSalida;
  });
}

function getHotelMinPrice(hotelId) {
  const rooms = getRooms().filter(r => Number(r.hotelId) === Number(hotelId) && r.estado === 'DISPONIBLE');
  if (rooms.length === 0) return null;
  return Math.min(...rooms.map(r => r.precio));
}

function getHotelMaxCapacity(hotelId) {
  const rooms = getRooms().filter(r => Number(r.hotelId) === Number(hotelId) && r.estado === 'DISPONIBLE');
  if (rooms.length === 0) return 0;
  return Math.max(...rooms.map(r => r.capacidad));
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

/**
 * Genera un SVG determinista con estética de código QR para el comprobante demostrativo.
 * NOTA: Representación visual demostrativa del código de reserva; no es un mecanismo de autenticación.
 */
function renderDemoQrSvg(codeText) {
  const size = 21;
  const cells = [];
  let hash = 2166136261;
  for (let i = 0; i < codeText.length; i++) {
    hash ^= codeText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  function isFinder(r, c) {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    if (!inTopLeft && !inTopRight && !inBottomLeft) return null;
    const lr = r >= size - 7 ? r - (size - 7) : r;
    const lc = c >= size - 7 ? c - (size - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const finder = isFinder(r, c);
      let dark = finder;
      if (dark === null) {
        const bit = ((hash >>> ((r * size + c) % 24)) ^ (r * 7 + c * 13)) & 1;
        dark = bit === 1;
      }
      if (dark) {
        cells.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="#0f172a" />`);
      }
    }
  }

  return `<svg viewBox="0 0 ${size} ${size}" width="132" height="132" role="img" aria-label="Código QR demostrativo para ${escapeHtml(codeText)}" style="background:#fff; padding:8px; border:1px solid var(--color-border); border-radius:6px;">${cells.join('')}</svg>`;
}

/**
 * Renderiza un calendario visual de próximos 14 días para una habitación.
 */
function renderRoomAvailabilityCalendar(roomId) {
  const days = [];
  for (let i = 0; i < 14; i++) {
    const iso = getTodayISO(i);
    const d = new Date(`${iso}T00:00:00`);
    const label = d.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
    const occupied = isRoomOccupiedOnDate(roomId, iso);
    days.push(`
      <div class="cal-day ${occupied ? 'occupied' : 'available'}" title="${iso}: ${occupied ? 'Ocupada' : 'Disponible'}">
        <span>${label}</span>
        <small>${occupied ? 'Ocup.' : 'Libre'}</small>
      </div>
    `);
  }
  return `
    <div class="cal-wrap">
      <div class="cal-legend">
        <span><strong>Disponibilidad próximos 14 días:</strong></span>
        <span class="cal-dot available"></span> Disponible
        <span class="cal-dot occupied"></span> Ocupada
      </div>
      <div class="cal-grid">${days.join('')}</div>
    </div>
  `;
}

/**
 * Inicializa barra de navegación responsive y estado de sesión en cualquier página.
 */
function initNavbar(basePath = '', activeKey = '') {
  seedDemoData();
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

  const session = getSession();
  if (session) {
    const adminBtn = session.rol === 'ADMIN'
      ? `<a href="${basePath}pages/admin/dashboard.html" class="btn btn-outline btn-sm">Panel Admin</a>`
      : '';
    actionsContainer.innerHTML = `
      <span class="tag" title="Sesión de demostración">${escapeHtml(session.nombre)} (${escapeHtml(session.rol)})</span>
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
