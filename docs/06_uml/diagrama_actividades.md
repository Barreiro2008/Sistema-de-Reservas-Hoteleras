# Diagrama de Actividades — Proceso de Reserva

Este diagrama describe el flujo completo de actividades desde que un cliente busca disponibilidad hasta que la reserva queda registrada en estado `PENDIENTE` (o rechazada por validaciones de negocio).

```mermaid
flowchart TD
    Inicio(["Inicio"]) --> Buscar["Cliente ingresa ubicación, fechas y huéspedes"]
    Buscar --> ValFechas{"¿fechaSalida > fechaEntrada y entrada >= hoy?"}
    ValFechas -->|"No"| ErrFechas["Mostrar error de fechas (RN-002 / RN-003)"]
    ErrFechas --> Buscar
    ValFechas -->|"Sí"| Consultar["Consultar habitaciones disponibles sin solapamiento"]
    Consultar --> HayDisp{"¿Existen habitaciones disponibles?"}
    HayDisp -->|"No"| Vacio["Mostrar estado vacío y sugerir cambiar filtros"]
    Vacio --> Buscar
    HayDisp -->|"Sí"| Seleccionar["Cliente selecciona habitación y confirma solicitud"]
    Seleccionar --> Auth{"¿Cliente autenticado?"}
    Auth -->|"No"| Login["Redirigir a inicio de sesión / registro"]
    Login --> Seleccionar
    Auth -->|"Sí"| Tx["Iniciar transacción en ReservaService"]
    Tx --> ValHotelHab{"¿Hotel activo y habitación DISPONIBLE? (RN-006, RN-007)"}
    ValHotelHab -->|"No"| ErrEstado["Rechazar con 409 Conflict"]
    ValHotelHab -->|"Sí"| ValCap{"¿Huéspedes <= capacidadMaxima? (RN-004)"}
    ValCap -->|"No"| ErrCap["Rechazar con 400 Bad Request"]
    ValCap -->|"Sí"| ValSolap{"¿Libre sin solapamiento en PostgreSQL? (RN-001)"}
    ValSolap -->|"No"| ErrSolap["Rechazar con 409 Conflict"]
    ValSolap -->|"Sí"| Calc["Calcular noches, precio total y código único (RN-005, RN-015)"]
    Calc --> Guardar["Persistir Reserva (PENDIENTE) y Notificación interna"]
    Guardar --> Fin(["Mostrar confirmación con código de reserva"])
```
