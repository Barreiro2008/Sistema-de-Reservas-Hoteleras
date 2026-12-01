# Alcance, Limitaciones y Beneficiarios

## 1. Alcance del MVP (4 semanas)

El sistema cubrirá un Producto Mínimo Viable (MVP) funcional compuesto por ocho módulos integrados:

- **Autenticación y gestión de usuarios:** registro de clientes, inicio/cierre de sesión, consulta y edición de perfil, administración de usuarios y control de acceso por roles (`CLIENTE`, `ADMIN`).
- **Gestión de hoteles:** registro, edición, activación/desactivación, información de contacto, ubicación, descripción, servicios e imágenes por URL.
- **Gestión de habitaciones:** registro, edición, tipos de habitación, capacidad máxima, número de camas, precio por noche, estado operativo y asociación al hotel.
- **Búsqueda y consulta:** búsqueda de hoteles y habitaciones disponibles filtrando por ubicación, fechas (entrada/salida), precio y capacidad.
- **Gestión de reservas (Cliente):** creación de reserva con validación de disponibilidad, cálculo automático de noches y total, generación de código único, historial, modificación y cancelación bajo políticas definidas.
- **Administración de reservas (Admin):** listado global, búsqueda por código, filtrado por estado/hotel/fechas, confirmación y cancelación autorizada.
- **Panel administrativo y reportes:** indicadores de resumen (reservas totales, pendientes, confirmadas, habitaciones disponibles, ocupación) y reportes por periodo y hotel.
- **Notificaciones internas:** registro y visualización en plataforma de confirmaciones, cancelaciones, cambios de estado y recordatorios de reserva.

## 2. Limitaciones y exclusiones explícitas

Para mantener un alcance realista en cuatro semanas académicas, quedan **fuera del MVP**:

- **Pasarelas de pago reales:** no se procesarán cobros con tarjetas ni integraciones bancarias; el precio total se calcula de forma informativa y contable en la reserva.
- **Envío real de correos electrónicos (SMTP) o SMS:** las notificaciones se gestionarán internamente en base de datos y en la interfaz web; el envío externo queda documentado como mejora futura.
- **Recuperación automática de contraseña por correo:** al depender de un servicio SMTP externo, queda planteada como evolución posterior (o restablecimiento administrativo).
- **Arquitectura de microservicios e inteligencia artificial:** se descartan por complejidad innecesaria frente a un monolito modular mantenible.

## 3. Beneficiarios

- **Clientes / Huéspedes:** obtienen transparencia en tarifas, consulta autónoma de disponibilidad en tiempo real y seguimiento claro de sus reservas.
- **Administradores hoteleros:** reducen errores de sobreventa, centralizan su inventario y disponen de métricas de ocupación para la toma de decisiones.
- **Equipo de desarrollo / Aprendiz SENA:** consolida una base arquitectónica y documental sólida, explicable y lista para sustentación.

## 4. Clasificación de funcionalidades complementarias: MVP vs. Versión Futura

| Funcionalidad propuesta | Clasificación | Justificación |
| :--- | :--- | :--- |
| **Calendario de disponibilidad** | **MVP** | Apoya directamente `RF-018`/`RF-020` y reduce errores de selección de fechas reutilizando la tabla `reservas`. |
| **Comprobante de reserva (sin QR de validación)** | **MVP** | Complementa `RF-024` mostrando código único, hotel, habitación, fechas, huéspedes y total calculado, sin requerir nuevas tablas. |
| **Calendario de ocupación administrativo (básico)** | **MVP** | Refuerza `RF-032` (control de ocupación en 7 días) con consultas directas sobre `habitaciones` y `reservas`. |
| **Indicadores estadísticos (básicos)** | **MVP** | Cubiertos por `RF-032`/`RF-033` (conteo por estado, reservas por hotel y porcentaje de ocupación). |
| **Mapa interactivo (Leaflet/OpenStreetMap)** | **Versión futura** | Aporta valor visual pero no es indispensable para reservar; requiere latitud/longitud en `hoteles` y dependencia externa de mapas. |
| **Lista de favoritos** | **Versión futura** | No bloquea el flujo principal de reserva; en backend exigiría una nueva tabla `favoritos` y endpoints propios. |
| **Comparador de hoteles** | **Versión futura** | Mejora de exploración no crítica para un MVP de 4 semanas. |
| **QR de validación en comprobante** | **Versión futura** | La validación real por QR en recepción requiere endpoints de verificación y controles de seguridad adicionales. |
| **Centro avanzado de alertas/notificaciones admin** | **Versión futura** | El MVP cubre reservas pendientes y notificaciones internas al cliente (`EP-08`); un centro avanzado queda para evolución posterior. |
| **Historial detallado de auditoría** | **Versión futura** | Exigiría una tabla `auditoria_acciones` e interceptores transversales en todos los servicios administrativos. |
