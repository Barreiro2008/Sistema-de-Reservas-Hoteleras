# Sistema de Reservas Hoteleras

Plataforma web para la gestión integral de hoteles, habitaciones, disponibilidad y reservas con seguimiento operativo y control administrativo.

- **Aprendiz:** Juan Manuel Barreiro Polo (SENA — ADSO)
- **Metodología:** Scrum simplificado (4 semanas)

## Tecnologías

- **Backend (Semana 2):** Java (LTS), Spring Boot, Spring Security (JWT + BCrypt), Spring Data JPA
- **Base de datos:** PostgreSQL
- **Frontend / Prototipo:** HTML5, CSS3, JavaScript vanilla
- **Control de versiones:** Git y GitHub (Git Flow: `main`, `dev`, `QA`)

## Alcance del MVP

### Roles de Usuario
1. **Visitante:** Explora hoteles, consulta habitaciones disponibles, aplica filtros y se registra.
2. **Cliente:** Crea reservas, consulta su historial, modifica solicitudes pendientes, cancela (≥ 24 h) y ve notificaciones internas.
3. **Administrador:** Gestiona hoteles, habitaciones y reservas, confirma o cancela solicitudes y consulta reportes de ocupación.

### Módulos del Sistema
1. **Autenticación y usuarios:** Registro, inicio/cierre de sesión, perfil y roles (`CLIENTE`, `ADMIN`).
2. **Gestión de hoteles:** Catálogo, contacto, servicios y activación/desactivación.
3. **Gestión de habitaciones:** Tipos, capacidad, camas, tarifas y estado operativo.
4. **Búsqueda y consulta:** Filtros por ubicación, fechas, precio y capacidad + calendario de 14 días.
5. **Gestión de reservas:** Validación sin solapamiento, cálculo de noches/total, código único y comprobante imprimible.
6. **Administración y reportes:** Confirmación/cancelación autorizada, indicadores y calendario de ocupación de 7 días.
7. **Notificaciones internas:** Avisos en plataforma sobre creación, confirmación y cancelación de reservas.

## Estructura del Proyecto (Semana 1)

- [`docs/01-documento-requisitos.md`](docs/01-documento-requisitos.md) — Análisis, requisitos (RF/RNF/RN), arquitectura, modelo ER PostgreSQL, UML y trazabilidad.
- [`docs/02-backlog-historias.md`](docs/02-backlog-historias.md) — Product Goal, Product Backlog (30 HU MVP + 6 futuras), Sprint Backlogs e Historias de Usuario.
- [`docs/03-srs.md`](docs/03-srs.md) / [`docs/03-srs.pdf`](docs/03-srs.pdf) — Especificación formal de requisitos bajo IEEE Std 830-1998.
- [`docs/mockups/prototipo/index.html`](docs/mockups/prototipo/index.html) — Prototipo web navegable HTML/CSS/JS ([Mockups en Google Stitch](https://stitch.google.com/projects/16108700948321487765)).
