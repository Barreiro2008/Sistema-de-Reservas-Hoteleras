/**
 * Estadia — Módulo administrativo integrado con /api/v1/admin/* (JWT rol ADMIN).
 */

const ROOM_TYPE_NAME_TO_ID = {
  'Estándar': 1,
  'Doble': 2,
  'Suite': 3,
  'Familiar': 4,
};

function isRoomOccupiedOnDateFromList(reservations, habitacionId, dateISO) {
  return reservations.some(r => {
    if (Number(r.habitacionId) !== Number(habitacionId)) return false;
    if (r.estado !== 'PENDIENTE' && r.estado !== 'CONFIRMADA') return false;
    return dateISO >= r.fechaEntrada && dateISO < r.fechaSalida;
  });
}

async function initAdminDashboard() {
  const session = requireAuth('ADMIN', '../../');
  if (!session) return;

  let hotels = [];
  let reservations = [];
  let rooms = [];

  try {
    const [hotelsPage, resPage] = await Promise.all([
      apiAdminListHotels(50),
      apiAdminListReservations('', 100),
    ]);
    hotels = hotelsPage.content || [];
    reservations = resPage.content || [];
    const roomLists = await Promise.all(hotels.map(h => apiAdminListRooms(h.id).catch(() => [])));
    rooms = roomLists.flat();
  } catch (err) {
    const tbody = document.getElementById('dashboard-recent-tbody');
    if (tbody) tbody.innerHTML = `<tr><td colspan="6"><div class="alert alert-error">${escapeHtml(err.message)}</div></td></tr>`;
    return;
  }

  const elTotal = document.getElementById('kpi-total-reservas');
  const elPend = document.getElementById('kpi-pendientes');
  const elConf = document.getElementById('kpi-confirmadas');
  const elHot = document.getElementById('kpi-hoteles');
  const elHab = document.getElementById('kpi-habitaciones');
  const elOcup = document.getElementById('kpi-ocupacion');

  if (elTotal) elTotal.textContent = reservations.length;
  if (elPend) elPend.textContent = reservations.filter(r => r.estado === 'PENDIENTE').length;
  if (elConf) elConf.textContent = reservations.filter(r => r.estado === 'CONFIRMADA').length;
  if (elHot) elHot.textContent = hotels.filter(h => h.activo).length;
  if (elHab) elHab.textContent = rooms.filter(rm => rm.estado === 'DISPONIBLE').length;

  const activeRooms = rooms.filter(rm => rm.estado === 'DISPONIBLE');
  let busySlots = 0;
  const totalSlots = activeRooms.length * 7;
  for (const rm of activeRooms) {
    for (let i = 0; i < 7; i++) {
      if (isRoomOccupiedOnDateFromList(reservations, rm.id, getTodayISO(i))) busySlots++;
    }
  }
  const occPct = totalSlots > 0 ? Math.round((busySlots / totalSlots) * 100) : 0;
  if (elOcup) elOcup.textContent = `${occPct}%`;

  const statsContainer = document.getElementById('admin-stats-chart');
  if (statsContainer) {
    const total = Math.max(reservations.length, 1);
    const statuses = [
      { label: 'Confirmadas', count: reservations.filter(r => r.estado === 'CONFIRMADA').length, color: 'var(--color-success)' },
      { label: 'Pendientes', count: reservations.filter(r => r.estado === 'PENDIENTE').length, color: 'var(--color-warning)' },
      { label: 'Canceladas', count: reservations.filter(r => r.estado === 'CANCELADA').length, color: 'var(--color-danger)' },
    ];
    const hotelRows = hotels.map(h => ({
      label: h.nombre,
      count: reservations.filter(r => r.hotelNombre === h.nombre).length,
    }));

    statsContainer.innerHTML = `
      <div class="bar-chart">
        ${statuses.map(s => `
          <div class="bar-row">
            <div class="bar-row-head"><span>${s.label}</span><span>${s.count}</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((s.count / total) * 100)}%; background:${s.color};"></div></div>
          </div>
        `).join('')}
        <hr style="border:none; border-top:1px solid var(--color-border); margin:6px 0;" />
        ${hotelRows.map(hr => `
          <div class="bar-row">
            <div class="bar-row-head"><span>${escapeHtml(hr.label)}</span><span>${hr.count} res.</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((hr.count / total) * 100)}%;"></div></div>
          </div>
        `).join('')}
      </div>
    `;
  }

  const occHead = document.getElementById('admin-occupancy-head');
  const occBody = document.getElementById('admin-occupancy-tbody');
  if (occHead && occBody) {
    const dayCols = [];
    for (let i = 0; i < 7; i++) {
      const iso = getTodayISO(i);
      const label = new Date(`${iso}T00:00:00`).toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
      dayCols.push({ iso, label });
    }
    occHead.innerHTML = `<tr><th>Habitación</th>${dayCols.map(d => `<th>${d.label}</th>`).join('')}</tr>`;
    occBody.innerHTML = rooms.map(rm => `
      <tr>
        <td><strong>#${escapeHtml(rm.codigo)}</strong> <small style="color:var(--color-text-muted);">(${escapeHtml(rm.hotelNombre)})</small></td>
        ${dayCols.map(d => {
          if (rm.estado !== 'DISPONIBLE') {
            return `<td class="occupancy-cell-busy">${escapeHtml(rm.estado.slice(0, 5))}</td>`;
          }
          const busy = isRoomOccupiedOnDateFromList(reservations, rm.id, d.iso);
          return `<td class="${busy ? 'occupancy-cell-busy' : 'occupancy-cell-free'}">${busy ? 'Ocup.' : 'Libre'}</td>`;
        }).join('')}
      </tr>
    `).join('');
  }

  const tbody = document.getElementById('dashboard-recent-tbody');
  if (!tbody) return;
  const recent = reservations.slice(0, 6);
  tbody.innerHTML = recent.length === 0
    ? '<tr><td colspan="6" style="text-align:center; padding:18px; color:var(--color-text-muted);">No hay reservas registradas aún.</td></tr>'
    : recent.map(r => `
      <tr>
        <td><strong>${escapeHtml(r.codigoReserva)}</strong></td>
        <td>${escapeHtml(r.clienteNombre)}</td>
        <td>${escapeHtml(r.hotelNombre)} &middot; Hab. ${escapeHtml(r.habitacionCodigo)}</td>
        <td>${escapeHtml(r.fechaEntrada)} / ${escapeHtml(r.fechaSalida)}</td>
        <td>${formatCOP(r.precioTotal)}</td>
        <td><span class="badge badge-${String(r.estado || '').toLowerCase()}">${escapeHtml(r.estado)}</span></td>
      </tr>
    `).join('');
}

async function initAdminHotels() {
  const session = requireAuth('ADMIN', '../../');
  if (!session) return;

  const tbody = document.getElementById('admin-hotels-tbody');
  const modal = document.getElementById('hotel-modal');
  const form = document.getElementById('hotel-form');
  const modalTitle = document.getElementById('hotel-modal-title');
  if (!tbody || !form) return;

  let hotels = [];

  async function render() {
    try {
      const page = await apiAdminListHotels(50);
      hotels = page.content || [];
    } catch (err) {
      tbody.innerHTML = `<tr><td colspan="5"><div class="alert alert-error">${escapeHtml(err.message)}</div></td></tr>`;
      return;
    }

    tbody.innerHTML = hotels.map(h => `
      <tr>
        <td><strong>${escapeHtml(h.nombre)}</strong><br /><small style="color:var(--color-text-muted);">${escapeHtml(h.servicios || '')}</small></td>
        <td>${escapeHtml(h.ciudad)}, ${escapeHtml(h.pais)}<br /><small style="color:var(--color-text-muted);">${escapeHtml(h.direccion)}</small></td>
        <td>${escapeHtml(h.telefono)}<br /><small>${escapeHtml(h.emailContacto)}</small></td>
        <td><span class="badge ${h.activo ? 'badge-disponible' : 'badge-cancelada'}">${h.activo ? 'ACTIVO' : 'INACTIVO'}</span></td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" data-edit="${h.id}">Editar</button>
            <button type="button" class="btn ${h.activo ? 'btn-danger' : 'btn-primary'} btn-sm" data-toggle="${h.id}">
              ${h.activo ? 'Desactivar' : 'Activar'}
            </button>
          </div>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const h = hotels.find(item => item.id === Number(btn.dataset.edit));
        if (!h) return;
        document.getElementById('hotel-id').value = h.id;
        document.getElementById('hotel-nombre').value = h.nombre;
        document.getElementById('hotel-ciudad').value = h.ciudad;
        document.getElementById('hotel-pais').value = h.pais;
        document.getElementById('hotel-direccion').value = h.direccion;
        document.getElementById('hotel-telefono').value = h.telefono;
        document.getElementById('hotel-email').value = h.emailContacto;
        document.getElementById('hotel-descripcion').value = h.descripcion;
        modalTitle.textContent = 'Editar hotel';
        modal.classList.add('open');
      });
    });

    tbody.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.toggle);
        const h = hotels.find(item => item.id === id);
        if (!h) return;
        try {
          await apiAdminToggleHotel(id, !h.activo);
          await render();
        } catch (err) {
          alert(err.message);
        }
      });
    });
  }

  document.getElementById('btn-new-hotel')?.addEventListener('click', () => {
    form.reset();
    document.getElementById('hotel-id').value = '';
    document.getElementById('hotel-pais').value = 'Colombia';
    modalTitle.textContent = 'Registrar nuevo hotel';
    modal.classList.add('open');
  });

  document.getElementById('btn-close-hotel-modal')?.addEventListener('click', () => {
    modal.classList.remove('open');
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const idVal = document.getElementById('hotel-id').value;
    const existing = idVal ? hotels.find(h => h.id === Number(idVal)) : null;

    const payload = {
      nombre: document.getElementById('hotel-nombre').value.trim(),
      ciudad: document.getElementById('hotel-ciudad').value.trim(),
      pais: document.getElementById('hotel-pais').value.trim(),
      direccion: document.getElementById('hotel-direccion').value.trim(),
      telefono: document.getElementById('hotel-telefono').value.trim(),
      emailContacto: document.getElementById('hotel-email').value.trim(),
      descripcion: document.getElementById('hotel-descripcion').value.trim(),
      imagenUrl: existing?.imagenUrl || 'assets/images/hotel-bogota.jpg',
      servicios: existing?.servicios || 'Wi-Fi, Parqueadero, Desayuno incluido',
    };

    try {
      if (idVal) {
        await apiAdminUpdateHotel(Number(idVal), payload);
      } else {
        await apiAdminCreateHotel(payload);
      }
      modal.classList.remove('open');
      await render();
    } catch (err) {
      alert(err.message);
    }
  });

  await render();
}

async function initAdminRooms() {
  const session = requireAuth('ADMIN', '../../');
  if (!session) return;

  const tbody = document.getElementById('admin-rooms-tbody');
  const filterHotel = document.getElementById('filter-room-hotel');
  const modal = document.getElementById('room-modal');
  const form = document.getElementById('room-form');
  const modalTitle = document.getElementById('room-modal-title');
  const roomHotelSelect = document.getElementById('room-hotel-id');
  if (!tbody || !form) return;

  let hotels = [];
  let rooms = [];

  try {
    const page = await apiAdminListHotels(50);
    hotels = page.content || [];
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="alert alert-error">${escapeHtml(err.message)}</div></td></tr>`;
    return;
  }

  const hotelOptions = hotels.map(h => `<option value="${h.id}">${escapeHtml(h.nombre)} (${escapeHtml(h.ciudad)})</option>`).join('');
  if (filterHotel) filterHotel.innerHTML = `<option value="">Todos los hoteles</option>${hotelOptions}`;
  if (roomHotelSelect) roomHotelSelect.innerHTML = hotelOptions;

  async function render() {
    const selectedHotelId = filterHotel ? filterHotel.value : '';
    try {
      if (selectedHotelId) {
        rooms = await apiAdminListRooms(Number(selectedHotelId));
      } else {
        const lists = await Promise.all(hotels.map(h => apiAdminListRooms(h.id).catch(() => [])));
        rooms = lists.flat();
      }
    } catch (err) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="alert alert-error">${escapeHtml(err.message)}</div></td></tr>`;
      return;
    }

    tbody.innerHTML = rooms.map(r => {
      const badgeClass = r.estado === 'DISPONIBLE'
        ? 'badge-disponible'
        : (r.estado === 'MANTENIMIENTO' ? 'badge-pendiente' : 'badge-cancelada');
      return `
        <tr>
          <td><strong>#${escapeHtml(r.codigo)}</strong></td>
          <td>${escapeHtml(r.hotelNombre)}</td>
          <td>${escapeHtml(r.tipoNombre)}</td>
          <td>${r.capacidadMaxima} pers. / ${r.numeroCamas} camas</td>
          <td><strong>${formatCOP(r.precioPorNoche)}</strong></td>
          <td><span class="badge ${badgeClass}">${escapeHtml(r.estado)}</span></td>
          <td>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" data-edit-room="${r.id}">Editar</button>
              <button type="button" class="btn btn-outline btn-sm" data-toggle-room="${r.id}">
                ${r.estado === 'DISPONIBLE' ? 'Mantenimiento' : 'Habilitar'}
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-edit-room]').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = rooms.find(item => item.id === Number(btn.dataset.editRoom));
        if (!r) return;
        document.getElementById('room-id').value = r.id;
        document.getElementById('room-hotel-id').value = r.hotelId;
        document.getElementById('room-codigo').value = r.codigo;
        document.getElementById('room-tipo').value = r.tipoNombre;
        document.getElementById('room-capacidad').value = r.capacidadMaxima;
        document.getElementById('room-camas').value = r.numeroCamas;
        document.getElementById('room-precio').value = r.precioPorNoche;
        document.getElementById('room-estado').value = r.estado;
        modalTitle.textContent = 'Editar habitación';
        modal.classList.add('open');
      });
    });

    tbody.querySelectorAll('[data-toggle-room]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.toggleRoom);
        const r = rooms.find(item => item.id === id);
        if (!r) return;
        const nextEstado = r.estado === 'DISPONIBLE' ? 'MANTENIMIENTO' : 'DISPONIBLE';
        try {
          await apiAdminChangeRoomState(id, nextEstado);
          await render();
        } catch (err) {
          alert(err.message);
        }
      });
    });
  }

  document.getElementById('btn-new-room')?.addEventListener('click', () => {
    form.reset();
    document.getElementById('room-id').value = '';
    modalTitle.textContent = 'Registrar habitación';
    modal.classList.add('open');
  });

  document.getElementById('btn-close-room-modal')?.addEventListener('click', () => {
    modal.classList.remove('open');
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const idVal = document.getElementById('room-id').value;
    const tipoNombre = document.getElementById('room-tipo').value;
    const tipoHabitacionId = ROOM_TYPE_NAME_TO_ID[tipoNombre] || 1;
    const capacidadMaxima = Number(document.getElementById('room-capacidad').value);
    const estadoDeseado = document.getElementById('room-estado').value;

    const payload = {
      hotelId: Number(document.getElementById('room-hotel-id').value),
      tipoHabitacionId,
      codigo: document.getElementById('room-codigo').value.trim(),
      capacidadMaxima,
      numeroCamas: Number(document.getElementById('room-camas').value),
      precioPorNoche: Number(document.getElementById('room-precio').value),
      descripcion: `Habitación ${tipoNombre} con capacidad para ${capacidadMaxima} personas.`,
      servicios: 'Wi-Fi, TV, Aire acondicionado',
    };

    try {
      let saved;
      if (idVal) {
        saved = await apiAdminUpdateRoom(Number(idVal), payload);
      } else {
        saved = await apiAdminCreateRoom(payload);
      }
      if (saved && saved.estado !== estadoDeseado) {
        await apiAdminChangeRoomState(saved.id, estadoDeseado);
      }
      modal.classList.remove('open');
      await render();
    } catch (err) {
      alert(err.message);
    }
  });

  filterHotel?.addEventListener('change', render);
  await render();
}

async function initAdminReservations() {
  const session = requireAuth('ADMIN', '../../');
  if (!session) return;

  const tbody = document.getElementById('admin-res-tbody');
  const fEstado = document.getElementById('admin-res-estado');
  const fCodigo = document.getElementById('admin-res-codigo');
  const fFecha = document.getElementById('admin-res-fecha');
  const alertBox = document.getElementById('admin-res-alert');
  if (!tbody) return;

  let allReservations = [];

  async function loadFromApi() {
    try {
      const page = await apiAdminListReservations(fEstado?.value || '', 100);
      allReservations = page.content || [];
      renderTable();
    } catch (err) {
      showAlert(alertBox, 'error', err.message);
    }
  }

  function renderTable() {
    const codigo = (fCodigo?.value || '').trim().toLowerCase();
    const fecha = fFecha?.value || '';

    const list = allReservations.filter(r => {
      if (codigo && !r.codigoReserva.toLowerCase().includes(codigo) && !r.clienteNombre.toLowerCase().includes(codigo)) {
        return false;
      }
      if (fecha && (r.fechaEntrada > fecha || r.fechaSalida < fecha)) return false;
      return true;
    });

    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--color-text-muted);">No hay reservas con esos filtros.</td></tr>';
      return;
    }

    tbody.innerHTML = list.map(r => `
      <tr>
        <td><strong>${escapeHtml(r.codigoReserva)}</strong></td>
        <td>${escapeHtml(r.clienteNombre)}<br /><small style="color:var(--color-text-muted);">${escapeHtml(r.clienteEmail)}</small></td>
        <td>${escapeHtml(r.hotelNombre)}<br /><small>Hab. ${escapeHtml(r.habitacionCodigo)}</small></td>
        <td>${escapeHtml(r.fechaEntrada)} &rarr; ${escapeHtml(r.fechaSalida)}</td>
        <td>${formatCOP(r.precioTotal)}</td>
        <td><span class="badge badge-${String(r.estado || '').toLowerCase()}">${escapeHtml(r.estado)}</span></td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${r.estado === 'PENDIENTE' ? `<button type="button" class="btn btn-primary btn-sm" data-confirm="${r.id}">Confirmar</button>` : ''}
            ${(r.estado === 'PENDIENTE' || r.estado === 'CONFIRMADA') ? `<button type="button" class="btn btn-danger btn-sm" data-cancel="${r.id}">Cancelar</button>` : ''}
          </div>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-confirm]').forEach(btn => {
      btn.addEventListener('click', async () => {
        hideAlert(alertBox);
        try {
          const updated = await apiAdminConfirmReservation(Number(btn.dataset.confirm));
          showAlert(alertBox, 'success', `Reserva ${updated.codigoReserva} confirmada.`);
          await loadFromApi();
        } catch (err) {
          showAlert(alertBox, 'error', err.message);
        }
      });
    });

    tbody.querySelectorAll('[data-cancel]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const motivo = prompt('Ingresa el motivo obligatorio de cancelación (RN-012):');
        if (!motivo || !motivo.trim()) {
          showAlert(alertBox, 'error', 'Debes indicar un motivo para cancelar la reserva (RN-012).');
          return;
        }
        hideAlert(alertBox);
        try {
          const updated = await apiAdminCancelReservation(Number(btn.dataset.cancel), motivo.trim());
          showAlert(alertBox, 'success', `Reserva ${updated.codigoReserva} cancelada.`);
          await loadFromApi();
        } catch (err) {
          showAlert(alertBox, 'error', err.message);
        }
      });
    });
  }

  fEstado?.addEventListener('change', loadFromApi);
  fCodigo?.addEventListener('input', renderTable);
  fFecha?.addEventListener('input', renderTable);
  await loadFromApi();
}
