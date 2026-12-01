# Análisis de Riesgos del Proyecto

| ID | Riesgo | Categoría | Probabilidad | Impacto | Estrategia de mitigación |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **RSK-01** | Solapamiento de fechas en reservas por peticiones concurrentes (sobreventa). | Técnico / BD | Media | Crítico | Validación en `@Transactional` con bloqueo pesimista (`FOR UPDATE`) + restricción `EXCLUDE USING gist` en PostgreSQL (`RN-001`, `RNF-011`). |
| **RSK-02** | Desviación del alcance (intentar agregar pagos reales, correos SMTP o microservicios). | Alcance | Media | Alto | Mantener estrictamente el MVP definido en `alcance_y_limitaciones.md` y validar cada cambio contra el Product Backlog. |
| **RSK-03** | Exposición accidental de credenciales (`.env`, clave JWT, contraseña BD) en GitHub. | Seguridad | Baja | Crítico | Uso estricto de `.gitignore`, variables de entorno en `application.yml` y revisión de `git diff` antes de cada commit/push. |
| **RSK-04** | Fallos de seguridad por permisos mal configurados en endpoints administrativos. | Seguridad | Media | Alto | Pruebas explícitas de autorización (`401` sin token, `403` con rol `CLIENTE` en rutas `/admin/**`) y `SecurityFilterChain` restrictivo por defecto. |
| **RSK-05** | Retraso en la integración Frontend–Backend durante la Semana 3. | Cronograma | Media | Alto | Contratos DTO y endpoints documentados con Swagger/OpenAPI desde la Semana 2 y diseño previo de las 15 pantallas en Semana 1. |
| **RSK-06** | Inconsistencias entre documentación y código implementado en semanas posteriores. | Calidad | Media | Medio | Actualizar ADRs y documentación si surge algún ajuste justificado, manteniendo la matriz de trazabilidad al día. |
| **RSK-07** | Conflictos de fusión en Git por trabajar directamente en `main` o `dev`. | Control de versiones | Baja | Medio | Cumplir estrictamente Git Flow adaptado: ramas auxiliares desde `dev`, commits pequeños e integración por Pull Requests. |
| **RSK-08** | Incorporar funcionalidades de Versión Futura (mapa, favoritos, QR real, auditoría) dentro de las 4 semanas del MVP. | Alcance | Media | Alto | Mantener separación estricta entre MVP (`RF-001`–`RF-040`) y Versión Futura (`RF-FUT-01`–`RF-FUT-06`) en Backlog y prototipo. |
