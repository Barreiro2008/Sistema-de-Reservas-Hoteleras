# Diagrama de Actividades — Proceso de Reserva

Este diagrama describe el flujo completo de actividades desde que un cliente busca disponibilidad hasta que la reserva queda registrada en estado `PENDIENTE` (o rechazada por validaciones de negocio).

```mermaid
%%{init: {'flowchart': {'curve': 'ortho', 'nodeSpacing': 35, 'rankSpacing': 40}}}%%
flowchart TD
    Inicio(["Inicio"]) --> Buscar["1. Ingresar ubicación, fechas y huéspedes"]
    Buscar --> ValFechas{"¿Fechas válidas? (RN-002, RN-003)"}
    ValFechas -->|"No"| ErrFechas["Mostrar error de fechas"]
    ErrFechas --> Buscar

    ValFechas -->|"Sí"| Consultar["2. Consultar habitaciones disponibles"]
    Consultar --> HayDisp{"¿Hay opciones libres?"}
    HayDisp -->|"No"| Vacio["Mostrar estado vacío y sugerir otros filtros"]
    Vacio --> Buscar

    HayDisp -->|"Sí"| Seleccionar["3. Seleccionar habitación y confirmar"]
    Seleccionar --> Auth{"¿Cliente autenticado?"}
    Auth -->|"No"| Login["Solicitar inicio de sesión / registro"]
    Login --> Seleccionar

    Auth -->|"Sí"| Tx["4. Iniciar transacción en ReservaService"]
    Tx --> ValHotelHab{"¿Hotel activo y habitación DISPONIBLE?"}
    ValHotelHab -->|"No"| ErrEstado["Rechazar: 409 Conflict"]

    ValHotelHab -->|"Sí"| ValCap{"¿Huéspedes <= capacidadMaxima?"}
    ValCap -->|"No"| ErrCap["Rechazar: 400 Bad Request"]

    ValCap -->|"Sí"| ValSolap{"¿Sin solapamiento en PostgreSQL? (RN-001)"}
    ValSolap -->|"No"| ErrSolap["Rechazar: 409 Conflict"]

    ValSolap -->|"Sí"| Calc["5. Calcular noches, total y código único"]
    Calc --> Guardar["6. Guardar Reserva (PENDIENTE) y Notificación"]
    Guardar --> Fin(["Fin: Mostrar confirmación con código"])
```
