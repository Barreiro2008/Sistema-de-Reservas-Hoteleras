# Especificación de Requisitos de Software (SRS) — Sistema de Reservas Hoteleras

**Proyecto:** Sistema de Reservas Hoteleras (`Estadia`)  
**Aprendiz:** Juan Manuel Barreiro Polo  
**Programa:** Análisis y Desarrollo de Software (ADSO) — SENA  
**Repositorio oficial en GitHub:** https://github.com/Barreiro2008/Sistema-de-Reservas-Hoteleras

---

## 1. Propósito y Alcance del Sistema

Este documento resume la Especificación de Requisitos de Software (SRS) del **Sistema de Reservas Hoteleras**, una plataforma web orientada a centralizar la gestión de hoteles, habitaciones, disponibilidad en tiempo real, clientes y reservas bajo una arquitectura de monolito modular por capas con **Java 21, Spring Boot, PostgreSQL** y frontend web responsivo.

### Alcance del MVP (4 semanas)
- **Módulos incluidos en el MVP:**
  1. Autenticación y gestión de usuarios con roles (`CLIENTE`, `ADMIN`) mediante JWT y BCrypt.
  2. Gestión de hoteles (registro, edición, servicios y activación/desactivación).
  3. Gestión de habitaciones y tipos (capacidad, camas, tarifa por noche, estado operativo).
  4. Búsqueda y consulta con filtros (ubicación, fechas, precio, capacidad) y calendario visual de disponibilidad (14 días).
  5. Gestión transaccional de reservas (prevención de solapamiento `RN-001`, cálculo de noches/total `RN-005`, código único y comprobante imprimible).
  6. Administración de reservas (confirmación, cancelación con motivo obligatorio y filtrado).
  7. Panel administrativo e indicadores básicos (conteo por estado, reservas por hotel, porcentaje y calendario de ocupación de 7 días).
  8. Notificaciones internas en plataforma.
- **Fuera del MVP (Versión 2.0 / Futura):** pasarelas de pago reales, envío SMTP/SMS externo, mapa interactivo, lista de favoritos, comparador de hoteles, QR de validación en recepción, centro avanzado de alertas y auditoría detallada.

---

## 2. Resumen de Requisitos y Planificación

| Artefacto | Cantidad en el MVP | Referencia en el repositorio |
| :--- | :---: | :--- |
| **Requisitos Funcionales (`RF-001` a `RF-040`)** | 40 (+ 6 futuros) | [`docs/01-documento-requisitos.md`](01-documento-requisitos.md) |
| **Requisitos No Funcionales (`RNF-001` a `RNF-018`)** | 18 | [`docs/01-documento-requisitos.md`](01-documento-requisitos.md) |
| **Reglas de Negocio (`RN-001` a `RN-018`)** | 18 | [`docs/01-documento-requisitos.md`](01-documento-requisitos.md) |
| **Historias de Usuario (`HU-001` a `HU-030`)** | 30 (81 pts) | [`docs/02-backlog-historias.md`](02-backlog-historias.md) |
| **Épicas (`EP-01` a `EP-08`)** | 8 | [`docs/02-backlog-historias.md`](02-backlog-historias.md) |
| **Prototipo Web Navegable** | 11 pantallas | [`docs/prototipo/index.html`](prototipo/index.html) |

---

## 3. Arquitectura y Base de Datos

- **Arquitectura:** Monolito modular organizado por capas (`config`, `controller`, `dto`, `entity`, `repository`, `service`, `security`, `exception`) con validación `@Valid` y manejo centralizado de errores (`@RestControllerAdvice`).
- **Base de datos PostgreSQL (7 tablas):** `roles`, `usuarios`, `hoteles`, `tipos_habitacion`, `habitaciones`, `reservas` y `notificaciones`.
- **Prevención de sobreventa:** Doble barrera mediante bloqueo pesimista transaccional (`@Transactional` + `SELECT ... FOR UPDATE`) en Spring Boot y restricción `EXCLUDE USING gist` sobre `daterange(fecha_entrada, fecha_salida, '[)')` en PostgreSQL.
- **Seguridad y normativa:** Contraseñas cifradas con BCrypt, control de acceso por roles en Spring Security y lineamientos de minimización y privacidad alineados con la Ley 1581 de 2012 (Colombia).

---

## 4. Enlaces del Repositorio y Ramas

- **Repositorio GitHub:** https://github.com/Barreiro2008/Sistema-de-Reservas-Hoteleras
- **Rama estable:** `main`
- **Rama de pruebas:** `QA`
- **Rama de integración:** `dev`
- **Documentación completa:**
  - [01-documento-requisitos.md](01-documento-requisitos.md)
  - [02-backlog-historias.md](02-backlog-historias.md)
  - [03-srs.md](03-srs.md)
  - [Prototipo Web Navegable](prototipo/index.html)
