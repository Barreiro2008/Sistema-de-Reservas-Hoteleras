# Diagramas de Arquitectura

## 1. Diagrama de componentes y capas (Monolito Modular)

```mermaid
flowchart TB
    Client["Cliente Web (Navegador / Frontend)"]

    subgraph SpringBoot["Backend Spring Boot (Monolito Modular)"]
        direction TB
        Sec["Security Filter Chain (JWT + Roles)"]
        Ctrl["Capa Controller (REST API /api/v1)"]
        Exc["GlobalExceptionHandler (@RestControllerAdvice)"]
        Srv["Capa Service (@Transactional + Reglas de Negocio)"]
        Map["Mappers (DTO <-> Entity)"]
        Repo["Capa Repository (Spring Data JPA)"]
        Ent["Capa Entity (Modelo JPA)"]
    end

    DB[("PostgreSQL\nBase de Datos Relacional")]

    Client -->|"HTTPS / JSON + Bearer JWT"| Sec
    Sec -->|"Usuario autenticado"| Ctrl
    Ctrl -->|"Errores / Excepciones"| Exc
    Exc -->|"ErrorResponse JSON"| Client
    Ctrl -->|"DTO Request"| Srv
    Srv --> Map
    Srv --> Repo
    Repo --> Ent
    Ent -->|"JDBC / Hibernate"| DB
```

## 2. Flujo de petición y validación de seguridad

```mermaid
flowchart LR
    Req["Petición HTTP"] --> Filter{"¿Ruta pública?"}
    Filter -->|"Sí (ej. GET /hoteles, POST /auth/login)"| Ctrl["Controller"]
    Filter -->|"No"| JWT{"¿JWT válido?"}
    JWT -->|"No"| E401["401 Unauthorized"]
    JWT -->|"Sí"| Role{"¿Rol autorizado?"}
    Role -->|"No"| E403["403 Forbidden"]
    Role -->|"Sí"| Ctrl
    Ctrl --> Val{"¿@Valid OK?"}
    Val -->|"No"| E400["400 Bad Request"]
    Val -->|"Sí"| Srv["Service (@Transactional)"]
    Srv --> Resp["200 / 201 / 409 JSON"]
```
