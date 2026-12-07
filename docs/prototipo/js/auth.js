/**
 * Estadia — Módulo de autenticación (Inicio de sesión y Registro de demostración).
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

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (alertBox) alertBox.style.display = 'none';

    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email && u.password === password);

    if (!user) {
      if (alertBox) {
        alertBox.className = 'alert alert-error';
        alertBox.textContent = 'Correo o contraseña incorrectos. Verifica tus datos e intenta nuevamente.';
        alertBox.style.display = 'block';
      }
      return;
    }

    setSession({ id: user.id, nombre: user.nombre, email: user.email, rol: user.rol });
    window.location.href = user.rol === 'ADMIN' ? 'admin/dashboard.html' : 'mis-reservas.html';
  });
}

function initRegisterPage() {
  initPasswordToggles();
  const form = document.getElementById('register-form');
  const alertBox = document.getElementById('register-alert');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (alertBox) alertBox.style.display = 'none';

    const nombre = document.getElementById('reg-nombre').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const telefono = document.getElementById('reg-telefono').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    const aceptaDatos = document.getElementById('reg-politica').checked;

    const errors = [];
    if (nombre.length < 3) errors.push('El nombre completo debe tener al menos 3 caracteres.');
    if (!email.includes('@')) errors.push('Ingresa un correo electrónico válido.');
    if (telefono.length < 7) errors.push('Ingresa un número de teléfono válido.');
    if (password.length < 8) errors.push('La contraseña debe tener mínimo 8 caracteres.');
    if (password !== confirm) errors.push('Las contraseñas no coinciden.');
    if (!aceptaDatos) errors.push('Debes aceptar la política de tratamiento de datos personales.');

    if (errors.length > 0) {
      alertBox.className = 'alert alert-error';
      alertBox.textContent = errors[0];
      alertBox.style.display = 'block';
      return;
    }

    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email)) {
      alertBox.className = 'alert alert-error';
      alertBox.textContent = 'Este correo electrónico ya se encuentra registrado.';
      alertBox.style.display = 'block';
      return;
    }

    const newUser = {
      id: Date.now(),
      nombre,
      email,
      telefono,
      password,
      rol: 'CLIENTE',
    };
    users.push(newUser);
    saveUsers(users);
    setSession({ id: newUser.id, nombre: newUser.nombre, email: newUser.email, rol: newUser.rol });

    alertBox.className = 'alert alert-success';
    alertBox.textContent = 'Cuenta creada correctamente. Redirigiendo a tus reservas...';
    alertBox.style.display = 'block';
    setTimeout(() => {
      window.location.href = 'mis-reservas.html';
    }, 800);
  });
}
