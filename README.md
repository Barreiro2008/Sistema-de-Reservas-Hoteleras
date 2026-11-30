# Sistema de Reservas Hoteleras

Proyecto formativo SENA (ADSO) — Diseño, planificación y desarrollo de un Sistema de Reservas Hoteleras con **Java**, **Spring Boot** y **PostgreSQL**.

- **Aprendiz:** Juan Manuel Barreiro Polo
- **Metodología:** Scrum simplificado (4 semanas)
- **Estado actual:** Semana 1 — Análisis, Requisitos, Planificación, Arquitectura y Diseño

## Estructura de Documentación

Toda la documentación de análisis y diseño se encuentra organizada en la carpeta [`docs/`](docs/README.md):

- `docs/01_analisis/` — Planteamiento del problema, justificación, objetivos, alcance y actores.
- `docs/02_requisitos/` — Requisitos funcionales, no funcionales, reglas de negocio e historias de usuario.
- `docs/03_planificacion/` — Product Goal, Product Backlog, Sprint Backlogs, cronograma y criterios Scrum.
- `docs/04_arquitectura/` — Arquitectura del sistema, diagramas y ADRs.
- `docs/05_base_datos/` — Modelo Entidad-Relación y diccionario de datos en PostgreSQL.
- `docs/06_uml/` — Diagramas UML (casos de uso, clases, actividades y secuencia).
- `docs/07_prototipos/` — Especificación UX/UI de las interfaces del sistema.
- `docs/08_calidad/` — Atributos de calidad, gestión de riesgos y matriz de trazabilidad.

## Flujo de Ramas (Git Flow adaptado)

- `main`: versiones estables de producción.
- `QA`: pruebas y validación integral.
- `dev`: integración de funcionalidades y documentación.
- `docs/*`, `feature/*`, `fix/*`, `test/*`: ramas auxiliares creadas desde `dev` e integradas mediante Pull Requests.
