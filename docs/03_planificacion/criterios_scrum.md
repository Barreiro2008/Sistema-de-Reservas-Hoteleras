# Criterios Scrum (DoR, DoD y Entregables)

## 1. Definition of Ready (DoR)

Una historia de usuario o tarea está lista para ingresar a un Sprint cuando cumple:

- Tiene identificador único, descripción (`Como / quiero / para`) y prioridad MoSCoW.
- Sus criterios de aceptación están redactados de forma verificable (`Given / When / Then`).
- Sus dependencias técnicas o funcionales están identificadas.
- Tiene estimación en Story Points acordada.
- Cuenta con un Issue asociado en GitHub.

## 2. Definition of Done (DoD)

### Para entregables documentales (Semana 1)
- Documento redactado en Markdown sin secciones vacías ni texto de relleno.
- Coherente con los identificadores (`RF`, `RNF`, `RN`, `HU`) y diagramas del proyecto.
- Revisado antes del commit y publicado mediante rama `docs/*` + Pull Request hacia `dev` referenciando su Issue.

### Para entregables de software (Semanas 2 a 4)
- Código implementado respetando arquitectura por capas, principios SOLID/DRY/KISS y validaciones.
- Sin errores de compilación ni advertencias críticas.
- Pruebas unitarias/integración ejecutadas y pasando en los casos cubiertos.
- Endpoints documentados en OpenAPI (cuando aplique al backend).
- Cambios integrados mediante rama `feature/*` o `fix/*` y Pull Request hacia `dev` sin secretos ni archivos `.env` versionados.

## 3. Entregables por Sprint

- **Sprint 1:** Carpeta `docs/` completa (01 a 08 + `docs/README.md`), Issues y PRs hacia `dev`.
- **Sprint 2:** Código fuente backend en Spring Boot, esquema PostgreSQL, colección/documentación OpenAPI y suite de pruebas unitarias.
- **Sprint 3:** Aplicación frontend conectada al backend cubriendo los flujos de cliente y administrador.
- **Sprint 4:** MVP probado en rama `QA`, Pull Request final hacia `main`, guía de despliegue y material de sustentación SENA.
