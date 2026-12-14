/**
 * Estadia — Cliente HTTP centralizado para la API REST de Spring Boot (Sprint 3).
 */

const API_URL_STORAGE_KEY = 'estadia_api_url';
const SESSION_STORAGE_KEY = 'estadia_jwt_session_v1';

(function syncApiUrlFromQuery() {
  try {
    const params = new URLSearchParams(window.location.search);
    const apiParam = params.get('api');
    if (apiParam) {
      localStorage.setItem(API_URL_STORAGE_KEY, apiParam.replace(/\/+$/, ''));
    }
  } catch {
    // Ignorar si no hay acceso a URLSearchParams/localStorage
  }
})();

function getApiBaseUrl() {
  return (
    window.ESTADIA_API_URL ||
    localStorage.getItem(API_URL_STORAGE_KEY) ||
    'http://localhost:8080/api/v1'
  ).replace(/\/+$/, '');
}

function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setSession(sessionData) {
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionData));
}

function clearSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

function extractApiErrorMessage(data, status) {
  if (!data) return `Error HTTP ${status}`;
  if (typeof data === 'string') return data;
  if (data.errors && typeof data.errors === 'object') {
    const first = Object.entries(data.errors)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' | ');
    if (first) return first;
  }
  if (data.message) return data.message;
  if (data.error) return `${data.error} (${status})`;
  return `Error HTTP ${status}`;
}

async function apiFetch(path, options = {}) {
  const url = `${getApiBaseUrl()}${path.startsWith('/') ? path : `/${path}`}`;
  const headers = { ...(options.headers || {}) };

  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const session = getSession();
  if (session && session.token && !headers['Authorization']) {
    headers['Authorization'] = `Bearer ${session.token}`;
  }

  let response;
  try {
    response = await fetch(url, { ...options, headers });
  } catch {
    throw new Error(`No se pudo conectar con el servidor (${getApiBaseUrl()}). Verifica que el backend esté encendido.`);
  }

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    if (response.status === 401 && !path.startsWith('/auth/')) {
      clearSession();
    }
    throw new Error(extractApiErrorMessage(data, response.status));
  }

  return data;
}

/* ---------- Autenticación ---------- */
function apiAuthLogin(email, password) {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

function apiAuthRegister(payload) {
  return apiFetch('/auth/registro', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/* ---------- Catálogo público ---------- */
function apiListPublicHotels(ciudad = '', size = 50) {
  const q = new URLSearchParams({ page: '0', size: String(size) });
  if (ciudad && ciudad.trim()) q.set('ciudad', ciudad.trim());
  return apiFetch(`/hoteles?${q.toString()}`);
}

function apiGetHotel(id) {
  return apiFetch(`/hoteles/${id}`);
}

function apiListPublicRooms(hotelId) {
  return apiFetch(`/hoteles/${hotelId}/habitaciones`);
}

/* ---------- Reservas cliente ---------- */
function apiCreateReservation(payload) {
  return apiFetch('/reservas', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

function apiListMyReservations(estado = '', size = 50) {
  const q = new URLSearchParams({ page: '0', size: String(size) });
  if (estado) q.set('estado', estado);
  return apiFetch(`/reservas/mias?${q.toString()}`);
}

function apiCancelMyReservation(id, motivo = '') {
  const q = motivo ? `?motivo=${encodeURIComponent(motivo)}` : '';
  return apiFetch(`/reservas/${id}/cancelar${q}`, { method: 'PATCH' });
}

/* ---------- Administración ---------- */
function apiAdminListHotels(size = 50) {
  return apiFetch(`/admin/hoteles?page=0&size=${size}`);
}

function apiAdminCreateHotel(payload) {
  return apiFetch('/admin/hoteles', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

function apiAdminUpdateHotel(id, payload) {
  return apiFetch(`/admin/hoteles/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

function apiAdminToggleHotel(id, activo) {
  return apiFetch(`/admin/hoteles/${id}/estado?activo=${activo}`, {
    method: 'PATCH',
  });
}

function apiAdminListRooms(hotelId) {
  return apiFetch(`/admin/hoteles/${hotelId}/habitaciones`);
}

function apiAdminCreateRoom(payload) {
  return apiFetch('/admin/habitaciones', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

function apiAdminUpdateRoom(id, payload) {
  return apiFetch(`/admin/habitaciones/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

function apiAdminChangeRoomState(id, estado) {
  return apiFetch(`/admin/habitaciones/${id}/estado?estado=${encodeURIComponent(estado)}`, {
    method: 'PATCH',
  });
}

function apiAdminListReservations(estado = '', size = 50) {
  const q = new URLSearchParams({ page: '0', size: String(size) });
  if (estado) q.set('estado', estado);
  return apiFetch(`/admin/reservas?${q.toString()}`);
}

function apiAdminConfirmReservation(id) {
  return apiFetch(`/admin/reservas/${id}/confirmar`, { method: 'PATCH' });
}

function apiAdminCancelReservation(id, motivo) {
  return apiFetch(`/admin/reservas/${id}/cancelar`, {
    method: 'PATCH',
    body: JSON.stringify({ motivo }),
  });
}
