# Matriz de Trazabilidad

Esta matriz relaciona cada **Épica**, **Historia de Usuario (`HU`)**, **Requisito Funcional (`RF`)**, **Regla de Negocio (`RN`)**, **Caso de Uso (`CU`)**, **Entidad(es)** del modelo PostgreSQL y **Caso(s) de Prueba propuesto(s) (`CP`)**.

| Épica | Historia | RF asociados | RN asociadas | Caso de Uso | Entidades | Casos de prueba propuestos |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **EP-01** | HU-001 | RF-001 | RN-014 | CU-01 | `usuarios`, `roles` | **CP-01:** Registro exitoso con rol `CLIENTE` y hash BCrypt; **CP-02:** Rechazo `409` por correo duplicado. |
| **EP-01** | HU-002 | RF-002, RF-007 | RN-014 | CU-02 | `usuarios`, `roles` | **CP-03:** Login válido retorna JWT con rol; **CP-04:** Credenciales inválidas retornan `401`. |
| **EP-01** | HU-003 | RF-003 | — | CU-02 | `usuarios` | **CP-05:** Cierre de sesión descarta token y protege rutas privadas. |
| **EP-01** | HU-004 | RF-004, RF-005 | RN-011 | CU-03 | `usuarios` | **CP-06:** Consulta y actualización de perfil sin exponer `password_hash`. |
| **EP-01** | HU-005 | RF-006, RF-007 | RN-016 | CU-10 | `usuarios`, `roles` | **CP-07:** Admin cambia rol/estado; Cliente recibe `403`. |
| **EP-02** | HU-006 | RF-008 | RN-006 | CU-11 | `hoteles` | **CP-08:** Admin registra hotel válido (`201 Created`). |
| **EP-02** | HU-007 | RF-009, RF-010 | RN-006, RN-016 | CU-11 | `hoteles` | **CP-09:** Desactivación lógica de hotel lo oculta del catálogo público. |
| **EP-02** | HU-008 | RF-011 | RN-006 | CU-04 | `hoteles`, `habitaciones` | **CP-10:** Visitante lista hoteles activos y consulta detalle. |
| **EP-03** | HU-009 | RF-012 | RN-004, RN-013 | CU-12 | `habitaciones`, `hoteles`, `tipos_habitacion` | **CP-11:** Registro de habitación válido; rechazo `409` si código se repite en mismo hotel. |
| **EP-03** | HU-010 | RF-013, RF-014 | RN-007, RN-016 | CU-12 | `habitaciones` | **CP-12:** Cambio de estado a `MANTENIMIENTO` impide nuevas reservas. |
| **EP-03** | HU-011 | RF-015 | — | CU-12 | `tipos_habitacion` | **CP-13:** Creación y listado de tipos de habitación únicos. |
| **EP-03** | HU-012 | RF-011, RF-016 | RN-007 | CU-04 | `habitaciones`, `tipos_habitacion` | **CP-14:** Cliente solo visualiza habitaciones `DISPONIBLE`. |
| **EP-04** | HU-013 | RF-017 | RN-006 | CU-04 | `hoteles` | **CP-15:** Búsqueda parcial por ciudad insensible a mayúsculas. |
| **EP-04** | HU-014 | RF-018, RF-020 | RN-001, RN-002, RN-003 | CU-04 | `habitaciones`, `reservas` | **CP-16:** Excluye habitaciones con reservas activas superpuestas; permite `check-out = check-in`. |
| **EP-04** | HU-015 | RF-019 | RN-004 | CU-04 | `habitaciones`, `hoteles` | **CP-17:** Filtrado combinado por `precioMin/Max` y `capacidad`. |
| **EP-04** | HU-016 | RF-016, RF-020 | RN-002, RN-005 | CU-04 | `habitaciones` | **CP-18:** Cálculo previo correcto de noches y total estimado. |
| **EP-05** | HU-017 | RF-021, RF-022, RF-023, RF-024, RF-034 | RN-001 a RN-008, RN-015 | CU-05 | `reservas`, `habitaciones`, `hoteles`, `notificaciones` | **CP-19:** Creación de reserva `PENDIENTE` con código único; **CP-20:** Concurrencia retorna `409` sin doble reserva. |
| **EP-05** | HU-018 | RF-025 | RN-011 | CU-06 | `reservas` | **CP-21:** Cliente consulta únicamente sus propias reservas. |
| **EP-05** | HU-019 | RF-026, RF-034 | RN-001, RN-002, RN-004, RN-005, RN-010, RN-011 | CU-07 | `reservas`, `notificaciones` | **CP-22:** Modificación válida en `PENDIENTE`; rechazo si está `CONFIRMADA` o con solapamiento. |
| **EP-05** | HU-020 | RF-027, RF-034 | RN-008, RN-009, RN-011 | CU-08 | `reservas`, `notificaciones` | **CP-23:** Cancelación válida ≥ 24 h; rechazo `409` con < 24 h. |
| **EP-06** | HU-021 | RF-028 | — | CU-13 | `reservas`, `usuarios`, `habitaciones`, `hoteles` | **CP-24:** Admin busca reserva por código único y visualiza datos del titular. |
| **EP-06** | HU-022 | RF-029 | — | CU-13 | `reservas`, `hoteles` | **CP-25:** Filtrado administrativo combinado por estado, hotel y fechas. |
| **EP-06** | HU-023 | RF-030, RF-034 | RN-008 | CU-14 | `reservas`, `notificaciones` | **CP-26:** Admin confirma reserva `PENDIENTE` → `CONFIRMADA` y genera notificación. |
| **EP-06** | HU-024 | RF-031, RF-034 | RN-008, RN-012 | CU-14 | `reservas`, `notificaciones` | **CP-27:** Admin cancela con motivo obligatorio; rechazo `400` si motivo está vacío. |
| **EP-07** | HU-025 | RF-032 | — | CU-15 | `reservas`, `habitaciones` | **CP-28:** Panel muestra conteos exactos de pendientes, confirmadas y disponibles. |
| **EP-07** | HU-026 | RF-033 | — | CU-15 | `reservas`, `hoteles`, `habitaciones` | **CP-29:** Reporte calcula ocupación e ingresos estimados sobre `CONFIRMADA` y `COMPLETADA`. |
| **EP-08** | HU-027 | RF-034, RF-035 | RN-011 | CU-09 | `notificaciones` | **CP-30:** Cliente consulta sus notificaciones y marca como leídas. |
| **EP-08** | HU-028 | RF-036 | RN-011 | CU-09 | `notificaciones`, `reservas` | **CP-31:** Recordatorio único generado para reservas `CONFIRMADA` dentro de 48 h previas al check-in. |
| **EP-04 / EP-05** | HU-029 | RF-037, RF-038 | RN-001, RN-017 | CU-04, CU-05 | `habitaciones`, `reservas` | **CP-32:** Calendario de 14 días marca ocupados correctamente y comprobante imprimible refleja datos exactos de la reserva. |
| **EP-07** | HU-030 | RF-039, RF-040 | RN-018 | CU-15 | `habitaciones`, `reservas`, `hoteles` | **CP-33:** Dashboard muestra porcentajes por estado/hotel y matriz de ocupación de 7 días sobre habitaciones `DISPONIBLE`. |

## Verificación de completitud e integridad

- **Requisitos funcionales (MVP):** 40/40 (`RF-001` a `RF-040`) trazados a historias de usuario y casos de uso (+ 6 de Versión futura `RF-FUT-01` a `RF-FUT-06`).
- **Requisitos no funcionales:** 18/18 (`RNF-001` a `RNF-018`) vinculados en `atributos_calidad.md`.
- **Reglas de negocio:** 18/18 (`RN-001` a `RN-018`) reflejadas en requisitos, modelo ER y diagramas UML.
- **Historias de usuario (MVP):** 30/30 (`HU-001` a `HU-030`) cubiertas en las 8 épicas (`EP-01` a `EP-08`) y en el Product Backlog.
