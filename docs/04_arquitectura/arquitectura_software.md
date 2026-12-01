# Arquitectura de Software

## 1. Estilo arquitectónico seleccionado

Se selecciona un **Monolito Modular Organizado por Capas**, aplicando principios de separación de responsabilidades inspirados en Clean Architecture donde aportan valor real (independencia entre contratos REST/DTOs y entidades de persistencia, lógica de negocio encapsulada en servicios).

### Justificación
- **Adecuado al equipo y plazo (4 semanas):** Un solo desplegable en Spring Boot evita la sobrecarga operativa de microservicios (orquestación, latencia de red, transacciones distribuidas, múltiples repositorios).
- **Claridad académica (ADSO):** Cada capa tiene un propósito concreto y fácil de explicar durante una sustentación.
- **Integridad transaccional simple:** Todas las validaciones de reserva (disponibilidad, cálculo de noches, generación de código y notificación interna) ocurren en una única transacción `@Transactional` sobre PostgreSQL.

## 2. Capas y responsabilidades

| Capa | Paquete | Responsabilidad |
| :--- | :--- | :--- |
| **Presentación / API** | `controller` | Exponer endpoints REST (`/api/v1/...`), recibir peticiones HTTP, disparar validación (`@Valid`), delegar al servicio y retornar `ResponseEntity` con códigos HTTP estándar. |
| **Contratos** | `dto` | Definir objetos de entrada (`Request`) y salida (`Response`) desacoplados de las entidades JPA, protegiendo datos sensibles (ej. `passwordHash`). |
| **Mapeo** | `mapper` | Convertir de forma limpia y explícita entre entidades JPA y DTOs. |
| **Negocio** | `service` | Implementar reglas de negocio (`RN-001` a `RN-016`), cálculos, transiciones de estado y transacciones `@Transactional`. |
| **Persistencia** | `repository` | Interfaces Spring Data JPA para consultas parametrizadas, paginación (`Pageable`) y consultas de disponibilidad. |
| **Dominio / Modelo** | `entity` | Entidades JPA mapeadas a las tablas de PostgreSQL con restricciones e índices coherentes. |
| **Seguridad** | `security` | Configuración de Spring Security, filtro de validación JWT, `UserDetailsService` y control de acceso por rol (`CLIENTE`, `ADMIN`). |
| **Manejo de errores** | `exception` | Excepciones de dominio personalizadas (`ResourceNotFoundException`, `BusinessConflictException`) y `@RestControllerAdvice` centralizado. |
| **Configuración** | `config` | Configuración de CORS, OpenAPI/Swagger, `PasswordEncoder` (BCrypt) y auditoría. |

## 3. Organización de paquetes propuesta

```text
com.hotel.reservas
├── config/          # SecurityConfig, OpenApiConfig, CorsConfig
├── controller/      # AuthController, HotelController, HabitacionController, ReservaController, AdminController, NotificacionController
├── dto/
│   ├── request/     # LoginRequest, RegistroRequest, CrearReservaRequest, ...
│   └── response/    # AuthResponse, HotelResponse, ReservaResponse, ErrorResponse, ...
├── entity/          # Usuario, Rol, Hotel, TipoHabitacion, Habitacion, Reserva, Notificacion
├── exception/       # GlobalExceptionHandler, BusinessConflictException, ResourceNotFoundException
├── mapper/          # HotelMapper, HabitacionMapper, ReservaMapper, UsuarioMapper
├── repository/      # UsuarioRepository, HotelRepository, HabitacionRepository, ReservaRepository, ...
├── security/        # JwtService, JwtAuthenticationFilter, CustomUserDetailsService
└── service/         # AuthService, HotelService, HabitacionService, ReservaService, ReporteService, NotificacionService
```

## 4. Flujo de una petición HTTP (Cliente → Base de datos → Respuesta)

1. El **cliente web** envía una petición HTTP (ej. `POST /api/v1/reservas`) con cabecera `Authorization: Bearer <token>`.
2. El **Filtro de Seguridad (`JwtAuthenticationFilter`)** intercepta la petición, valida la firma y expiración del JWT, carga el usuario y su rol en el `SecurityContext`.
3. El **Controlador (`ReservaController`)** recibe el `CrearReservaRequest`, ejecuta Bean Validation (`@Valid`). Si hay errores de formato, responde `400 Bad Request` vía `GlobalExceptionHandler`.
4. El **Servicio (`ReservaService`)** inicia una transacción `@Transactional`, valida reglas de negocio (`RN-001` a `RN-007`), calcula noches y total, genera el código único y guarda la reserva y la notificación interna mediante los repositorios.
5. El **Repositorio (`ReservaRepository`)** ejecuta las consultas parametrizadas en **PostgreSQL** mediante Hibernate/JPA.
6. El **Mapper** transforma la entidad guardada en `ReservaResponse` y el controlador devuelve `201 Created` con el JSON resultante.

## 5. Evaluación y justificación tecnológica

| Tecnología | Propósito en el proyecto | Justificación |
| :--- | :--- | :--- |
| **Java 17 o 21 (LTS)** | Lenguaje principal del backend | Estabilidad a largo plazo, tipado fuerte, amplio soporte en Spring Boot 3.x. |
| **Spring Boot 3.x** | Framework de aplicación | Acelera configuración, inyección de dependencias, servidor embebido y pruebas. |
| **Spring Web** | Capa REST MVC | Estándar maduro para controladores REST, serialización JSON y códigos HTTP. |
| **Spring Data JPA + Hibernate** | Persistencia ORM | Reduce código repetitivo CRUD, soporta paginación y previene SQL injection con consultas parametrizadas. |
| **Spring Security** | Autenticación y autorización | Protección declarativa por roles (`@PreAuthorize` / `SecurityFilterChain`) y BCrypt integrado. |
| **PostgreSQL** | Base de datos relacional | Motor robusto ACID con tipos exactos (`numeric`, `date`, `timestamptz`) y soporte avanzado para evitar solapamiento de rangos. |
| **Bean Validation** | Validación de DTOs | Reglas declarativas (`@NotBlank`, `@Email`, `@FutureOrPresent`, `@Min`) antes de llegar al servicio. |
| **Springdoc OpenAPI** | Documentación de endpoints | Genera Swagger UI automáticamente a partir del código real sin desfase documental. |
| **Maven** | Gestión de dependencias y build | Estándar estable en Java para compilar, empaquetar y ejecutar pruebas. |
| **JUnit 5 + Mockito** | Pruebas unitarias y de servicios | Permite probar reglas de negocio y casos borde de reservas de forma aislada y rápida. |

## 6. Principios de diseño aplicados

- **SOLID & Alta cohesión / Bajo acoplamiento:** cada servicio atiende un agregado claro (`HotelService`, `ReservaService`) comunicándose por interfaces.
- **DRY & KISS:** validaciones y manejo de errores centralizados en `GlobalExceptionHandler` y `Bean Validation`, sin sobreingeniería.
- **Seguridad desde el diseño:** DTOs separados para nunca filtrar `passwordHash`, contraseñas cifradas con BCrypt y rutas protegidas por defecto.

## 7. Impacto de las funcionalidades diferenciales del MVP en la arquitectura

Las cuatro funcionalidades incorporadas al MVP (**calendario de disponibilidad**, **comprobante imprimible**, **calendario básico de ocupación** e **indicadores estadísticos básicos**) **no modifican el estilo arquitectónico ni introducen nuevas capas o dependencias externas**:
- El calendario de disponibilidad y el calendario de ocupación consultan directamente los rangos de fechas en `ReservaRepository`.
- El comprobante imprimible reutiliza el contrato `ReservaResponse` devuelto por `ReservaController`.
- Los indicadores básicos reutilizan `ReporteService` y `AdminController`.
- Las funcionalidades clasificadas como **Versión futura** (mapa con coordenadas, favoritos, comparador, QR de validación, alertas avanzadas y auditoría detallada) quedan fuera del alcance actual para mantener el principio KISS y la viabilidad en 4 semanas.
