# Especificación UX/UI y Prototipos de Interfaces

## 1. Lineamientos generales de diseño

- **Enfoque:** Diseño limpio, moderno, responsivo (escritorio ≥ 1280 px, tablet 768 px, móvil ≥ 360 px) y accesible (contraste legible, etiquetas explícitas en formularios, navegación por teclado).
- **Jerarquía visual:** Barra de navegación superior fija (logo, buscador rápido, enlaces según rol, campana de notificaciones y menú de perfil); contenido principal en tarjetas o tablas claras; acciones primarias destacadas y acciones destructivas (cancelar/desactivar) con confirmación previa.
- **Navegación por rol:**
  - *Visitante:* Inicio, Catálogo de hoteles, Iniciar sesión, Registrarse.
  - *Cliente:* Inicio, Catálogo de hoteles, Mis reservas, Notificaciones, Mi perfil, Cerrar sesión.
  - *Administrador:* Panel administrativo, Gestión de hoteles, Gestión de habitaciones, Gestión de reservas, Gestión de usuarios, Reportes, Mi perfil, Cerrar sesión.

---

## 2. Especificación de las 15 interfaces del sistema

### 2.1. Página de inicio
- **Componentes:** Hero con buscador rápido (ciudad, fecha entrada, fecha salida, huéspedes), sección de hoteles destacados, guía breve de 3 pasos ("Busca → Elige habitación → Reserva").
- **Validaciones:** Fecha de entrada ≥ hoy; fecha de salida > entrada antes de enviar búsqueda.
- **Estado vacío:** Si aún no hay hoteles activos, muestra mensaje "Próximamente nuevos hoteles disponibles".
- **Mensajes:** Error si rango de fechas es inválido ("La fecha de salida debe ser posterior a la de entrada").

### 2.2. Inicio de sesión
- **Componentes:** Tarjeta centrada con campos `Correo electrónico` y `Contraseña` (botón mostrar/ocultar), botón primario "Ingresar" y enlace a Registro.
- **Validaciones:** Formato de correo válido, contraseña obligatoria.
- **Errores / Éxito:** Error `401`: "Correo o contraseña incorrectos" (sin revelar cuál falló). Éxito: redirección al catálogo (Cliente) o al Panel administrativo (Admin).

### 2.3. Registro
- **Componentes:** Formulario con `Nombre completo`, `Correo electrónico`, `Teléfono`, `Documento de identidad`, `Contraseña` y `Confirmar contraseña`.
- **Validaciones:** Longitud mínima de nombre (3) y contraseña (8), coincidencia de contraseñas, correo válido.
- **Errores / Éxito:** Error `409`: "Este correo ya se encuentra registrado". Éxito: mensaje "Cuenta creada exitosamente" y redirección al login.

### 2.4. Catálogo de hoteles
- **Componentes:** Barra lateral/superior de filtros (ubicación, fechas, precio min/max, capacidad), grilla de tarjetas de hotel (imagen, nombre, ciudad, servicios principales, tarifa desde, botón "Ver hotel") y paginación.
- **Estado vacío:** Ilustración/ícono + "No encontramos hoteles con esos criterios" + botón "Limpiar filtros".
- **Errores:** Alerta si `precioMin > precioMax`.

### 2.5. Detalle del hotel
- **Componentes:** Galería/imagen principal, nombre, ubicación completa, descripción, lista de servicios (badges), datos de contacto (teléfono, correo) y listado de habitaciones del hotel con selector de fechas.
- **Estado vacío:** Si el hotel no tiene habitaciones `DISPONIBLE`: "Este hotel no cuenta con habitaciones habilitadas en este momento".

### 2.6. Consulta de habitaciones
- **Componentes:** Tarjetas o filas comparativas por habitación: código, tipo (Estándar, Doble, Suite), capacidad máxima, camas, amenidades, precio por noche, badge de disponibilidad para las fechas elegidas y botón "Reservar".
- **Validaciones:** Solicita fechas para calcular disponibilidad exacta y total estimado.
- **Estado vacío / Error:** Si la habitación está ocupada en las fechas seleccionadas, muestra badge "No disponible en estas fechas" y deshabilita el botón de reserva.

### 2.7. Formulario de reserva
- **Componentes:** Resumen lateral fijo (hotel, habitación, precio por noche, noches calculadas, total estimado) + formulario con `Fecha entrada`, `Fecha salida`, `Número de huéspedes` y `Observaciones`.
- **Validaciones:** `numeroHuespedes <= capacidadMaxima`, fechas válidas y no pasadas.
- **Errores:** Error `409` por solapamiento concurrente: "La habitación acaba de ser reservada para estas fechas. Por favor elige otro rango".

### 2.8. Confirmación de reserva
- **Componentes:** Tarjeta de confirmación con ícono de éxito, **código único de reserva** (`RES-YYYYMMDD-XXXX`) copiable, estado inicial `PENDIENTE`, desglose de fechas, huéspedes, total y botones "Ver mis reservas" y "Volver al catálogo".
- **Mensaje de éxito:** "¡Tu solicitud de reserva fue registrada con éxito!".

### 2.9. Mis reservas
- **Componentes:** Filtro por estado (`TODAS`, `PENDIENTE`, `CONFIRMADA`, `CANCELADA`, `COMPLETADA`), tarjetas/tabla con código, hotel, habitación, fechas, total, badge de estado y acciones contextuales ("Modificar" solo en `PENDIENTE`, "Cancelar" si faltan ≥ 24 h).
- **Estado vacío:** "Aún no tienes reservas registradas" + botón "Explorar hoteles".
- **Errores / Éxito:** Modal de confirmación al cancelar; error `409` si faltan < 24 h ("Las cancelaciones con menos de 24 horas requieren autorización del administrador").

### 2.10. Perfil de usuario
- **Componentes:** Formulario editable (`Nombre completo`, `Teléfono`), campos de solo lectura (`Correo`, `Documento`, `Rol`) y sección colapsable "Cambiar contraseña" (`Contraseña actual`, `Nueva contraseña`, `Confirmar nueva`).
- **Errores / Éxito:** Error `400` si la contraseña actual no coincide; éxito: "Perfil actualizado correctamente".

### 2.11. Panel administrativo
- **Componentes:** Tarjetas KPI en la parte superior (`Total reservas`, `Reservas pendientes`, `Reservas confirmadas`, `Habitaciones disponibles`), tabla rápida de últimas reservas pendientes por aprobar y accesos directos a gestión.
- **Estado vacío:** Contadores en `0` y mensaje "No hay reservas pendientes por revisar".

### 2.12. Gestión de hoteles
- **Componentes:** Botón "Nuevo hotel", buscador, tabla paginada (nombre, ciudad, contacto, estado `Activo`/`Inactivo`, acciones "Editar" y "Activar/Desactivar") y modal/formulario de creación-edición.
- **Validaciones:** Campos obligatorios y formato de correo/URL válidos.
- **Éxito:** "Hotel guardado correctamente" / "Estado del hotel actualizado".

### 2.13. Gestión de habitaciones
- **Componentes:** Selector de hotel, botón "Nueva habitación", tabla con código, tipo, capacidad, camas, precio por noche, estado (`DISPONIBLE`, `MANTENIMIENTO`, `INACTIVA`) y acciones de edición/cambio de estado.
- **Validaciones:** Código único por hotel, precio > 0, capacidad ≥ 1, camas ≥ 1.
- **Errores / Éxito:** Error `409` si el código ya existe en ese hotel; éxito al crear/actualizar.

### 2.14. Gestión de reservas
- **Componentes:** Buscador por código de reserva, filtros (estado, hotel, fecha desde/hasta), tabla con código, cliente (nombre y correo), hotel/habitación, fechas, total, estado y acciones ("Confirmar" en `PENDIENTE`, "Cancelar con motivo" en `PENDIENTE`/`CONFIRMADA`).
- **Validaciones:** En cancelación administrativa, el campo `Motivo de cancelación` es obligatorio antes de confirmar el modal.
- **Éxito:** "Reserva confirmada y cliente notificado" / "Reserva cancelada correctamente".

### 2.15. Panel de reportes
- **Componentes:** Filtros (`Fecha inicio`, `Fecha fin`, `Hotel` opcional), botón "Generar reporte", tarjetas de resultados (`Reservas confirmadas/completadas`, `Noches reservadas`, `% de ocupación`, `Ingresos estimados`) y tabla desglosada por hotel.
- **Validaciones:** `Fecha fin >= Fecha inicio`.
- **Estado vacío:** "No se encontraron reservas confirmadas o completadas en el periodo seleccionado".

---

## 3. Funcionalidades diferenciales incorporadas en el prototipo (`prototipo/`)

1. **Identidad regional colombiana (incluyendo Huila):** El catálogo y la sección de destinos destacados incluyen alojamientos en Cartagena, Medellín, Bogotá, Santa Marta y Neiva/Huila (Desierto de la Tatacoa, Rivera y San Agustín).
2. **Mapa interactivo (Leaflet + OpenStreetMap):** En `pages/hoteles.html` se muestran marcadores por hotel con ficha emergente (fotografía, tarifa mínima y enlace directo). *Justificación de dependencia externa:* Leaflet (`1.9.4` vía CDN) es software libre, ligero y no requiere claves ni credenciales de pago, con respaldo visual si no hay conexión.
3. **Calendario de disponibilidad visual:** En `pages/detalle-hotel.html` y `pages/reserva.html` se muestra la disponibilidad de los próximos 14 días por habitación según las reservas activas.
4. **Favoritos (`localStorage`):** Botón de guardado en tarjetas y filtro "Mostrar solo favoritos" en `pages/hoteles.html`.
5. **Comparador de hoteles:** Selección de hasta 3 hoteles con tabla comparativa (ubicación, tipo, tarifa mínima, calificación, capacidad máxima y servicios).
6. **Comprobante con QR demostrativo:** En `pages/reserva.html` y `pages/mis-reservas.html` se genera un comprobante imprimible con un código QR SVG determinista de demostración (no es un mecanismo real de autenticación).
7. **Mejoras del Panel Administrativo (`pages/admin/dashboard.html`):** Gráficas de distribución por estado y hotel, centro de alertas operativas, calendario de ocupación de 7 días e historial de acciones administrativas.
