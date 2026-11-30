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
