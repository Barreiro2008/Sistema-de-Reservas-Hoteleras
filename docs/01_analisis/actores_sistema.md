# Actores del Sistema y Descripción General de la Solución

## 1. Identificación de actores

| Actor | Tipo | Descripción | Responsabilidades principales |
| :--- | :--- | :--- | :--- |
| **Visitante (Usuario no autenticado)** | Humano / Primario | Persona que accede a la plataforma sin iniciar sesión. | Explorar hoteles, consultar habitaciones, aplicar filtros de búsqueda, ver disponibilidad referencial, registrarse como cliente o iniciar sesión. |
| **Cliente (Huésped)** | Humano / Primario | Usuario autenticado con rol `CLIENTE`. | Todo lo del visitante más: crear reservas, consultar su historial, modificar o cancelar sus propias reservas, editar su perfil y consultar sus notificaciones internas. |
| **Administrador** | Humano / Primario | Usuario autenticado con rol `ADMIN`. | Gestionar hoteles y habitaciones (crear, editar, activar/desactivar), administrar reservas (confirmar, cancelar, filtrar), consultar información de clientes asociados a reservas, gestionar usuarios/roles y consultar el panel de reportes. |
| **Sistema de Notificaciones Internas** | Interno / Secundario | Componente lógico de la aplicación. | Generar registros de notificación ante eventos clave del ciclo de vida de una reserva (creación, confirmación, cancelación, cambio de estado). |

## 2. Descripción general de la solución

La solución propuesta es una **aplicación web cliente-servidor** respaldada por una **API REST** desarrollada en **Java y Spring Boot**, conectada a una base de datos relacional **PostgreSQL**.

El visitante o cliente interactúa con una interfaz web responsiva donde puede buscar hoteles por ubicación, rango de fechas, capacidad y precio. Al confirmar una solicitud de reserva, el backend valida en una transacción atómica que el hotel y la habitación estén activos, que la capacidad no sea superada y que no existan reservas confirmadas o activas con fechas superpuestas; calcula automáticamente el número de noches y el monto total, asigna un código único de reserva y registra una notificación interna.

Por su parte, el administrador dispone de un panel de control protegido por rol para mantener actualizado el catálogo de hoteles y habitaciones, supervisar el estado de las reservas y visualizar métricas de ocupación por periodo y por hotel.
