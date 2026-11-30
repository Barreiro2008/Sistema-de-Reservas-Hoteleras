# Sprint Backlogs (Semanas 1 a 4)

## Sprint 1 (Semana 1) — Análisis y Diseño

**Sprint Goal:** Completar la especificación funcional, requisitos, historias de usuario, arquitectura, modelo de datos PostgreSQL, diagramas UML, prototipos UX/UI, gestión de riesgos y matriz de trazabilidad en GitHub, dejando el proyecto listo para implementar el backend.

| Tarea técnica | Entregable | Estado |
| :--- | :--- | :--- |
| Análisis del problema, objetivos, alcance y actores | `docs/01_analisis/*` | En ejecución |
| Requisitos funcionales, no funcionales y reglas de negocio | `docs/02_requisitos/*` | En ejecución |
| 28 Historias de usuario y Product Backlog | `docs/02_requisitos/historias_usuario.md`, `docs/03_planificacion/*` | En ejecución |
| Arquitectura de software y ADRs | `docs/04_arquitectura/*` | En ejecución |
| Modelo Entidad-Relación y diccionario de datos | `docs/05_base_datos/*` | En ejecución |
| Diagramas UML (casos de uso, clases, actividades, secuencia) | `docs/06_uml/*` | En ejecución |
| Especificación de interfaces UX/UI | `docs/07_prototipos/especificacion_interfaces.md` | En ejecución |
| Atributos de calidad, riesgos y matriz de trazabilidad | `docs/08_calidad/*` | En ejecución |

---

## Sprint 2 (Semana 2) — Desarrollo del Backend y Base de Datos

**Sprint Goal:** Construir la API REST en Java y Spring Boot conectada a PostgreSQL, cubriendo autenticación JWT, catálogo de hoteles/habitaciones, motor transaccional de reservas sin solapamiento, notificaciones internas y documentación OpenAPI.

- **Alcance técnico:** Configuración de proyecto Maven/Spring Boot, esquema PostgreSQL, entidades JPA, repositorios, servicios, DTOs, validaciones, `GlobalExceptionHandler`, Spring Security + JWT, pruebas unitarias JUnit/Mockito y Swagger UI.
- **Historias cubiertas (capa API):** `HU-001` a `HU-015`, `HU-017` a `HU-024`, `HU-027`.

---

## Sprint 3 (Semana 3) — Desarrollo del Frontend e Integración

**Sprint Goal:** Implementar las 15 interfaces web responsivas e integrarlas con la API REST para completar los flujos de cliente y administrador de extremo a extremo.

- **Alcance técnico:** Páginas públicas (inicio, catálogo, detalle, búsqueda por fechas), autenticación, flujo de reserva y mis reservas, notificaciones, panel administrativo (hoteles, habitaciones, reservas, usuarios y reportes).
- **Historias cubiertas (capa UI + integración):** `HU-001` a `HU-027`.

---

## Sprint 4 (Semana 4) — Pruebas, Seguridad, Despliegue y Sustentación

**Sprint Goal:** Validar funcionalmente y en seguridad todo el MVP, corregir hallazgos, completar `HU-028`, desplegar el entorno demostrable y preparar la sustentación SENA.

- **Alcance técnico:** Pruebas funcionales E2E manuales/automatizadas, pruebas de integración, verificación de seguridad (roles, BCrypt, SQLi, validación), integración a `QA` y `main` mediante PRs revisados, documentación final y guion de sustentación.
- **Historias cubiertas:** `HU-028` + estabilización integral de `HU-001` a `HU-027`.
