# Sistema de Reservas Hoteleras

Proyecto formativo SENA (ADSO) — Diseño, planificación y desarrollo de un Sistema de Reservas Hoteleras con **Java**, **Spring Boot** y **PostgreSQL**.

- **Aprendiz:** Juan Manuel Barreiro Polo
- **Metodología:** Scrum simplificado (4 semanas)
- **Estado actual:** Semana 1 completada — Análisis, Diseño, SRS PDF y Prototipo Web Navegable

## Estructura del Repositorio

- `docs/` — Documentación completa de ingeniería de software ([Índice](docs/README.md)) y documento consolidado [SRS_Sistema_de_Reservas_Hoteleras.pdf](docs/SRS_Sistema_de_Reservas_Hoteleras.pdf).
  - `docs/01_analisis/` — Planteamiento del problema, justificación, objetivos, alcance y actores.
  - `docs/02_requisitos/` — 40 requisitos funcionales (MVP) + 6 futuros, 18 no funcionales, 18 reglas de negocio y 30 historias de usuario (MVP).
  - `docs/03_planificacion/` — Product Goal, Product Backlog, Sprint Backlogs, cronograma y criterios Scrum.
  - `docs/04_arquitectura/` — Arquitectura modular, diagramas, contratos REST y ADRs.
  - `docs/05_base_datos/` — Modelo Entidad-Relación y diccionario de datos en PostgreSQL.
  - `docs/06_uml/` — Diagramas UML (casos de uso, clases, actividades y secuencia).
  - `docs/07_prototipos/` — Especificación UX/UI de las 15 interfaces del sistema.
  - `docs/08_calidad/` — Atributos de calidad, riesgos, matriz de trazabilidad y guía de sustentación.
- `prototipo/` — Prototipo web navegable en HTML5, CSS3 y JavaScript vanilla ([prototipo/index.html](prototipo/index.html)).

## Cómo probar el Prototipo Web (Semana 1)

1. Abre [prototipo/index.html](prototipo/index.html) directamente en tu navegador o usando **Live Server** en Visual Studio Code.
2. El prototipo utiliza datos de demostración almacenados localmente en `localStorage` (sin backend ni base de datos aún).
3. Cuentas de demostración disponibles en `pages/login.html`:
   - **Cliente:** `cliente@estadia.demo` / `Password123`
   - **Administrador:** `admin@estadia.demo` / `Admin123`

## Flujo de Ramas (Git Flow adaptado)

- `main`: versiones estables de producción.
- `QA`: pruebas y validación integral.
- `dev`: integración de funcionalidades y documentación.
- `docs/*`, `feature/*`, `fix/*`, `test/*`: ramas auxiliares creadas desde `dev` e integradas mediante Pull Requests.
