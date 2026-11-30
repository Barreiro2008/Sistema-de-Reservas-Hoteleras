# Justificación

## 1. Justificación funcional y operativa

Un sistema web centralizado de reservas hoteleras elimina la dependencia de registros manuales y reduce el riesgo de errores en la asignación de habitaciones. Al automatizar el cálculo de noches, el valor total de la estadía y la validación de disponibilidad en tiempo real, el establecimiento optimiza el tiempo de atención y mejora la confianza del cliente desde la búsqueda hasta la confirmación.

Para el equipo administrativo, contar con un panel consolidado por hotel y por periodo permite conocer la ocupación real, aprobar o cancelar solicitudes bajo reglas claras y mantener actualizado el inventario de habitaciones (activas, inactivas o en mantenimiento).

## 2. Justificación técnica

La elección de **Java (LTS)** junto con **Spring Boot** y **PostgreSQL** responde a estándares consolidados en la industria para sistemas transaccionales:

- **Integridad de datos y concurrencia:** PostgreSQL permite modelar restricciones estrictas, transacciones ACID e incluso reglas de exclusión temporal para impedir que una misma habitación sea reservada en fechas superpuestas.
- **Mantenibilidad y escalabilidad ordenada:** Una arquitectura monolítica modular por capas en Spring Boot evita la complejidad innecesaria de microservicios en un equipo pequeño, manteniendo separación clara entre controladores, lógica de negocio y acceso a datos.
- **Seguridad desde el diseño:** Spring Security, junto con el cifrado de contraseñas (BCrypt) y control de acceso basado en roles (`CLIENTE`, `ADMIN`), protege la información personal y restringe operaciones críticas.

## 3. Justificación académica (SENA — ADSO)

Desde el punto de vista formativo, el proyecto integra las competencias clave del programa **Análisis y Desarrollo de Software (ADSO)**: levantamiento de requisitos, modelado UML, diseño de bases de datos relacionales, arquitectura de software, desarrollo backend REST, construcción de interfaces web, pruebas y control de versiones profesional con Git y GitHub.
