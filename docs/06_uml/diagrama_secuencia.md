# Diagrama de Secuencia — Realizar una Reserva

Este diagrama ilustra la interacción entre capas durante `CU-05: Crear reserva hotelera` (`POST /api/v1/reservas`), resaltando la validación JWT, la transacción y la protección contra solapamiento de fechas.

```mermaid
sequenceDiagram
    actor C as Cliente
    participant UI as Frontend Web
    participant Sec as JwtAuthenticationFilter
    participant Ctrl as ReservaController
    participant Srv as ReservaService
    participant HabRepo as HabitacionRepository
    participant ResRepo as ReservaRepository
    participant NotifSrv as NotificacionService
    participant DB as PostgreSQL

    C->>UI: Confirma formulario de reserva
    UI->>Sec: POST /api/v1/reservas (Bearer JWT + JSON)
    Sec->>Sec: Valida firma y expiración del JWT
    Sec->>Ctrl: Petición autenticada (rol CLIENTE)
    Ctrl->>Ctrl: Valida DTO (@Valid)
    Ctrl->>Srv: crearReserva(usuarioId, request)
    activate Srv
    Srv->>HabRepo: findByIdWithLock(habitacionId)
    HabRepo->>DB: SELECT ... FOR UPDATE
    DB-->>HabRepo: Habitacion + Hotel
    Srv->>Srv: Valida hotel activo, estado DISPONIBLE y capacidad
    Srv->>ResRepo: existsSolapamiento(habitacionId, entrada, salida)
    ResRepo->>DB: SELECT COUNT(*) ... WHERE estado IN ('PENDIENTE','CONFIRMADA')
    DB-->>ResRepo: 0 (sin solapamiento)
    Srv->>Srv: Calcula noches, precioTotal y codigoReserva
    Srv->>ResRepo: save(reserva)
    ResRepo->>DB: INSERT INTO reservas (...)
    DB-->>ResRepo: Reserva guardada
    Srv->>NotifSrv: registrarNotificacion(usuario, reserva, CREACION)
    NotifSrv->>DB: INSERT INTO notificaciones (...)
    DB-->>NotifSrv: OK
    Srv-->>Ctrl: ReservaResponse
    deactivate Srv
    Ctrl-->>UI: 201 Created + ReservaResponse JSON
    UI-->>C: Muestra código de reserva y resumen
```
