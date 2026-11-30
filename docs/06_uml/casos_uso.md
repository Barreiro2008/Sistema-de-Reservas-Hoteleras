# Diagrama de Casos de Uso

## 1. Catálogo de Casos de Uso

| ID | Caso de uso | Actor principal | Requisitos relacionados |
| :--- | :--- | :--- | :--- |
| **CU-01** | Registrarse como cliente | Visitante | RF-001 |
| **CU-02** | Iniciar y cerrar sesión | Visitante / Cliente / Admin | RF-002, RF-003 |
| **CU-03** | Consultar y editar perfil | Cliente / Admin | RF-004, RF-005 |
| **CU-04** | Buscar hoteles y habitaciones disponibles | Visitante / Cliente | RF-011, RF-016, RF-017, RF-018, RF-019, RF-020 |
| **CU-05** | Crear reserva hotelera | Cliente | RF-021, RF-022, RF-023, RF-024 |
| **CU-06** | Consultar historial de reservas propias | Cliente | RF-025 |
| **CU-07** | Modificar reserva pendiente | Cliente | RF-026 |
| **CU-08** | Cancelar reserva propia | Cliente | RF-027 |
| **CU-09** | Consultar y leer notificaciones internas | Cliente | RF-034, RF-035, RF-036 |
| **CU-10** | Administrar usuarios y roles | Administrador | RF-006, RF-007 |
| **CU-11** | Gestionar hoteles (crear, editar, activar/desactivar) | Administrador | RF-008, RF-009, RF-010 |
| **CU-12** | Gestionar habitaciones y tipos | Administrador | RF-012, RF-013, RF-014, RF-015 |
| **CU-13** | Consultar y filtrar reservas globales | Administrador | RF-028, RF-029 |
| **CU-14** | Confirmar o cancelar reservas | Administrador | RF-030, RF-031 |
| **CU-15** | Visualizar panel administrativo y reportes | Administrador | RF-032, RF-033 |

## 2. Diagrama de Casos de Uso (Mermaid)

```mermaid
flowchart LR
    Visitante(["Visitante"])
    Cliente(["Cliente"])
    Admin(["Administrador"])
    NotifSys(["Sistema de Notificaciones"])

    subgraph Sistema["Sistema de Reservas Hoteleras"]
        CU01["CU-01: Registrarse"]
        CU02["CU-02: Iniciar / Cerrar sesión"]
        CU03["CU-03: Gestionar perfil"]
        CU04["CU-04: Buscar hoteles y disponibilidad"]
        CU05["CU-05: Crear reserva"]
        CU06["CU-06: Ver mis reservas"]
        CU07["CU-07: Modificar reserva pendiente"]
        CU08["CU-08: Cancelar reserva propia"]
        CU09["CU-09: Consultar notificaciones"]
        CU10["CU-10: Administrar usuarios y roles"]
        CU11["CU-11: Gestionar hoteles"]
        CU12["CU-12: Gestionar habitaciones y tipos"]
        CU13["CU-13: Consultar/filtrar reservas"]
        CU14["CU-14: Confirmar/cancelar reservas"]
        CU15["CU-15: Ver panel y reportes"]
    end

    Visitante --> CU01
    Visitante --> CU02
    Visitante --> CU04

    Cliente --> CU02
    Cliente --> CU03
    Cliente --> CU04
    Cliente --> CU05
    Cliente --> CU06
    Cliente --> CU07
    Cliente --> CU08
    Cliente --> CU09

    Admin --> CU02
    Admin --> CU03
    Admin --> CU10
    Admin --> CU11
    Admin --> CU12
    Admin --> CU13
    Admin --> CU14
    Admin --> CU15

    CU05 -.->|"dispara"| NotifSys
    CU07 -.->|"dispara"| NotifSys
    CU08 -.->|"dispara"| NotifSys
    CU14 -.->|"dispara"| NotifSys
```
