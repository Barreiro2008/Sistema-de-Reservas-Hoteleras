# Registro de Decisiones Arquitectónicas (ADR)

| ADR | Título | Estado | Fecha |
| :--- | :--- | :--- | :--- |
| ADR-0001 | Monolito modular por capas frente a microservicios | Aceptado | 2026-11-30 |
| ADR-0002 | PostgreSQL como base de datos relacional principal | Aceptado | 2026-11-30 |
| ADR-0003 | Autenticación stateless con JWT y BCrypt | Aceptado | 2026-11-30 |
| ADR-0004 | Contratos REST con DTOs, Bean Validation y OpenAPI | Aceptado | 2026-11-30 |

---

## ADR-0001: Monolito modular por capas frente a microservicios

- **Fecha:** 2026-11-30
- **Estado:** Aceptado
- **Decisores:** Equipo de arquitectura / Juan Manuel Barreiro Polo

### Contexto
El proyecto debe desarrollarse en un plazo de 4 semanas por un aprendiz ADSO con foco en calidad, mantenibilidad y sustentación académica.

### Decisión
Adoptar una arquitectura de **monolito modular organizado por capas** (`controller`, `service`, `repository`, `entity`, `dto`, `security`, `exception`, `config`, `mapper`) en un único proyecto Spring Boot.

### Alternativas consideradas
- **Microservicios independientes (Auth, Hoteles, Reservas):** Descartado porque introduce complejidad innecesaria (API Gateway, comunicación HTTP entre servicios, transacciones distribuidas) que compromete el tiempo del MVP.

### Consecuencias
- **Positivas:** Despliegue simple, depuración directa, transacciones ACID nativas entre reservas y notificaciones.
- **Negativas:** Requiere disciplina de paquetes para evitar acoplamiento cruzado si en el futuro se separa algún módulo.

---

## ADR-0002: PostgreSQL como base de datos relacional principal

- **Fecha:** 2026-11-30
- **Estado:** Aceptado
- **Decisores:** Equipo de arquitectura / Juan Manuel Barreiro Polo

### Contexto
El dominio hotelero exige integridad referencial estricta entre hoteles, habitaciones, usuarios y reservas, además de prevenir el solapamiento de fechas.

### Decisión
Utilizar **PostgreSQL** como motor relacional único con Spring Data JPA e Hibernate.

### Alternativas consideradas
- **Base de datos NoSQL (MongoDB):** Descartada porque el modelo es altamente relacional y las transacciones multi-entidad son esenciales.
- **H2 en memoria para producción:** Descartada por no ser persistente ni adecuada para producción real.

### Consecuencias
- **Positivas:** Garantías ACID, soporte de tipos exactos (`numeric(12,2)` para dinero, `date` para check-in/check-out) y capacidades nativas para prevenir solapamiento de rangos.
- **Negativas:** Requiere instancia de PostgreSQL configurada en entorno local y despliegue.

---

## ADR-0003: Autenticación stateless con JWT y BCrypt

- **Fecha:** 2026-11-30
- **Estado:** Aceptado (diseño en Semana 1; implementación en Semana 2)
- **Decisores:** Equipo de arquitectura / Juan Manuel Barreiro Polo

### Contexto
La API REST será consumida por un frontend web separado y debe distinguir de forma segura entre visitantes, clientes (`CLIENTE`) y administradores (`ADMIN`).

### Decisión
Evaluar y adoptar **autenticación stateless con JWT (JSON Web Token)** firmados por el backend junto con contraseñas cifradas con **BCrypt** en Spring Security.

### Alternativas consideradas
- **Sesiones HTTP con cookies en memoria del servidor:** Descartada como opción principal porque acopla el estado de sesión al servidor y complica el consumo desde clientes SPA/REST desacoplados.

### Consecuencias
- **Positivas:** Escalabilidad stateless (`RNF-018`), estándar claro para APIs REST y fácil prueba desde Swagger UI o Postman.
- **Negativas:** El cierre de sesión requiere descartar el token en el cliente (y opcionalmente manejar expiración corta o lista de revocación si se requiere invalidación inmediata).

---

## ADR-0004: Contratos REST con DTOs, Bean Validation y OpenAPI

- **Fecha:** 2026-11-30
- **Estado:** Aceptado
- **Decisores:** Equipo de arquitectura / Juan Manuel Barreiro Polo

### Contexto
Exponer entidades JPA directamente en los controladores genera riesgos de seguridad (filtración de campos internos) y acoplamiento rígido.

### Decisión
Separar estrictamente entidades JPA de DTOs (`Request`/`Response`), validar entradas con Bean Validation (`@Valid`), centralizar errores en `@RestControllerAdvice` y documentar la API con Springdoc OpenAPI (`/api/v1/...`).

### Alternativas consideradas
- **Exponer entidades JPA directamente:** Descartada por riesgo de exposición de datos sensibles y problemas de serialización con relaciones perezosas (`LAZY`).

### Consecuencias
- **Positivas:** Contratos estables, respuestas de error uniformes y documentación interactiva siempre actualizada.
- **Negativas:** Requiere escribir clases DTO y mappers adicionales.
