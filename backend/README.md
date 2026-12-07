# Backend — Sistema de Reservas Hoteleras (Sprint 2)

API REST desarrollada con **Java 21**, **Spring Boot 3.3.5**, **Spring Security (JWT + BCrypt)**, **Spring Data JPA**, **PostgreSQL** y **Springdoc OpenAPI**.

## Cómo ejecutar en local

1. **Levantar PostgreSQL con Docker:**
   ```bash
   cd backend
   docker compose up -d
   ```
   Esto crea la base de datos `reservas_hoteleras` con las 7 tablas, la restricción de no solapamiento (`EXCLUDE USING gist`) y datos iniciales de hoteles y habitaciones (`db/init.sql`).

2. **Ejecutar el backend:**
   ```bash
   mvn spring-boot:run
   ```

3. **Documentación interactiva (Swagger UI):**
   - Abrir `http://localhost:8080/swagger-ui.html`
   - Cuentas iniciales creadas automáticamente (`DataInitializer`):
     - **Admin:** `admin@estadia.demo` / `Admin123`
     - **Cliente:** `cliente@estadia.demo` / `Password123`

4. **Ejecutar pruebas:**
   ```bash
   mvn test
   ```
