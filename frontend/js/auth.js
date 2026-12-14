/**
 * Estadia — Módulo de autenticación integrado con JWT (/api/v1/auth).
 */

function initPasswordToggles() {
  document.querySelectorAll('[data-toggle-password]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.togglePassword;
      const input = document.getElementById(targetId);
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.setAttribute('aria-label', isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
    });
  });
}

function initLoginPage() {
  initPasswordToggles();
  const form = document.getElementById('login-form');
  const alertBox = document.getElementById('login-alert');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    hideAlert(alertBox);

    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    if (!email || !email.includes('@')) {
      showAlert(alertBox, 'error', 'Ingresa un correo electrónico válido.');
      return;
    }
    if (!password) {
      showAlert(alertBox, 'error', 'Ingresa tu contraseña.');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const auth = await apiAuthLogin(email, password);
      setSession({
        token: auth.token,
        email: auth.email,
        nombre: auth.nombre,
        rol: auth.rol,
      });

      const params = new URLSearchParams(window.location.search);
      const redirect = params.get('redirect');
      if (redirect) {
        window.location.href = redirect;
      } else {
        window.location.href = auth.rol === 'ADMIN' ? 'admin/dashboard.html' : 'mis-reservas.html';
      }
    } catch (err) {
      showAlert(alertBox, 'error', err.message || 'Credenciales inválidas.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function initRegisterPage() {
  initPasswordToggles();
  const form = document.getElementById('register-form');
  const alertBox = document.getElementById('register-alert');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    hideAlert(alertBox);

    const nombreCompleto = document.getElementById('reg-nombre').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const telefono = document.getElementById('reg-telefono').value.trim();
    const docInput = document.getElementById('reg-documento');
    const documentoIdentidad = docInput ? docInput.value.trim() : '';
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    const aceptaDatos = document.getElementById('reg-politica').checked;

    const errors = [];
    if (nombreCompleto.length < 3) errors.push('El nombre completo debe tener al menos 3 caracteres.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Ingresa un correo electrónico válido.');
    if (telefono.length < 7) errors.push('El teléfono debe tener mínimo 7 dígitos.');
    if (documentoIdentidad.length < 5) errors.push('Ingresa un documento de identidad válido.');
    if (password.length < 8) errors.push('La contraseña debe tener mínimo 8 caracteres.');
    if (password !== confirm) errors.push('Las contraseñas no coinciden.');
    if (!aceptaDatos) errors.push('Debes aceptar la política de tratamiento de datos personales.');

    if (errors.length > 0) {
      showAlert(alertBox, 'error', errors[0]);
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const auth = await apiAuthRegister({
        nombreCompleto,
        email,
        telefono,
        documentoIdentidad,
        password,
      });

      setSession({
        token: auth.token,
        email: auth.email,
        nombre: auth.nombre,
        rol: auth.rol,
      });

      showAlert(alertBox, 'success', 'Cuenta creada correctamente. Redirigiendo...');
      setTimeout(() => {
        window.location.href = 'mis-reservas.html';
      }, 600);
    } catch (err) {
      showAlert(alertBox, 'error', err.message || 'No se pudo completar el registro.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
