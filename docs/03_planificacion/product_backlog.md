# Product Backlog

El Product Backlog consolida las **30 historias de usuario del MVP** (`HU-001` a `HU-030`) priorizadas bajo MoSCoW, estimadas en Story Points (escala Fibonacci simplificada) y distribuidas entre los Sprints 2, 3 y 4 (ya que la Semana 1 / Sprint 1 está dedicada exclusivamente al análisis y diseño).

**Total Story Points del MVP:** 81 puntos.

| ID | Épica | Nombre de la historia | Prioridad | Story Points | Dependencias | Sprint propuesto | Estado |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| **HU-001** | EP-01 | Registro de nuevo cliente | Must | 3 | Ninguna | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-002** | EP-01 | Inicio de sesión en la plataforma | Must | 3 | HU-001 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-003** | EP-01 | Cierre de sesión seguro | Must | 1 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-004** | EP-01 | Consulta y edición de perfil personal | Should | 2 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-005** | EP-01 | Administración de usuarios y roles | Must | 3 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-006** | EP-02 | Registro de nuevo hotel | Must | 3 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-007** | EP-02 | Edición y activación/desactivación de hoteles | Must | 3 | HU-006 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-008** | EP-02 | Consulta de listado y detalle de hoteles | Must | 2 | HU-006 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-009** | EP-03 | Registro de habitación en un hotel | Must | 3 | HU-006, HU-011 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-010** | EP-03 | Edición y cambio de estado operativo de habitación | Must | 2 | HU-009 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-011** | EP-03 | Gestión de tipos de habitación | Should | 2 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-012** | EP-03 | Consulta de habitaciones asociadas a un hotel | Must | 2 | HU-008, HU-009 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-013** | EP-04 | Búsqueda de hoteles por ubicación | Must | 2 | HU-008 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-014** | EP-04 | Búsqueda de disponibilidad por rango de fechas | Must | 5 | HU-009, HU-017 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-015** | EP-04 | Filtrado de habitaciones por precio y capacidad | Must | 3 | HU-012, HU-014 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-016** | EP-04 | Consulta de detalle de habitación y cálculo previo | Should | 2 | HU-012, HU-014 | Sprint 3 (Frontend + Integración) | Refinado |
| **HU-017** | EP-05 | Creación de una reserva hotelera | Must | 5 | HU-002, HU-009, HU-014 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-018** | EP-05 | Consulta de historial de reservas propias | Must | 2 | HU-017 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-019** | EP-05 | Modificación de reserva pendiente por el cliente | Should | 3 | HU-017, HU-018 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-020** | EP-05 | Cancelación de reserva por el cliente | Must | 3 | HU-017, HU-018 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-021** | EP-06 | Consulta global y búsqueda por código de reserva | Must | 2 | HU-005, HU-017 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-022** | EP-06 | Filtrado de reservas por estado, hotel y fechas | Must | 3 | HU-021 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-023** | EP-06 | Confirmación administrativa de reserva | Must | 2 | HU-021, HU-027 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-024** | EP-06 | Cancelación autorizada de reserva por administrador | Must | 2 | HU-021, HU-027 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-025** | EP-07 | Visualización del panel de resumen operativo | Must | 3 | HU-006, HU-009, HU-017 | Sprint 3 (Backend/UI) / Sprint 4 (Ajustes) | Refinado |
| **HU-026** | EP-07 | Generación de reportes de ocupación por periodo y hotel | Should | 5 | HU-025 | Sprint 3 (Backend/UI) / Sprint 4 (Ajustes) | Refinado |
| **HU-027** | EP-08 | Consulta y lectura de notificaciones internas | Should | 3 | HU-017 | Sprint 3 (Backend/UI) | Refinado |
| **HU-028** | EP-08 | Recordatorios internos de próximas reservas | Could | 2 | HU-023, HU-027 | Sprint 4 (Pulido y pruebas) | Refinado |
| **HU-029** | EP-04 / EP-05 | Visualización de calendario de disponibilidad y comprobante de reserva | Must | 3 | HU-014, HU-017 | Sprint 3 (Backend/UI) | Refinado |
| **HU-030** | EP-07 | Calendario básico de ocupación e indicadores en panel administrativo | Should | 2 | HU-025 | Sprint 3 (Backend/UI) / Sprint 4 | Refinado |

## Elementos de Versión Futura (Post-MVP — No asignados a Sprints 1–4)

- `HU-FUT-01`: Mapa interactivo de hoteles (Leaflet/OpenStreetMap)
- `HU-FUT-02`: Lista de hoteles favoritos
- `HU-FUT-03`: Comparador de hasta 3 hoteles
- `HU-FUT-04`: Código QR de validación en recepción
- `HU-FUT-05`: Centro avanzado de alertas administrativas
- `HU-FUT-06`: Historial detallado de auditoría administrativa
