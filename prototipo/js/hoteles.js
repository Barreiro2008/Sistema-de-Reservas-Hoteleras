/**
 * Estadia — Módulo de catálogo, búsqueda, filtros y detalle de hoteles (MVP).
 */

function renderHotelCard(hotel, basePath = '', querySuffix = '') {
  const minPrice = getHotelMinPrice(hotel.id);
  const priceText = minPrice !== null ? formatCOP(minPrice) : 'Consultar';
  const tagsHtml = (hotel.servicios || [])
    .slice(0, 3)
    .map(s => `<span class="tag">${escapeHtml(s)}</span>`)
    .join('');

  return `
    <article class="card hotel-card">
      <img src="${resolveAssetPath(hotel.imagen, basePath)}" alt="Fotografía de ${escapeHtml(hotel.nombre)}" class="hotel-card-img" loading="lazy" />
      <div class="hotel-card-body">
        <div class="hotel-meta">
          <span>${escapeHtml(hotel.ciudad)}${hotel.departamento ? `, ${escapeHtml(hotel.departamento)}` : ''} &middot; ${escapeHtml(hotel.tipo)}</span>
          <span class="rating-pill">${Number(hotel.calificacion).toFixed(1)}</span>
        </div>
        <h3 class="hotel-title">${escapeHtml(hotel.nombre)}</h3>
        <p class="hotel-desc">${escapeHtml(hotel.descripcion)}</p>
        <div class="tag-list">${tagsHtml}</div>
        <div class="hotel-card-footer">
          <div class="price-block">
            <span>Desde</span><br />
            <strong>${priceText}</strong> <span>/ noche</span>
          </div>
          <a href="${basePath}pages/detalle-hotel.html?id=${hotel.id}${querySuffix}" class="btn btn-primary btn-sm">Ver alojamiento</a>
        </div>
      </div>
    </article>
  `;
}

function initHomePage() {
  const featuredGrid = document.getElementById('featured-hotels-grid');
  if (featuredGrid) {
    const activeHotels = getHotels().filter(h => h.activo).slice(0, 3);
    featuredGrid.innerHTML = activeHotels.map(h => renderHotelCard(h, '')).join('');
  }

  const form = document.getElementById('home-search-form');
  const entradaInput = document.getElementById('search-entrada');
  const salidaInput = document.getElementById('search-salida');
  const errorBox = document.getElementById('home-search-error');

  if (entradaInput && salidaInput) {
    const today = getTodayISO();
    entradaInput.min = today;
    entradaInput.value = getTodayISO(2);
    salidaInput.min = getTodayISO(1);
    salidaInput.value = getTodayISO(5);
  }

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (errorBox) errorBox.style.display = 'none';

      const ubicacion = document.getElementById('search-ubicacion').value.trim();
      const entrada = entradaInput.value;
      const salida = salidaInput.value;
      const huespedes = document.getElementById('search-huespedes').value;

      if (entrada && salida && calcNights(entrada, salida) <= 0) {
        if (errorBox) {
          errorBox.textContent = 'La fecha de salida debe ser posterior a la fecha de entrada.';
          errorBox.style.display = 'block';
        }
        return;
      }

      const params = new URLSearchParams();
      if (ubicacion) params.set('ubicacion', ubicacion);
      if (entrada) params.set('entrada', entrada);
      if (salida) params.set('salida', salida);
      if (huespedes) params.set('huespedes', huespedes);

      window.location.href = `pages/hoteles.html?${params.toString()}`;
    });
  }
}

function initHotelsPage() {
  const params = new URLSearchParams(window.location.search);
  const fUbicacion = document.getElementById('filter-ubicacion');
  const fEntrada = document.getElementById('filter-entrada');
  const fSalida = document.getElementById('filter-salida');
  const fHuespedes = document.getElementById('filter-huespedes');
  const fPrecioMax = document.getElementById('filter-precio-max');
  const fRating = document.getElementById('filter-rating');
  const fTipo = document.getElementById('filter-tipo');
  const fOrden = document.getElementById('filter-orden');
  const resultsGrid = document.getElementById('hotels-results-grid');
  const resultsCount = document.getElementById('results-count');
  const clearBtn = document.getElementById('btn-clear-filters');

  if (!resultsGrid) return;

  if (fUbicacion && params.get('ubicacion')) fUbicacion.value = params.get('ubicacion');
  if (fEntrada) {
    fEntrada.min = getTodayISO();
    fEntrada.value = params.get('entrada') || '';
  }
  if (fSalida) {
    fSalida.min = getTodayISO(1);
    fSalida.value = params.get('salida') || '';
  }
  if (fHuespedes && params.get('huespedes')) fHuespedes.value = params.get('huespedes');

  function applyFilters() {
    const ubicacion = (fUbicacion?.value || '').trim().toLowerCase();
    const entrada = fEntrada?.value || '';
    const salida = fSalida?.value || '';
    const huespedes = Number(fHuespedes?.value || 1);
    const precioMax = Number(fPrecioMax?.value || 0);
    const minRating = Number(fRating?.value || 0);
    const tipo = fTipo?.value || '';
    const orden = fOrden?.value || 'recomendados';
    const selectedServices = Array.from(document.querySelectorAll('input[name="servicio"]:checked')).map(cb => cb.value);

    const validRange = entrada && salida && calcNights(entrada, salida) > 0;
    const allRooms = getRooms();

    let filtered = getHotels().filter(h => {
      if (!h.activo) return false;
      if (ubicacion) {
        const hay = `${h.ciudad} ${h.departamento || ''} ${h.pais} ${h.nombre}`.toLowerCase();
        if (!hay.includes(ubicacion)) return false;
      }
      if (minRating > 0 && h.calificacion < minRating) return false;
      if (tipo && h.tipo !== tipo) return false;
      if (selectedServices.length > 0 && !selectedServices.every(srv => (h.servicios || []).includes(srv))) {
        return false;
      }

      const matchingRooms = allRooms.filter(r => {
        if (Number(r.hotelId) !== Number(h.id)) return false;
        if (r.estado !== 'DISPONIBLE') return false;
        if (r.capacidad < huespedes) return false;
        if (precioMax > 0 && r.precio > precioMax) return false;
        if (validRange && hasDateOverlap(r.id, entrada, salida)) return false;
        return true;
      });

      return matchingRooms.length > 0;
    });

    filtered.sort((a, b) => {
      if (orden === 'precio-asc') return (getHotelMinPrice(a.id) || 0) - (getHotelMinPrice(b.id) || 0);
      if (orden === 'precio-desc') return (getHotelMinPrice(b.id) || 0) - (getHotelMinPrice(a.id) || 0);
      if (orden === 'calificacion') return b.calificacion - a.calificacion;
      return a.id - b.id;
    });

    if (resultsCount) {
      resultsCount.textContent = `${filtered.length} alojamiento${filtered.length === 1 ? '' : 's'} encontrado${filtered.length === 1 ? '' : 's'}`;
    }

    const q = new URLSearchParams();
    if (entrada) q.set('entrada', entrada);
    if (salida) q.set('salida', salida);
    if (huespedes > 1) q.set('huespedes', String(huespedes));
    const suffix = q.toString() ? `&${q.toString()}` : '';

    if (filtered.length === 0) {
      resultsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p><strong>No encontramos hoteles con esos criterios.</strong></p>
          <p>Prueba ampliando el presupuesto, cambiando las fechas o limpiando los filtros.</p>
        </div>
      `;
      return;
    }

    resultsGrid.innerHTML = filtered.map(h => renderHotelCard(h, '../', suffix)).join('');
  }

  document.getElementById('filters-form')?.addEventListener('submit', e => {
    e.preventDefault();
    applyFilters();
  });

  [fUbicacion, fEntrada, fSalida, fHuespedes, fPrecioMax, fRating, fTipo, fOrden].forEach(el => {
    el?.addEventListener('change', applyFilters);
  });
  document.querySelectorAll('input[name="servicio"]').forEach(cb => cb.addEventListener('change', applyFilters));

  clearBtn?.addEventListener('click', () => {
    if (fUbicacion) fUbicacion.value = '';
    if (fEntrada) fEntrada.value = '';
    if (fSalida) fSalida.value = '';
    if (fHuespedes) fHuespedes.value = '1';
    if (fPrecioMax) fPrecioMax.value = '';
    if (fRating) fRating.value = '0';
    if (fTipo) fTipo.value = '';
    if (fOrden) fOrden.value = 'recomendados';
    document.querySelectorAll('input[name="servicio"]').forEach(cb => { cb.checked = false; });
    applyFilters();
  });

  applyFilters();
}

function initHotelDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const hotelId = Number(params.get('id')) || 1;
  const hotel = getHotels().find(h => Number(h.id) === hotelId && h.activo);
  const container = document.getElementById('hotel-detail-container');
  if (!container) return;

  if (!hotel) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>Alojamiento no disponible</h2>
        <p>El hotel solicitado no existe o se encuentra temporalmente inactivo.</p>
        <a href="hoteles.html" class="btn btn-primary">Volver al catálogo</a>
      </div>
    `;
    return;
  }

  const entrada = params.get('entrada') || getTodayISO(2);
  const salida = params.get('salida') || getTodayISO(5);
  const huespedes = Number(params.get('huespedes')) || 2;
  const rooms = getRooms().filter(r => Number(r.hotelId) === Number(hotel.id) && r.estado === 'DISPONIBLE');

  const nights = calcNights(entrada, salida);
  const validRange = nights > 0;

  const roomsHtml = rooms.length === 0
    ? '<div class="empty-state">Este hotel no tiene habitaciones disponibles en este momento.</div>'
    : rooms.map(room => {
        const occupied = validRange ? hasDateOverlap(room.id, entrada, salida) : false;
        const canBook = !occupied && validRange;
        const reserveUrl = `reserva.html?hotelId=${hotel.id}&habitacionId=${room.id}&entrada=${encodeURIComponent(entrada)}&salida=${encodeURIComponent(salida)}&huespedes=${Math.min(huespedes, room.capacidad)}`;
        const statusBadge = occupied
          ? '<span class="badge badge-cancelada">Ocupada en estas fechas</span>'
          : '<span class="badge badge-disponible">Disponible</span>';

        return `
          <article class="card" style="display:grid; grid-template-columns: 240px 1fr; margin-bottom:16px;">
            <img src="${resolveAssetPath(room.imagen, '../')}" alt="Habitación ${escapeHtml(room.codigo)} - ${escapeHtml(room.tipo)}" style="width:100%; height:100%; min-height:170px; object-fit:cover;" />
            <div class="card-body" style="display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                  <h3 style="margin:0;">${escapeHtml(room.tipo)} &middot; Habitación ${escapeHtml(room.codigo)}</h3>
                  ${statusBadge}
                </div>
                <p style="margin:6px 0; color:var(--color-text-muted); font-size:0.92rem;">${escapeHtml(room.descripcion)}</p>
                <p style="margin:4px 0; font-size:0.88rem;">
                  <strong>Capacidad:</strong> ${room.capacidad} huéspedes &middot; <strong>Camas:</strong> ${room.camas}
                </p>
                <div class="tag-list">${(room.servicios || []).map(s => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
                ${renderRoomAvailabilityCalendar(room.id)}
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--color-border); padding-top:10px; flex-wrap:wrap; gap:10px;">
                <div>
                  <strong style="font-size:1.15rem;">${formatCOP(room.precio)}</strong> <span style="color:var(--color-text-muted); font-size:0.85rem;">/ noche</span>
                  ${validRange ? `<div style="font-size:0.82rem; color:var(--color-text-muted);">Estimado ${nights} noches: <strong>${formatCOP(room.precio * nights)}</strong></div>` : ''}
                </div>
                ${canBook
                  ? `<a href="${reserveUrl}" class="btn btn-accent">Reservar habitación</a>`
                  : `<button type="button" class="btn btn-outline" disabled>No disponible</button>`}
              </div>
            </div>
          </article>
        `;
      }).join('');

  container.innerHTML = `
    <div style="margin-bottom: 16px;">
      <a href="hoteles.html">&larr; Volver a resultados</a>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
      <div>
        <h1 style="margin:0 0 4px;">${escapeHtml(hotel.nombre)}</h1>
        <p style="margin:0; color:var(--color-text-muted);">${escapeHtml(hotel.direccion)} &mdash; ${escapeHtml(hotel.ciudad)}${hotel.departamento ? `, ${escapeHtml(hotel.departamento)}` : ''}, ${escapeHtml(hotel.pais)}</p>
      </div>
      <div style="display:flex; align-items:center; gap:10px;">
        <span class="tag">${escapeHtml(hotel.tipo)}</span>
        <span class="rating-pill">${Number(hotel.calificacion).toFixed(1)} / 5.0</span>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:24px;">
      <img src="${resolveAssetPath(hotel.imagen, '../')}" alt="${escapeHtml(hotel.nombre)}" style="width:100%; height:300px; object-fit:cover; border-radius:var(--radius-lg);" />
      <div class="grid-2" style="gap:12px;">
        <img src="../assets/images/room-suite.jpg" alt="Vista interior de suite" style="width:100%; height:144px; object-fit:cover; border-radius:var(--radius-md);" />
        <img src="../assets/images/room-doble.jpg" alt="Vista de habitación doble" style="width:100%; height:144px; object-fit:cover; border-radius:var(--radius-md);" />
        <img src="../assets/images/room-estandar.jpg" alt="Vista de habitación estándar" style="width:100%; height:144px; object-fit:cover; border-radius:var(--radius-md);" />
        <img src="../assets/images/dest-cartagena.jpg" alt="Entorno turístico del destino" style="width:100%; height:144px; object-fit:cover; border-radius:var(--radius-md);" />
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:28px;">
      <div class="card card-body">
        <h2 style="margin-top:0;">Acerca del alojamiento</h2>
        <p>${escapeHtml(hotel.descripcion)}</p>
        <p style="margin:6px 0 0; font-size:0.9rem; color:var(--color-text-muted);">
          <strong>Teléfono:</strong> ${escapeHtml(hotel.telefono)} &middot; <strong>Correo:</strong> ${escapeHtml(hotel.email)}
        </p>
      </div>
      <div class="card card-body">
        <h2 style="margin-top:0;">Servicios destacados</h2>
        <div class="tag-list">${(hotel.servicios || []).map(s => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
        <form id="detail-dates-form" style="display:grid; grid-template-columns:1fr 1fr auto; gap:10px; align-items:end; margin-top:16px;">
          <div class="form-group" style="margin:0;">
            <label for="detail-entrada">Entrada</label>
            <input type="date" id="detail-entrada" value="${escapeHtml(entrada)}" min="${getTodayISO()}" required />
          </div>
          <div class="form-group" style="margin:0;">
            <label for="detail-salida">Salida</label>
            <input type="date" id="detail-salida" value="${escapeHtml(salida)}" min="${getTodayISO(1)}" required />
          </div>
          <button type="submit" class="btn btn-primary">Actualizar fechas</button>
        </form>
      </div>
    </div>

    <h2 style="margin-bottom:14px;">Habitaciones disponibles (${validRange ? `${nights} noches` : 'fechas por definir'})</h2>
    <div id="detail-rooms-list">${roomsHtml}</div>
  `;

  document.getElementById('detail-dates-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const newIn = document.getElementById('detail-entrada').value;
    const newOut = document.getElementById('detail-salida').value;
    if (calcNights(newIn, newOut) <= 0) {
      alert('La fecha de salida debe ser posterior a la fecha de entrada.');
      return;
    }
    window.location.href = `detalle-hotel.html?id=${hotel.id}&entrada=${encodeURIComponent(newIn)}&salida=${encodeURIComponent(newOut)}&huespedes=${huespedes}`;
  });
}
