# Diagrama de Clases Conceptual

El diagrama de clases conceptual refleja exactamente las entidades del dominio, sus atributos principales, métodos de negocio esenciales y enumeraciones de estado, manteniendo total coherencia con el Modelo Entidad-Relación y las reglas de negocio.

## 1. Modelo de Dominio Principal

```mermaid
classDiagram
    direction TB

    class Rol {
        +Long id
        +String nombre
        +String descripcion
    }

    class Usuario {
        +Long id
        +String nombreCompleto
        +String email
        +String passwordHash
        +String telefono
        +String documentoIdentidad
        +Boolean activo
        +OffsetDateTime creadoEn
        +estaActivo() Boolean
    }

    class Notificacion {
        +Long id
        +TipoNotificacion tipo
        +String titulo
        +String mensaje
        +Boolean leida
        +OffsetDateTime creadoEn
        +marcarComoLeida() void
    }

    class Reserva {
        +Long id
        +String codigoReserva
        +LocalDate fechaEntrada
        +LocalDate fechaSalida
        +Integer numeroHuespedes
        +Integer cantidadNoches
        +BigDecimal precioNocheAplicado
        +BigDecimal precioTotal
        +EstadoReserva estado
        +String observaciones
        +String motivoCancelacion
        +OffsetDateTime canceladaEn
        +calcularNoches() Integer
        +calcularTotal() BigDecimal
        +confirmar() void
        +cancelar(String motivo) void
    }

    class Habitacion {
        +Long id
        +String codigo
        +Integer capacidadMaxima
        +Integer numeroCamas
        +BigDecimal precioPorNoche
        +String descripcion
        +String servicios
        +EstadoHabitacion estado
        +esReservable() Boolean
    }

    class Hotel {
        +Long id
        +String nombre
        +String descripcion
        +String direccion
        +String ciudad
        +String pais
        +String telefono
        +String emailContacto
        +String imagenUrl
        +String servicios
        +Boolean activo
        +estaActivo() Boolean
    }

    class TipoHabitacion {
        +Long id
        +String nombre
        +String descripcion
    }

    Rol "1" --> "0..*" Usuario : asigna
    Usuario "1" --> "0..*" Reserva : realiza
    Usuario "1" --> "0..*" Notificacion : recibe
    Reserva "1" --> "0..*" Notificacion : origina
    Habitacion "1" --> "0..*" Reserva : se_asocia
    Hotel "1" --> "0..*" Habitacion : contiene
    TipoHabitacion "1" --> "0..*" Habitacion : clasifica
```

## 2. Enumeraciones de Estado del Dominio

```mermaid
classDiagram
    direction LR

    class EstadoHabitacion {
        <<enumeration>>
        DISPONIBLE
        MANTENIMIENTO
        INACTIVA
    }

    class EstadoReserva {
        <<enumeration>>
        PENDIENTE
        CONFIRMADA
        CANCELADA
        COMPLETADA
    }

    class TipoNotificacion {
        <<enumeration>>
        CREACION
        CONFIRMACION
        MODIFICACION
        CANCELACION
        RECORDATORIO
    }
```
