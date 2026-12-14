/**
 * Estadia — Módulo de flujo de reserva y "Mis reservas" integrado con /api/v1/reservas.
 */

function renderReceiptHtml(res) {
  return `
    <div class="receipt-card">
      <div class="receipt-header">
        <div>
          <strong style="font-size:1.1rem;">Comprobante de Reserva — Estadia</strong>
          <div style="font-size:0.84rem; opacity:0.9;">Código único: ${escapeHtml(res.codigoReserva)}</div>
        </div>
        <span class="badge badge-${String(res.estado || '').toLowerCase()}">${escapeHtml(res.estado)}</span>
      </div>
      <div class="receipt-body" style="grid-template-columns:1fr;">
        <div style="display:flex; flex-direction:column; gap:8px; font-size:0.94rem;">
          <div><strong>Huésped titular:</strong> ${escapeHtml(res.clienteNombre)} (${escapeHtml(res.clienteEmail)})</div>
          <div><strong>Hotel:</strong> ${escapeHtml(res.hotelNombre)}</div>
          <div><strong>Habitación:</strong> #${escapeHtml(res.habitacionCodigo)}</div>
          <div><strong>Check-in:</strong> ${escapeHtml(res.fechaEntrada)} &middot; <strong>Check-out:</strong> ${escapeHtml(res.fechaSalida)}</div>
          <div><strong>Estadía:</strong> ${res.cantidadNoches} noche${res.cantidadNoches === 1 ? '' : 's'} &middot; ${res.numeroHuespedes} huésped${res.numeroHuespedes === 1 ? '' : 'es'}</div>
          <div><strong>Total calculado:</strong> <strong style="font-size:1.15rem; color:var(--color-primary);">${formatCOP(res.precioTotal)}</strong></div>
          ${res.observaciones ? `<div><strong>Observaciones:</strong> ${escapeHtml(res.observaciones)}</div>` : ''}
          ${res.motivoCancelacion ? `<div><strong>Motivo cancelación:</strong> ${escapeHtml(res.motivoCancelacion)}</div>` : ''}
        </div>
      </div>
    </div>
  `;
}

async function initReservationPage() {
  const session = requireAuth(null, '../');
  if (!session) return;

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

  let hotels = [];
  let currentRooms = [];

  try {
    const page = await apiListPublicHotels('', 50);
    hotels = page.content || [];
  } catch (err) {
    showAlert(alertBox, 'error', err.message);
    return;
  }

  hotelSelect.innerHTML = hotels.map(h => `<option value="${h.id}">${escapeHtml(h.nombre)} (${escapeHtml(h.ciudad)})</option>`).join('');
  if (params.get('hotelId') && hotels.some(h => String(h.id) === params.get('hotelId'))) {
    hotelSelect.value = params.get('hotelId');
  }

  async function populateRooms() {
    const selectedHotelId = Number(hotelSelect.value);
    if (!selectedHotelId) {
      currentRooms = [];
      roomSelect.innerHTML = '<option value="">Sin habitaciones disponibles</option>';
      updateSummary();
      return;
    }

    try {
      currentRooms = await apiListPublicRooms(selectedHotelId);
    } catch (err) {
      currentRooms = [];
      showAlert(alertBox, 'error', err.message);
    }

    roomSelect.innerHTML = currentRooms.length > 0
      ? currentRooms.map(r => `<option value="${r.id}">${escapeHtml(r.tipoNombre)} #${escapeHtml(r.codigo)} — ${formatCOP(r.precioPorNoche)}/noche (Máx. ${r.capacidadMaxima})</option>`).join('')
      : '<option value="">Sin habitaciones disponibles</option>';

    if (params.get('habitacionId') && currentRooms.some(r => String(r.id) === params.get('habitacionId'))) {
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
    const hotel = hotels.find(h => Number(h.id) === Number(hotelSelect.value));
    const room = currentRooms.find(r => Number(r.id) === Number(roomSelect.value));
    const nights = calcNights(entradaInput.value, salidaInput.value);
    const validNights = nights > 0 ? nights : 0;
    const price = room ? Number(room.precioPorNoche) : 0;
    const total = price * validNights;

    document.getElementById('sum-hotel').textContent = hotel ? `${hotel.nombre} (${hotel.ciudad})` : '—';
    document.getElementById('sum-habitacion').textContent = room ? `${room.tipoNombre} · Hab. ${room.codigo}` : '—';
    document.getElementById('sum-fechas').textContent = (entradaInput.value && salidaInput.value)
      ? `${entradaInput.value} al ${salidaInput.value}`
      : '—';
    document.getElementById('sum-noches').textContent = `${validNights} noche${validNights === 1 ? '' : 's'}`;
    document.getElementById('sum-tarifa').textContent = room ? formatCOP(price) : '$0';
    document.getElementById('sum-total').textContent = formatCOP(total);

    if (room) {
      huespedesInput.max = room.capacidadMaxima;
    }
  }

  hotelSelect.addEventListener('change', populateRooms);
  [roomSelect, entradaInput, salidaInput, huespedesInput].forEach(el => el.addEventListener('change', updateSummary));
  await populateRooms();

  form.addEventListener('submit', async e => {
    e.preventDefault();
    hideAlert(alertBox);

    const room = currentRooms.find(r => Number(r.id) === Number(roomSelect.value));
    const entrada = entradaInput.value;
    const salida = salidaInput.value;
    const huespedes = Number(huespedesInput.value);
    const nights = calcNights(entrada, salida);

    if (!room) {
      showAlert(alertBox, 'error', 'Debes seleccionar una habitación disponible.');
      return;
    }
    if (entrada < getTodayISO()) {
      showAlert(alertBox, 'error', 'La fecha de entrada no puede ser anterior a hoy (RN-003).');
      return;
    }
    if (nights <= 0) {
      showAlert(alertBox, 'error', 'La fecha de salida debe ser posterior a la de entrada (RN-002).');
      return;
    }
    if (huespedes < 1 || huespedes > room.capacidadMaxima) {
      showAlert(alertBox, 'error', `El número de huéspedes debe estar entre 1 y ${room.capacidadMaxima} (RN-004).`);
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const created = await apiCreateReservation({
        habitacionId: room.id,
        fechaEntrada: entrada,
        fechaSalida: salida,
        numeroHuespedes: huespedes,
        observaciones: obsInput.value.trim() || null,
      });

      document.getElementById('reservation-flow-view').style.display = 'none';
      const confirmView = document.getElementById('reservation-confirm-view');
      confirmView.style.display = 'block';
      const receiptSlot = document.getElementById('confirm-receipt-slot');
      if (receiptSlot) {
        receiptSlot.innerHTML = renderReceiptHtml(created);
      }
    } catch (err) {
      showAlert(alertBox, 'error', err.message || 'No se pudo registrar la reserva.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

async function initMyReservationsPage() {
  const session = requireAuth(null, '../');
  if (!session) return;

  const listContainer = document.getElementById('my-reservations-list');
  const filterEstado = document.getElementById('my-res-filter-estado');
  const alertBox = document.getElementById('my-res-alert');
  const receiptModal = document.getElementById('receipt-modal');
  const receiptModalBody = document.getElementById('receipt-modal-body');

  document.getElementById('btn-close-receipt-modal')?.addEventListener('click', () => {
    receiptModal?.classList.remove('open');
  });

  if (!listContainer) return;

  async function render() {
    const estadoSel = filterEstado ? filterEstado.value : '';
    listContainer.innerHTML = '<div class="empty-state">Cargando tus reservas...</div>';

    let items = [];
    try {
      const page = await apiListMyReservations(estadoSel, 50);
      items = page.content || [];
    } catch (err) {
      showAlert(alertBox, 'error', err.message);
      listContainer.innerHTML = '';
      return;
    }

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
              const canCancel = r.estado === 'PENDIENTE' || r.estado === 'CONFIRMADA';
              const badgeClass = `badge-${String(r.estado || '').toLowerCase()}`;
              return `
                <tr>
                  <td><strong>${escapeHtml(r.codigoReserva)}</strong></td>
                  <td>
                    <div>${escapeHtml(r.hotelNombre)}</div>
                    <small style="color:var(--color-text-muted);">Hab. #${escapeHtml(r.habitacionCodigo)}</small>
                  </td>
                  <td>
                    <div>${escapeHtml(r.fechaEntrada)} &rarr; ${escapeHtml(r.fechaSalida)}</div>
                    <small style="color:var(--color-text-muted);">${r.cantidadNoches} noches &middot; ${r.numeroHuespedes} huéspedes</small>
                  </td>
                  <td><strong>${formatCOP(r.precioTotal)}</strong></td>
                  <td><span class="badge ${badgeClass}">${escapeHtml(r.estado)}</span></td>
                  <td>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="btn btn-outline btn-sm" data-action="receipt" data-id="${r.id}">Comprobante</button>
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
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.id);
        const target = items.find(r => r.id === id);
        if (!target) return;

        if (!confirm(`¿Confirmas cancelar la reserva ${target.codigoReserva}?`)) return;
        hideAlert(alertBox);

        try {
          await apiCancelMyReservation(id, 'Cancelada por el cliente desde la plataforma.');
          showAlert(alertBox, 'success', `Reserva ${target.codigoReserva} cancelada correctamente.`);
          await render();
        } catch (err) {
          showAlert(alertBox, 'error', err.message);
        }
      });
    });

    listContainer.querySelectorAll('[data-action="receipt"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const r = items.find(item => item.id === id);
        if (!r || !receiptModal || !receiptModalBody) return;
        receiptModalBody.innerHTML = renderReceiptHtml(r);
        receiptModal.classList.add('open');
      });
    });
  }

  filterEstado?.addEventListener('change', render);
  await render();
}
