# Diagrama de Casos de Uso

## 1. Catálogo de Casos de Uso

| ID | Caso de uso | Actor principal | Requisitos relacionados |
| :--- | :--- | :--- | :--- |
| **CU-01** | Registrarse como cliente | Visitante | RF-001 |
| **CU-02** | Iniciar y cerrar sesión | Visitante / Cliente / Admin | RF-002, RF-003 |
| **CU-03** | Consultar y editar perfil | Cliente / Admin | RF-004, RF-005 |
| **CU-04** | Buscar hoteles y habitaciones disponibles (incluye calendario 14 días) | Visitante / Cliente | RF-011, RF-016, RF-017, RF-018, RF-019, RF-020, RF-037 |
| **CU-05** | Crear reserva hotelera y generar comprobante | Cliente | RF-021, RF-022, RF-023, RF-024, RF-038 |
| **CU-06** | Consultar historial de reservas propias | Cliente | RF-025 |
| **CU-07** | Modificar reserva pendiente | Cliente | RF-026 |
| **CU-08** | Cancelar reserva propia | Cliente | RF-027 |
| **CU-09** | Consultar y leer notificaciones internas | Cliente | RF-034, RF-035, RF-036 |
| **CU-10** | Administrar usuarios y roles | Administrador | RF-006, RF-007 |
| **CU-11** | Gestionar hoteles (crear, editar, activar/desactivar) | Administrador | RF-008, RF-009, RF-010 |
| **CU-12** | Gestionar habitaciones y tipos | Administrador | RF-012, RF-013, RF-014, RF-015 |
| **CU-13** | Consultar y filtrar reservas globales | Administrador | RF-028, RF-029 |
| **CU-14** | Confirmar o cancelar reservas | Administrador | RF-030, RF-031 |
| **CU-15** | Visualizar panel administrativo, calendario de ocupación y reportes | Administrador | RF-032, RF-033, RF-039, RF-040 |

## 2. Diagrama A — Casos de Uso: Visitante y Cliente

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 25, 'rankSpacing': 60}}}%%
flowchart LR
    Visitante(["Visitante"])
    Cliente(["Cliente"])
    NotifSys(["Sistema de Notificaciones"])

    subgraph Publico["Acceso y Consulta Pública"]
        CU01["CU-01: Registrarse"]
        CU02["CU-02: Iniciar / Cerrar sesión"]
        CU04["CU-04: Buscar hoteles y disponibilidad"]
    end

    subgraph PrivadoCliente["Autogestión del Cliente"]
        CU03["CU-03: Gestionar perfil"]
        CU06["CU-06: Ver mis reservas"]
        CU09["CU-09: Consultar notificaciones"]
        CU05["CU-05: Crear reserva"]
        CU07["CU-07: Modificar reserva pendiente"]
        CU08["CU-08: Cancelar reserva propia"]
    end

    Visitante --> CU01
    Visitante --> CU02
    Visitante --> CU04

    Cliente --> CU02
    Cliente --> CU04
    Cliente --> CU03
    Cliente --> CU06
    Cliente --> CU09
    Cliente --> CU05
    Cliente --> CU07
    Cliente --> CU08

    CU05 -.->|"dispara"| NotifSys
    CU07 -.->|"dispara"| NotifSys
    CU08 -.->|"dispara"| NotifSys
```

## 3. Diagrama B — Casos de Uso: Administrador

```mermaid
%%{init: {'flowchart': {'nodeSpacing': 25, 'rankSpacing': 60}}}%%
flowchart LR
    Admin(["Administrador"])
    NotifSys(["Sistema de Notificaciones"])

    subgraph AdminCatalogo["Seguridad y Catálogo"]
        CU02A["CU-02: Iniciar / Cerrar sesión"]
        CU03A["CU-03: Gestionar perfil"]
        CU10["CU-10: Administrar usuarios y roles"]
        CU11["CU-11: Gestionar hoteles"]
        CU12["CU-12: Gestionar habitaciones y tipos"]
    end

    subgraph AdminOperacion["Operación y Reportes"]
        CU13["CU-13: Consultar/filtrar reservas"]
        CU15["CU-15: Ver panel y reportes"]
        CU14["CU-14: Confirmar/cancelar reservas"]
    end

    Admin --> CU02A
    Admin --> CU03A
    Admin --> CU10
    Admin --> CU11
    Admin --> CU12
    Admin --> CU13
    Admin --> CU15
    Admin --> CU14

    CU14 -.->|"dispara"| NotifSys
```
