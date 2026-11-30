# Diagramas de Arquitectura

## 1. Diagrama de componentes y capas (Monolito Modular)

```mermaid
%%{init: {'flowchart': {'curve': 'ortho', 'nodeSpacing': 40, 'rankSpacing': 50}}}%%
flowchart TB
    Client["Cliente Web (Navegador / Frontend)"]

    subgraph SpringBoot["Backend Spring Boot — Monolito Modular por Capas"]
        direction TB
        Sec["Security Filter Chain (JWT + Control de Roles)"]
        Ctrl["Capa Controller (API REST /api/v1)"]
        Exc["GlobalExceptionHandler (@RestControllerAdvice)"]
        Srv["Capa Service (@Transactional + Reglas de Negocio)"]
        Map["Mappers (DTO <-> Entity)"]
        Repo["Capa Repository (Spring Data JPA)"]
        Ent["Capa Entity (Modelo JPA)"]

        Sec --> Ctrl
        Ctrl --> Srv
        Ctrl -.->|"Errores / Validación"| Exc
        Srv --> Map
        Srv --> Repo
        Repo --> Ent
    end

    DB[("PostgreSQL\nBase de Datos Relacional")]

    Client -->|"HTTPS / JSON + Bearer JWT"| Sec
    Ent -->|"JDBC / Hibernate"| DB
```

## 2. Flujo de petición y validación de seguridad

```mermaid
%%{init: {'flowchart': {'curve': 'ortho', 'nodeSpacing': 35, 'rankSpacing': 45}}}%%
flowchart TD
    Req["Petición HTTP entrante"] --> Pub{"¿Ruta pública?"}
    Pub -->|"Sí"| Ctrl["Controller"]
    Pub -->|"No"| JWT{"¿JWT válido?"}
    JWT -->|"No"| E401["401 Unauthorized"]
    JWT -->|"Sí"| Role{"¿Rol autorizado?"}
    Role -->|"No"| E403["403 Forbidden"]
    Role -->|"Sí"| Ctrl
    Ctrl --> Val{"¿@Valid correcto?"}
    Val -->|"No"| E400["400 Bad Request"]
    Val -->|"Sí"| Srv["Service (@Transactional)"]
    Srv --> Resp["Respuesta JSON (200 / 201 / 409)"]
```
