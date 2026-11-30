# Atributos de Calidad y Seguridad

## 1. Atributos de calidad del sistema

| Atributo | Criterio verificable | Mecanismo de cumplimiento | RNF asociados |
| :--- | :--- | :--- | :--- |
| **Seguridad** | Contraseñas cifradas, control de acceso estricto por rol y propiedad, 0 concatenación SQL, validación de entradas. | Spring Security, JWT, BCrypt (costo ≥ 10), JPA parametrizado, `@Valid`, DTOs sin campos sensibles. | RNF-001 a RNF-005 |
| **Rendimiento** | Búsquedas ≤ 500 ms (p95), creación/confirmación de reserva ≤ 800 ms, listados paginados. | Índices PostgreSQL, paginación `Pageable`, consultas optimizadas sin N+1. | RNF-006 a RNF-008 |
| **Usabilidad** | Diseño responsivo (360 px a 1280+ px), mensajes claros de error/éxito y estados vacíos. | Grillas responsivas, validación en cliente + servidor, textos claros en español. | RNF-009, RNF-010 |
| **Fiabilidad** | 0 reservas superpuestas, respuestas de error uniformes sin trazas internas. | `@Transactional`, `FOR UPDATE` / `EXCLUDE USING gist` en PostgreSQL, `@RestControllerAdvice`. | RNF-011, RNF-012 |
| **Mantenibilidad** | Arquitectura modular por capas, cobertura ≥ 70 % en servicios, API documentada. | Separación de responsabilidades, SOLID, JUnit 5 + Mockito, Springdoc OpenAPI. | RNF-013, RNF-014 |
| **Compatibilidad** | Operación en Chrome, Edge y Firefox; ejecución en Windows/Linux con Java LTS y PostgreSQL 15+. | Estándares web modernos y configuración externalizada por variables de entorno. | RNF-015, RNF-016 |
| **Disponibilidad** | Verificación de salud en < 2 s. | Endpoint de salud (`/actuator/health` o `/api/v1/health`). | RNF-017 |
| **Escalabilidad** | Sin estado de sesión en memoria del servidor. | Tokens JWT stateless. | RNF-018 |

## 2. Controles de seguridad obligatorios

1. **Hash seguro de contraseñas:** Uso de `BCryptPasswordEncoder` en Spring Security; prohibido almacenar texto plano o MD5/SHA1.
2. **Validación de entradas:** Uso de Bean Validation (`@NotBlank`, `@Email`, `@FutureOrPresent`, `@Min`, `@Size`) en todos los DTOs `Request`.
3. **Control de acceso por roles:** Rutas `/api/v1/admin/**` restringidas a `ADMIN`; rutas de reservas/perfil restringidas a usuarios autenticados validando propiedad (`usuarioId` del token = dueño del recurso).
4. **Prevención de inyección SQL:** Uso exclusivo de Spring Data JPA y parámetros enlazados (`:param`).
5. **Manejo centralizado de errores:** `GlobalExceptionHandler` retorna JSON estructurado sin exponer stack traces, nombres de tablas ni credenciales.
6. **Gestión de secretos:** Credenciales de PostgreSQL y clave de firma JWT externalizadas en variables de entorno (`.env` excluido en `.gitignore`).

## 3. Consideración de la Ley 1581 de 2012 (Colombia)

En Colombia, la **Ley 1581 de 2012** establece el régimen general de protección de datos personales. Para alinear el diseño del sistema con sus principios (finalidad, libertad, veracidad, transparencia, acceso y circulación restringida, seguridad y confidencialidad):

- **Finalidad y minimización:** Solo se solicitan los datos indispensables para gestionar reservas e identificar al huésped (`nombre_completo`, `email`, `telefono`, `documento_identidad`).
- **Acceso y circulación restringida:** Los datos personales nunca se exponen en endpoints públicos ni a otros clientes; únicamente el titular y administradores autorizados pueden consultarlos en el contexto de una reserva.
- **Derecho de actualización:** El usuario dispone de la funcionalidad de consulta y edición de perfil (`RF-004`, `RF-005`).
- **Aviso de transparencia:** En el formulario de registro se recomienda incluir la aceptación de la política de tratamiento de datos personales.

> **Nota de rigor:** Estas medidas constituyen buenas prácticas de diseño alineadas con los principios de la Ley 1581 de 2012; no implican ni afirman una certificación legal o auditoría formal externa sobre el sistema.
