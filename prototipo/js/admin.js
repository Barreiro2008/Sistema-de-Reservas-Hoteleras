/**
 * Estadia — Módulo administrativo (Dashboard con estadísticas, ocupación, alertas, historial y CRUDs).
 */

function initAdminDashboard() {
  const hotels = getHotels();
  const rooms = getRooms();
  const reservations = getReservations();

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

  // Cálculo de ocupación en los próximos 7 días (datos de demostración)
  const activeRooms = rooms.filter(rm => rm.estado === 'DISPONIBLE');
  let busySlots = 0;
  const totalSlots = activeRooms.length * 7;
  for (const rm of activeRooms) {
    for (let i = 0; i < 7; i++) {
      if (isRoomOccupiedOnDate(rm.id, getTodayISO(i))) busySlots++;
    }
  }
  const occPct = totalSlots > 0 ? Math.round((busySlots / totalSlots) * 100) : 0;
  if (elOcup) elOcup.textContent = `${occPct}%`;

  // 1. Gráficas estadísticas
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
      count: reservations.filter(r => Number(r.hotelId) === Number(h.id)).length,
      color: 'var(--color-primary)',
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

  // 2. Centro de alertas administrativas
  const alertsList = document.getElementById('admin-alerts-list');
  if (alertsList) {
    const alerts = [];
    const pendingRes = reservations.filter(r => r.estado === 'PENDIENTE');
    if (pendingRes.length > 0) {
      alerts.push(`Tienes <strong>${pendingRes.length}</strong> reserva(s) pendiente(s) por confirmar.`);
    }
    const maintRooms = rooms.filter(r => r.estado !== 'DISPONIBLE');
    if (maintRooms.length > 0) {
      alerts.push(`Hay <strong>${maintRooms.length}</strong> habitación(es) en mantenimiento o inactivas.`);
    }
    const canceledRes = reservations.filter(r => r.estado === 'CANCELADA');
    if (canceledRes.length > 0) {
      alerts.push(`Se registran <strong>${canceledRes.length}</strong> cancelación(es) en el historial.`);
    }
    alertsList.innerHTML = alerts.length > 0
      ? alerts.map(a => `<li class="alert-item">${a}</li>`).join('')
      : '<li class="alert-item">Sin alertas operativas pendientes.</li>';
  }

  // 3. Calendario de ocupación (próximos 7 días)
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
    occBody.innerHTML = rooms.map(rm => {
      const hotel = hotels.find(h => Number(h.id) === Number(rm.hotelId));
      return `
        <tr>
          <td><strong>#${escapeHtml(rm.codigo)}</strong> <small style="color:var(--color-text-muted);">(${escapeHtml(hotel ? hotel.ciudad : '')})</small></td>
          ${dayCols.map(d => {
            if (rm.estado !== 'DISPONIBLE') {
              return `<td class="occupancy-cell-busy">${escapeHtml(rm.estado.slice(0, 5))}</td>`;
            }
            const busy = isRoomOccupiedOnDate(rm.id, d.iso);
            return `<td class="${busy ? 'occupancy-cell-busy' : 'occupancy-cell-free'}">${busy ? 'Ocup.' : 'Libre'}</td>`;
          }).join('')}
        </tr>
      `;
    }).join('');
  }

  // 4. Historial de acciones administrativas
  const auditList = document.getElementById('admin-audit-list');
  if (auditList) {
    const logs = getAuditLog();
    auditList.innerHTML = logs.slice(0, 6).map(item => `
      <li class="audit-item">
        <div><strong>${escapeHtml(item.accion)}</strong></div>
        <small style="color:var(--color-text-muted);">${escapeHtml(item.actor)} &middot; ${escapeHtml(item.fecha)}</small>
      </li>
    `).join('');
  }

  // 5. Reservas recientes
  const tbody = document.getElementById('dashboard-recent-tbody');
  if (!tbody) return;
  const recent = reservations.slice(0, 6);
  tbody.innerHTML = recent.map(r => {
    const hotel = hotels.find(h => Number(h.id) === Number(r.hotelId));
    const room = rooms.find(rm => Number(rm.id) === Number(r.habitacionId));
    return `
      <tr>
        <td><strong>${escapeHtml(r.codigo)}</strong></td>
        <td>${escapeHtml(r.usuarioNombre)}</td>
        <td>${escapeHtml(hotel ? hotel.nombre : '')} &middot; Hab. ${escapeHtml(room ? room.codigo : '')}</td>
        <td>${escapeHtml(r.fechaEntrada)} / ${escapeHtml(r.fechaSalida)}</td>
        <td>${formatCOP(r.precioTotal)}</td>
        <td><span class="badge badge-${r.estado.toLowerCase()}">${escapeHtml(r.estado)}</span></td>
      </tr>
    `;
  }).join('');
}

function initAdminHotels() {
  const tbody = document.getElementById('admin-hotels-tbody');
  const modal = document.getElementById('hotel-modal');
  const form = document.getElementById('hotel-form');
  const btnNew = document.getElementById('btn-new-hotel');
  const btnClose = document.getElementById('btn-close-hotel-modal');
  if (!tbody || !form) return;

  function render() {
    const hotels = getHotels();
    tbody.innerHTML = hotels.map(h => `
      <tr>
        <td><strong>${escapeHtml(h.nombre)}</strong><br /><small style="color:var(--color-text-muted);">${escapeHtml(h.tipo)}</small></td>
        <td>${escapeHtml(h.ciudad)}, ${escapeHtml(h.pais)}</td>
        <td>${escapeHtml(h.telefono)}<br /><small>${escapeHtml(h.email)}</small></td>
        <td><span class="badge ${h.activo ? 'badge-disponible' : 'badge-inactiva'}">${h.activo ? 'Activo' : 'Inactivo'}</span></td>
        <td>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-outline btn-sm" data-edit="${h.id}">Editar</button>
            <button type="button" class="btn btn-outline btn-sm" data-toggle="${h.id}">${h.activo ? 'Desactivar' : 'Activar'}</button>
          </div>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const h = getHotels().find(item => item.id === Number(btn.dataset.edit));
        if (!h) return;
        document.getElementById('hotel-id').value = h.id;
        document.getElementById('hotel-nombre').value = h.nombre;
        document.getElementById('hotel-ciudad').value = h.ciudad;
        document.getElementById('hotel-pais').value = h.pais;
        document.getElementById('hotel-direccion').value = h.direccion;
        document.getElementById('hotel-telefono').value = h.telefono;
        document.getElementById('hotel-email').value = h.email;
        document.getElementById('hotel-tipo').value = h.tipo;
        document.getElementById('hotel-descripcion').value = h.descripcion;
        document.getElementById('hotel-modal-title').textContent = 'Editar hotel';
        modal.classList.add('open');
      });
    });

    tbody.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const list = getHotels();
        const item = list.find(h => h.id === Number(btn.dataset.toggle));
        if (item) {
          item.activo = !item.activo;
          saveHotels(list);
          addAuditLog(`${item.activo ? 'Activó' : 'Desactivó'} hotel ${item.nombre}`);
          render();
        }
      });
    });
  }

  btnNew?.addEventListener('click', () => {
    form.reset();
    document.getElementById('hotel-id').value = '';
    document.getElementById('hotel-modal-title').textContent = 'Registrar nuevo hotel';
    modal.classList.add('open');
  });

  btnClose?.addEventListener('click', () => modal.classList.remove('open'));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const idVal = document.getElementById('hotel-id').value;
    const list = getHotels();
    const payload = {
      nombre: document.getElementById('hotel-nombre').value.trim(),
      ciudad: document.getElementById('hotel-ciudad').value.trim(),
      pais: document.getElementById('hotel-pais').value.trim(),
      direccion: document.getElementById('hotel-direccion').value.trim(),
      telefono: document.getElementById('hotel-telefono').value.trim(),
      email: document.getElementById('hotel-email').value.trim(),
      tipo: document.getElementById('hotel-tipo').value,
      descripcion: document.getElementById('hotel-descripcion').value.trim(),
    };

    if (idVal) {
      const idx = list.findIndex(h => h.id === Number(idVal));
      if (idx !== -1) list[idx] = { ...list[idx], ...payload };
      addAuditLog(`Editó hotel ${payload.nombre}`);
    } else {
      list.push({
        id: Date.now(),
        ...payload,
        calificacion: 4.5,
        lat: 4.65,
        lng: -74.08,
        servicios: ['Wi-Fi', 'Aire acondicionado'],
        imagen: 'assets/images/hotel-cartagena.jpg',
        activo: true,
      });
      addAuditLog(`Registró nuevo hotel ${payload.nombre}`);
    }

    saveHotels(list);
    modal.classList.remove('open');
    render();
  });

  render();
}

function initAdminRooms() {
  const tbody = document.getElementById('admin-rooms-tbody');
  const modal = document.getElementById('room-modal');
  const form = document.getElementById('room-form');
  const hotelSelect = document.getElementById('room-hotel-id');
  const filterHotel = document.getElementById('filter-room-hotel');
  const btnNew = document.getElementById('btn-new-room');
  const btnClose = document.getElementById('btn-close-room-modal');
  if (!tbody || !form) return;

  const hotels = getHotels();
  if (hotelSelect) {
    hotelSelect.innerHTML = hotels.map(h => `<option value="${h.id}">${escapeHtml(h.nombre)}</option>`).join('');
  }
  if (filterHotel) {
    filterHotel.innerHTML = `<option value="">Todos los hoteles</option>` + hotels.map(h => `<option value="${h.id}">${escapeHtml(h.nombre)}</option>`).join('');
    filterHotel.addEventListener('change', render);
  }

  function render() {
    const selectedHotel = filterHotel ? filterHotel.value : '';
    const rooms = getRooms().filter(r => !selectedHotel || String(r.hotelId) === selectedHotel);

    tbody.innerHTML = rooms.map(r => {
      const hotel = hotels.find(h => Number(h.id) === Number(r.hotelId));
      return `
        <tr>
          <td><strong>#${escapeHtml(r.codigo)}</strong></td>
          <td>${escapeHtml(hotel ? hotel.nombre : '')}</td>
          <td>${escapeHtml(r.tipo)}</td>
          <td>${r.capacidad} pers. / ${r.camas} camas</td>
          <td>${formatCOP(r.precio)}</td>
          <td><span class="badge badge-${r.estado.toLowerCase()}">${escapeHtml(r.estado)}</span></td>
          <td>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-outline btn-sm" data-edit="${r.id}">Editar</button>
              <button type="button" class="btn btn-outline btn-sm" data-cycle="${r.id}">Cambiar estado</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = getRooms().find(item => item.id === Number(btn.dataset.edit));
        if (!r) return;
        document.getElementById('room-id').value = r.id;
        document.getElementById('room-hotel-id').value = r.hotelId;
        document.getElementById('room-codigo').value = r.codigo;
        document.getElementById('room-tipo').value = r.tipo;
        document.getElementById('room-capacidad').value = r.capacidad;
        document.getElementById('room-camas').value = r.camas;
        document.getElementById('room-precio').value = r.precio;
        document.getElementById('room-estado').value = r.estado;
        document.getElementById('room-modal-title').textContent = 'Editar habitación';
        modal.classList.add('open');
      });
    });

    tbody.querySelectorAll('[data-cycle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const states = ['DISPONIBLE', 'MANTENIMIENTO', 'INACTIVA'];
        const list = getRooms();
        const r = list.find(item => item.id === Number(btn.dataset.cycle));
        if (r) {
          r.estado = states[(states.indexOf(r.estado) + 1) % states.length];
          saveRooms(list);
          addAuditLog(`Cambió habitación #${r.codigo} a estado ${r.estado}`);
          render();
        }
      });
    });
  }

  btnNew?.addEventListener('click', () => {
    form.reset();
    document.getElementById('room-id').value = '';
    document.getElementById('room-modal-title').textContent = 'Registrar habitación';
    modal.classList.add('open');
  });

  btnClose?.addEventListener('click', () => modal.classList.remove('open'));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const idVal = document.getElementById('room-id').value;
    const list = getRooms();
    const payload = {
      hotelId: Number(document.getElementById('room-hotel-id').value),
      codigo: document.getElementById('room-codigo').value.trim(),
      tipo: document.getElementById('room-tipo').value,
      capacidad: Number(document.getElementById('room-capacidad').value),
      camas: Number(document.getElementById('room-camas').value),
      precio: Number(document.getElementById('room-precio').value),
      estado: document.getElementById('room-estado').value,
    };

    if (idVal) {
      const idx = list.findIndex(r => r.id === Number(idVal));
      if (idx !== -1) list[idx] = { ...list[idx], ...payload };
      addAuditLog(`Editó habitación #${payload.codigo}`);
    } else {
      list.push({
        id: Date.now(),
        ...payload,
        servicios: ['Wi-Fi', 'TV'],
        imagen: 'assets/images/room-estandar.jpg',
        descripcion: `Habitación ${payload.tipo} con capacidad para ${payload.capacidad} personas.`,
      });
      addAuditLog(`Registró habitación #${payload.codigo}`);
    }

    saveRooms(list);
    modal.classList.remove('open');
    render();
  });

  render();
}

function initAdminReservations() {
  const tbody = document.getElementById('admin-res-tbody');
  const fEstado = document.getElementById('admin-res-estado');
  const fCodigo = document.getElementById('admin-res-codigo');
  const fFecha = document.getElementById('admin-res-fecha');
  const alertBox = document.getElementById('admin-res-alert');
  if (!tbody) return;

  function render() {
    const estado = fEstado?.value || '';
    const codigo = (fCodigo?.value || '').trim().toLowerCase();
    const fecha = fFecha?.value || '';
    const hotels = getHotels();
    const rooms = getRooms();

    const list = getReservations().filter(r => {
      if (estado && r.estado !== estado) return false;
      if (codigo && !r.codigo.toLowerCase().includes(codigo) && !r.usuarioNombre.toLowerCase().includes(codigo)) return false;
      if (fecha && (r.fechaEntrada > fecha || r.fechaSalida < fecha)) return false;
      return true;
    });

    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--color-text-muted);">No hay reservas con esos filtros.</td></tr>';
      return;
    }

    tbody.innerHTML = list.map(r => {
      const hotel = hotels.find(h => Number(h.id) === Number(r.hotelId));
      const room = rooms.find(rm => Number(rm.id) === Number(r.habitacionId));
      return `
        <tr>
          <td><strong>${escapeHtml(r.codigo)}</strong></td>
          <td>${escapeHtml(r.usuarioNombre)}<br /><small style="color:var(--color-text-muted);">${escapeHtml(r.usuarioEmail)}</small></td>
          <td>${escapeHtml(hotel ? hotel.nombre : '')}<br /><small>Hab. ${escapeHtml(room ? room.codigo : '')}</small></td>
          <td>${escapeHtml(r.fechaEntrada)} &rarr; ${escapeHtml(r.fechaSalida)}</td>
          <td>${formatCOP(r.precioTotal)}</td>
          <td><span class="badge badge-${r.estado.toLowerCase()}">${escapeHtml(r.estado)}</span></td>
          <td>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${r.estado === 'PENDIENTE' ? `<button type="button" class="btn btn-primary btn-sm" data-confirm="${r.id}">Confirmar</button>` : ''}
              ${(r.estado === 'PENDIENTE' || r.estado === 'CONFIRMADA') ? `<button type="button" class="btn btn-danger btn-sm" data-cancel="${r.id}">Cancelar</button>` : ''}
            </div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-confirm]').forEach(btn => {
      btn.addEventListener('click', () => {
        const all = getReservations();
        const item = all.find(r => r.id === Number(btn.dataset.confirm));
        if (!item) return;
        item.estado = 'CONFIRMADA';
        saveReservations(all);
        addAuditLog(`Confirmó reserva ${item.codigo}`);
        if (alertBox) {
          alertBox.className = 'alert alert-success';
          alertBox.textContent = `Reserva ${item.codigo} confirmada.`;
          alertBox.style.display = 'block';
        }
        render();
      });
    });

    tbody.querySelectorAll('[data-cancel]').forEach(btn => {
      btn.addEventListener('click', () => {
        const motivo = prompt('Ingresa el motivo obligatorio de cancelación (RN-012):');
        if (!motivo || !motivo.trim()) {
          if (alertBox) {
            alertBox.className = 'alert alert-error';
            alertBox.textContent = 'Debes indicar un motivo para cancelar la reserva (RN-012).';
            alertBox.style.display = 'block';
          }
          return;
        }
        const all = getReservations();
        const item = all.find(r => r.id === Number(btn.dataset.cancel));
        if (!item) return;
        item.estado = 'CANCELADA';
        item.motivoCancelacion = motivo.trim();
        saveReservations(all);
        addAuditLog(`Canceló reserva ${item.codigo} (${item.motivoCancelacion})`);
        if (alertBox) {
          alertBox.className = 'alert alert-success';
          alertBox.textContent = `Reserva ${item.codigo} cancelada.`;
          alertBox.style.display = 'block';
        }
        render();
      });
    });
  }

  [fEstado, fCodigo, fFecha].forEach(el => el?.addEventListener('input', render));
  fEstado?.addEventListener('change', render);
  render();
}
