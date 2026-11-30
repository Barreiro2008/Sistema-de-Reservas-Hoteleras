# Mapa Preliminar de Contratos API REST (`/api/v1`)

Este documento define el diseño preliminar de los endpoints REST que se implementarán en la **Semana 2** con Spring Boot, asegurando coherencia con los requisitos funcionales (`RF-001` a `RF-036`), las reglas de negocio y la arquitectura por capas.

## 1. Convenciones generales

- **Prefijo base:** `/api/v1` (sustantivos en plural y minúsculas).
- **Paginación estándar (`RNF-008`):** parámetros `?page=0&size=10&sort=id,asc`.
- **Formato estándar de error (`RNF-012`):**
  ```json
  {
    "timestamp": "2026-11-30T18:00:00Z",
    "status": 409,
    "error": "Conflict",
    "message": "La habitación ya tiene una reserva activa en las fechas seleccionadas.",
    "path": "/api/v1/reservas"
  }
  ```

## 2. Endpoints por módulo

### Autenticación y Perfil (`EP-01`)
| Método | Ruta | Acceso | Descripción | Códigos |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/registro` | Público | Registrar nuevo cliente (`RF-001`) | `201`, `400`, `409` |
| `POST` | `/api/v1/auth/login` | Público | Autenticar y emitir JWT (`RF-002`) | `200`, `401` |
| `POST` | `/api/v1/auth/logout` | Autenticado | Cierre de sesión (`RF-003`) | `204`, `401` |
| `GET` | `/api/v1/usuarios/perfil` | Autenticado | Consultar perfil propio (`RF-004`) | `200`, `401` |
| `PUT` | `/api/v1/usuarios/perfil` | Autenticado | Editar datos o contraseña (`RF-005`) | `200`, `400`, `401` |

### Catálogo Público y Búsqueda (`EP-02`, `EP-03`, `EP-04`)
| Método | Ruta | Acceso | Descripción | Códigos |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/hoteles` | Público | Listar/filtrar hoteles activos por ciudad, fechas, precio y capacidad (`RF-011`, `RF-017`–`RF-019`) | `200`, `400` |
| `GET` | `/api/v1/hoteles/{id}` | Público | Detalle del hotel y habitaciones disponibles (`RF-011`, `RF-016`) | `200`, `404` |
| `GET` | `/api/v1/habitaciones/{id}/disponibilidad` | Público | Verificar disponibilidad y cálculo de noches/total (`RF-020`) | `200`, `400`, `404` |

### Reservas y Notificaciones del Cliente (`EP-05`, `EP-08`)
| Método | Ruta | Acceso | Descripción | Códigos |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/reservas` | `CLIENTE` | Crear reserva validando solapamiento y calculando total (`RF-021`–`RF-024`) | `201`, `400`, `409` |
| `GET` | `/api/v1/reservas/mias` | `CLIENTE` | Historial de reservas propias con filtro por estado (`RF-025`) | `200`, `401` |
| `PUT` | `/api/v1/reservas/{id}` | `CLIENTE` | Modificar fechas/huéspedes si está `PENDIENTE` (`RF-026`) | `200`, `400`, `403`, `409` |
| `PATCH` | `/api/v1/reservas/{id}/cancelar` | `CLIENTE` | Cancelar reserva propia con ≥ 24 h de anticipación (`RF-027`) | `200`, `403`, `409` |
| `GET` | `/api/v1/notificaciones` | `CLIENTE` | Listar notificaciones y recordatorios internos (`RF-035`, `RF-036`) | `200`, `401` |
| `PATCH` | `/api/v1/notificaciones/{id}/leer` | `CLIENTE` | Marcar notificación como leída (`RF-035`) | `200`, `403`, `404` |

### Administración y Reportes (`EP-01`, `EP-02`, `EP-03`, `EP-06`, `EP-07`)
| Método | Ruta | Acceso | Descripción | Códigos |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/admin/usuarios` | `ADMIN` | Listar usuarios (`RF-006`) | `200`, `403` |
| `PATCH` | `/api/v1/admin/usuarios/{id}` | `ADMIN` | Activar/desactivar cuenta o cambiar rol (`RF-006`) | `200`, `403`, `404` |
| `POST` | `/api/v1/admin/hoteles` | `ADMIN` | Registrar hotel (`RF-008`) | `201`, `400`, `403` |
| `PUT` | `/api/v1/admin/hoteles/{id}` | `ADMIN` | Editar hotel (`RF-009`) | `200`, `400`, `404` |
| `PATCH` | `/api/v1/admin/hoteles/{id}/estado` | `ADMIN` | Activar/desactivar hotel (`RF-010`) | `200`, `404` |
| `POST` | `/api/v1/admin/habitaciones` | `ADMIN` | Registrar habitación (`RF-012`) | `201`, `400`, `409` |
| `PUT` | `/api/v1/admin/habitaciones/{id}` | `ADMIN` | Editar habitación (`RF-013`) | `200`, `400`, `404` |
| `PATCH` | `/api/v1/admin/habitaciones/{id}/estado` | `ADMIN` | Cambiar estado operativo (`RF-014`) | `200`, `404` |
| `GET` | `/api/v1/admin/reservas` | `ADMIN` | Consultar/filtrar reservas por código, estado, hotel y fechas (`RF-028`, `RF-029`) | `200`, `403` |
| `PATCH` | `/api/v1/admin/reservas/{id}/confirmar` | `ADMIN` | Confirmar reserva `PENDIENTE` → `CONFIRMADA` (`RF-030`) | `200`, `409` |
| `PATCH` | `/api/v1/admin/reservas/{id}/cancelar` | `ADMIN` | Cancelar reserva con motivo obligatorio (`RF-031`) | `200`, `400`, `409` |
| `GET` | `/api/v1/admin/reportes/resumen` | `ADMIN` | Indicadores del panel administrativo (`RF-032`) | `200`, `403` |
| `GET` | `/api/v1/admin/reportes/ocupacion` | `ADMIN` | Reporte de ocupación por periodo y hotel (`RF-033`) | `200`, `400`, `403` |
