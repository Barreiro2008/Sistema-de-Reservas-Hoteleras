# Diagrama de Secuencia — Realizar una Reserva

Este diagrama ilustra la interacción entre capas durante `CU-05: Crear reserva hotelera` (`POST /api/v1/reservas`), resaltando la validación JWT, la transacción y la protección contra solapamiento de fechas.

```mermaid
sequenceDiagram
    autonumber
    actor C as Cliente
    participant UI as Frontend Web
    participant Sec as Filtro JWT
    participant Ctrl as ReservaController
    participant Srv as ReservaService
    participant Repo as Repositorios JPA
    participant DB as PostgreSQL

    C->>UI: Confirma formulario de reserva
    UI->>Sec: POST /api/v1/reservas (Bearer JWT + JSON)
    Sec->>Sec: Valida firma y expiración del JWT
    Sec->>Ctrl: Petición autenticada (rol CLIENTE)
    Ctrl->>Ctrl: Valida DTO (@Valid)
    Ctrl->>Srv: crearReserva(usuarioId, request)
    activate Srv
    Srv->>Repo: Bloquea habitación (FOR UPDATE)
    Repo->>DB: SELECT ... FROM habitaciones FOR UPDATE
    DB-->>Repo: Habitacion + Hotel
    Srv->>Srv: Valida hotel activo, estado y capacidad
    Srv->>Repo: Verifica solapamiento de fechas
    Repo->>DB: SELECT COUNT(*) ... WHERE estado IN ('PENDIENTE','CONFIRMADA')
    DB-->>Repo: 0 (sin solapamiento)
    Srv->>Srv: Calcula noches, total y código único
    Srv->>Repo: Guarda Reserva y Notificación interna
    Repo->>DB: INSERT INTO reservas / notificaciones
    DB-->>Repo: Registros confirmados
    Srv-->>Ctrl: ReservaResponse
    deactivate Srv
    Ctrl-->>UI: 201 Created + ReservaResponse JSON
    UI-->>C: Muestra código de reserva y resumen
```
