/**
 * Estadia — Módulo de flujo de reserva, comprobante con QR demostrativo y "Mis reservas".
 */

function renderReceiptHtml(res, hotel, room) {
  return `
    <div class="receipt-card">
      <div class="receipt-header">
        <div>
          <strong style="font-size:1.1rem;">Comprobante de Reserva — Estadia</strong>
          <div style="font-size:0.84rem; opacity:0.9;">Código: ${escapeHtml(res.codigo)}</div>
        </div>
        <span class="badge badge-${res.estado.toLowerCase()}">${escapeHtml(res.estado)}</span>
      </div>
      <div class="receipt-body">
        <div style="display:flex; flex-direction:column; gap:7px; font-size:0.93rem;">
          <div><strong>Huésped titular:</strong> ${escapeHtml(res.usuarioNombre)}</div>
          <div><strong>Hotel:</strong> ${escapeHtml(hotel ? `${hotel.nombre} (${hotel.ciudad})` : 'Hotel')}</div>
          <div><strong>Habitación:</strong> ${escapeHtml(room ? `${room.tipo} · #${room.codigo}` : '')}</div>
          <div><strong>Check-in:</strong> ${escapeHtml(res.fechaEntrada)} &middot; <strong>Check-out:</strong> ${escapeHtml(res.fechaSalida)}</div>
          <div><strong>Estadía:</strong> ${res.noches} noche${res.noches === 1 ? '' : 's'} &middot; ${res.huespedes} huésped${res.huespedes === 1 ? '' : 'es'}</div>
          <div><strong>Total calculado:</strong> <strong style="font-size:1.15rem; color:var(--color-primary);">${formatCOP(res.precioTotal)}</strong></div>
          ${res.observaciones ? `<div><strong>Observaciones:</strong> ${escapeHtml(res.observaciones)}</div>` : ''}
        </div>
        <div class="receipt-qr">
          ${renderDemoQrSvg(res.codigo)}
          <div style="font-size:0.75rem; color:var(--color-text-muted); margin-top:4px;">QR demostrativo del código</div>
        </div>
      </div>
    </div>
  `;
}

function initReservationPage() {
  const params = new URLSearchParams(window.location.search);
  const hotelSelect = document.getElementById('res-hotel');
  const roomSelect = document.getElementById('res-habitacion');
  const entradaInput = document.getElementById('res-entrada');
  const salidaInput = document.getElementById('res-salida');
  const huespedesInput = document.getElementById('res-huespedes');
  const obsInput = document.getElementById('res-observaciones');
  const form = document.getElementById('reservation-form');
  const alertBox = document.getElementById('reservation-alert');

  if (!form) return;

  const hotels = getHotels().filter(h => h.activo);
  hotelSelect.innerHTML = hotels.map(h => `<option value="${h.id}">${escapeHtml(h.nombre)} (${escapeHtml(h.ciudad)})</option>`).join('');

  if (params.get('hotelId')) {
    hotelSelect.value = params.get('hotelId');
  }

  function populateRooms() {
    const selectedHotelId = Number(hotelSelect.value);
    const rooms = getRooms().filter(r => Number(r.hotelId) === selectedHotelId && r.estado === 'DISPONIBLE');
    roomSelect.innerHTML = rooms.length > 0
      ? rooms.map(r => `<option value="${r.id}">${escapeHtml(r.tipo)} #${escapeHtml(r.codigo)} — ${formatCOP(r.precio)}/noche (Máx. ${r.capacidad})</option>`).join('')
      : '<option value="">Sin habitaciones disponibles</option>';

    if (params.get('habitacionId') && rooms.some(r => String(r.id) === params.get('habitacionId'))) {
      roomSelect.value = params.get('habitacionId');
    }
    updateSummary();
  }

  entradaInput.min = getTodayISO();
  entradaInput.value = params.get('entrada') || getTodayISO(2);
  salidaInput.min = getTodayISO(1);
  salidaInput.value = params.get('salida') || getTodayISO(5);
  huespedesInput.value = params.get('huespedes') || '2';

  function updateSummary() {
    const hotel = getHotels().find(h => Number(h.id) === Number(hotelSelect.value));
    const room = getRooms().find(r => Number(r.id) === Number(roomSelect.value));
    const nights = calcNights(entradaInput.value, salidaInput.value);
    const validNights = nights > 0 ? nights : 0;
    const total = room ? room.precio * validNights : 0;

    document.getElementById('sum-hotel').textContent = hotel ? `${hotel.nombre} (${hotel.ciudad})` : '—';
    document.getElementById('sum-habitacion').textContent = room ? `${room.tipo} · Hab. ${room.codigo}` : '—';
    document.getElementById('sum-fechas').textContent = (entradaInput.value && salidaInput.value)
      ? `${entradaInput.value} al ${salidaInput.value}`
      : '—';
    document.getElementById('sum-noches').textContent = `${validNights} noche${validNights === 1 ? '' : 's'}`;
    document.getElementById('sum-tarifa').textContent = room ? formatCOP(room.precio) : '$0';
    document.getElementById('sum-total').textContent = formatCOP(total);

    if (room) {
      huespedesInput.max = room.capacidad;
      const calEl = document.getElementById('res-room-calendar');
      if (calEl) calEl.innerHTML = renderRoomAvailabilityCalendar(room.id);
    }
  }

  hotelSelect.addEventListener('change', populateRooms);
  [roomSelect, entradaInput, salidaInput, huespedesInput].forEach(el => el.addEventListener('change', updateSummary));
  populateRooms();

  form.addEventListener('submit', e => {
    e.preventDefault();
    alertBox.style.display = 'none';

    const hotel = getHotels().find(h => Number(h.id) === Number(hotelSelect.value));
    const room = getRooms().find(r => Number(r.id) === Number(roomSelect.value));
    const entrada = entradaInput.value;
    const salida = salidaInput.value;
    const huespedes = Number(huespedesInput.value);
    const nights = calcNights(entrada, salida);

    if (!room) {
      alertBox.className = 'alert alert-error';
      alertBox.textContent = 'Debes seleccionar una habitación disponible.';
      alertBox.style.display = 'block';
      return;
    }
    if (entrada < getTodayISO()) {
      alertBox.className = 'alert alert-error';
      alertBox.textContent = 'La fecha de entrada no puede ser anterior a hoy (RN-003).';
      alertBox.style.display = 'block';
      return;
    }
    if (nights <= 0) {
      alertBox.className = 'alert alert-error';
      alertBox.textContent = 'La fecha de salida debe ser posterior a la de entrada (RN-002).';
      alertBox.style.display = 'block';
      return;
    }
    if (huespedes < 1 || huespedes > room.capacidad) {
      alertBox.className = 'alert alert-error';
      alertBox.textContent = `El número de huéspedes debe estar entre 1 y ${room.capacidad} (RN-004).`;
      alertBox.style.display = 'block';
      return;
    }
    if (hasDateOverlap(room.id, entrada, salida)) {
      alertBox.className = 'alert alert-error';
      alertBox.textContent = 'La habitación ya tiene una reserva activa en esas fechas (RN-001).';
      alertBox.style.display = 'block';
      return;
    }

    const session = getSession();
    const userEmail = session ? session.email : 'cliente@estadia.demo';
    const userName = session ? session.nombre : 'Cliente Invitado (Demo)';
    const codeDate = entrada.replace(/-/g, '');
    const codeSuffix = String(Math.floor(1000 + Math.random() * 9000));
    const newRes = {
      id: Date.now(),
      codigo: `RES-${codeDate}-${codeSuffix}`,
      usuarioEmail: userEmail,
      usuarioNombre: userName,
      hotelId: Number(hotelSelect.value),
      habitacionId: room.id,
      fechaEntrada: entrada,
      fechaSalida: salida,
      huespedes,
      noches: nights,
      precioTotal: nights * room.precio,
      estado: 'PENDIENTE',
      observaciones: obsInput.value.trim(),
      motivoCancelacion: '',
      creadoEn: new Date().toISOString(),
    };

    const list = getReservations();
    list.unshift(newRes);
    saveReservations(list);

    document.getElementById('reservation-flow-view').style.display = 'none';
    const confirmView = document.getElementById('reservation-confirm-view');
    confirmView.style.display = 'block';
    const receiptSlot = document.getElementById('confirm-receipt-slot');
    if (receiptSlot) {
      receiptSlot.innerHTML = renderReceiptHtml(newRes, hotel, room);
    }
  });
}

function initMyReservationsPage() {
  const listContainer = document.getElementById('my-reservations-list');
  const filterEstado = document.getElementById('my-res-filter-estado');
  const alertBox = document.getElementById('my-res-alert');
  const receiptModal = document.getElementById('receipt-modal');
  const receiptModalBody = document.getElementById('receipt-modal-body');

  document.getElementById('btn-close-receipt-modal')?.addEventListener('click', () => {
    receiptModal?.classList.remove('open');
  });

  if (!listContainer) return;

  function render() {
    const session = getSession();
    const targetEmail = session ? session.email : 'cliente@estadia.demo';
    const estadoSel = filterEstado ? filterEstado.value : '';
    const hotels = getHotels();
    const rooms = getRooms();

    const items = getReservations().filter(r => {
      if (r.usuarioEmail !== targetEmail) return false;
      if (estadoSel && r.estado !== estadoSel) return false;
      return true;
    });

    if (items.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-state">
          <p><strong>No tienes reservas registradas con este filtro.</strong></p>
          <a href="hoteles.html" class="btn btn-primary">Explorar hoteles</a>
        </div>
      `;
      return;
    }

    listContainer.innerHTML = `
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Hotel y habitación</th>
              <th>Fechas</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${items.map(r => {
              const hotel = hotels.find(h => Number(h.id) === Number(r.hotelId));
              const room = rooms.find(rm => Number(rm.id) === Number(r.habitacionId));
              const canCancel = r.estado === 'PENDIENTE' || r.estado === 'CONFIRMADA';
              const badgeClass = `badge-${r.estado.toLowerCase()}`;
              return `
                <tr>
                  <td><strong>${escapeHtml(r.codigo)}</strong></td>
                  <td>
                    <div>${escapeHtml(hotel ? hotel.nombre : 'Hotel')}</div>
                    <small style="color:var(--color-text-muted);">${escapeHtml(room ? `${room.tipo} #${room.codigo}` : '')}</small>
                  </td>
                  <td>
                    <div>${escapeHtml(r.fechaEntrada)} &rarr; ${escapeHtml(r.fechaSalida)}</div>
                    <small style="color:var(--color-text-muted);">${r.noches} noches &middot; ${r.huespedes} huéspedes</small>
                  </td>
                  <td><strong>${formatCOP(r.precioTotal)}</strong></td>
                  <td><span class="badge ${badgeClass}">${escapeHtml(r.estado)}</span></td>
                  <td>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="btn btn-outline btn-sm" data-action="receipt" data-id="${r.id}">Comprobante QR</button>
                      ${canCancel ? `<button type="button" class="btn btn-danger btn-sm" data-action="cancel" data-id="${r.id}">Cancelar</button>` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;

    listContainer.querySelectorAll('[data-action="cancel"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const all = getReservations();
        const target = all.find(r => r.id === id);
        if (!target) return;

        const hoursUntilCheckIn = (new Date(`${target.fechaEntrada}T15:00:00`) - new Date()) / (1000 * 60 * 60);
        if (hoursUntilCheckIn < 24) {
          alertBox.className = 'alert alert-error';
          alertBox.textContent = 'No es posible cancelar con menos de 24 horas de anticipación. Contacta al administrador (RN-009).';
          alertBox.style.display = 'block';
          return;
        }

        if (!confirm(`¿Confirmas cancelar la reserva ${target.codigo}?`)) return;
        target.estado = 'CANCELADA';
        target.motivoCancelacion = 'Cancelada por el cliente desde la plataforma.';
        saveReservations(all);

        alertBox.className = 'alert alert-success';
        alertBox.textContent = `Reserva ${target.codigo} cancelada correctamente.`;
        alertBox.style.display = 'block';
        render();
      });
    });

    listContainer.querySelectorAll('[data-action="receipt"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const r = getReservations().find(item => item.id === id);
        if (!r || !receiptModal || !receiptModalBody) return;
        const hotel = hotels.find(h => Number(h.id) === Number(r.hotelId));
        const room = rooms.find(rm => Number(rm.id) === Number(r.habitacionId));
        receiptModalBody.innerHTML = renderReceiptHtml(r, hotel, room);
        receiptModal.classList.add('open');
      });
    });
  }

  filterEstado?.addEventListener('change', render);
  render();
}
