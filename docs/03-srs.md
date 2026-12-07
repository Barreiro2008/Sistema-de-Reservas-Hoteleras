# Especificación de Requisitos de Software (SRS)
## Sistema de Reservas Hoteleras (`Estadia`)

**Estándar de referencia:** IEEE Std 830-1998 (*IEEE Recommended Practice for Software Requirements Specifications*)  
**Versión:** 1.0  
**Fecha:** 7 de diciembre de 2026  
**Estado:** Aprobado (Semana 1 — Análisis y diseño)  
**Aprendiz:** Juan Manuel Barreiro Polo (SENA — ADSO)  
**Repositorio oficial en GitHub:** https://github.com/Barreiro2008/Sistema-de-Reservas-Hoteleras  
**Mockups en Google Stitch:** https://stitch.google.com/projects/16108700948321487765  

---

### Control de Versiones

| Versión | Fecha | Descripción del cambio | Responsable |
| :--- | :--- | :--- | :--- |
| 1.0 | 2026-12-07 | Estructuración formal del SRS bajo IEEE Std 830-1998 a partir de `docs/01-documento-requisitos.md`, `docs/02-backlog-historias.md` y `docs/prototipo/`. | Juan Manuel Barreiro Polo |

---

## Tabla de Contenido

1. [Introducción](#1-introducción)
   - [1.1 Propósito](#11-propósito)
   - [1.2 Alcance](#12-alcance)
   - [1.3 Definiciones, acrónimos y abreviaturas](#13-definiciones-acrónimos-y-abreviaturas)
   - [1.4 Referencias](#14-referencias)
   - [1.5 Visión general del documento](#15-visión-general-del-documento)
2. [Descripción General](#2-descripción-general)
   - [2.1 Perspectiva del producto](#21-perspectiva-del-producto)
   - [2.2 Funciones del producto](#22-funciones-del-producto)
   - [2.3 Características de los usuarios](#23-características-de-los-usuarios)
   - [2.4 Restricciones](#24-restricciones)
   - [2.5 Suposiciones y dependencias](#25-suposiciones-y-dependencias)
   - [2.6 Distribución de requisitos (MVP vs. Versión Futura)](#26-distribución-de-requisitos-mvp-vs-versión-futura)
3. [Requisitos Específicos](#3-requisitos-específicos)
   - [3.1 Requisitos de interfaces externas](#31-requisitos-de-interfaces-externas)
   - [3.2 Requisitos funcionales](#32-requisitos-funcionales)
   - [3.3 Requisitos de rendimiento](#33-requisitos-de-rendimiento)
   - [3.4 Restricciones de diseño](#34-restricciones-de-diseño)
   - [3.5 Atributos del sistema de software](#35-atributos-del-sistema-de-software)
   - [3.6 Otros requisitos (Base de datos lógica y reglas de negocio)](#36-otros-requisitos-base-de-datos-lógica-y-reglas-de-negocio)
4. [Apéndices](#4-apéndices)
   - [Apéndice A: Matriz de permisos por rol (RBAC)](#apéndice-a-matriz-de-permisos-por-rol-rbac)
   - [Apéndice B: Matriz de trazabilidad (Módulo ↔ Épica ↔ HU ↔ RF ↔ Entidad)](#apéndice-b-matriz-de-trazabilidad-módulo--épica--hu--rf--entidad)

---

## 1. Introducción

### 1.1 Propósito
El propósito de este documento es definir de manera formal, completa e inequívoca los requisitos funcionales, no funcionales, de interfaz, de datos y de calidad del **Sistema de Reservas Hoteleras (`Estadia`)**, siguiendo la estructura recomendada por el estándar **IEEE Std 830-1998**.

Este documento está dirigido a:
- **Equipo de desarrollo (Backend y Frontend):** como referencia técnica para implementar controladores REST, servicios transaccionales, repositorios JPA, entidades PostgreSQL e interfaces web.
- **Aseguramiento de la calidad (QA):** como base verificable para probar casos de éxito, errores de validación, control de acceso y prevención de solapamiento de reservas.
- **Evaluadores académicos SENA (ADSO):** como sustento formal del análisis, alcance del MVP, reglas de negocio y decisiones arquitectónicas.

### 1.2 Alcance
El sistema a desarrollar es una **Plataforma Web centralizada de Reservas Hoteleras**, construida con **Java 21 (LTS), Spring Boot 3.x** y **PostgreSQL**, junto con un frontend web responsivo (**HTML5, CSS3 y JavaScript**).

El **MVP (4 semanas)** cubre **8 módulos funcionales** (`Autenticación y usuarios`, `Hoteles`, `Habitaciones`, `Búsqueda y consulta`, `Gestión de reservas`, `Administración de reservas`, `Panel administrativo y reportes` y `Notificaciones internas`) y **3 perfiles de usuario** (`Visitante`, `Cliente` y `Administrador`), permitiendo:
- Consultar hoteles activos y habitaciones disponibles por ciudad, fechas, precio y capacidad, con calendario visual de disponibilidad (14 días).
- Crear reservas transaccionales garantizando **cero sobreventa (sin fechas superpuestas)**, calculando automáticamente noches y valor total en el servidor, generando un código único (`RES-YYYYMMDD-XXXX`) y un comprobante imprimible.
- Administrar hoteles, habitaciones, usuarios, confirmar/cancelar reservas y visualizar indicadores básicos y calendario de ocupación de 7 días.

**Fuera del alcance del MVP (Versión 2.0 / Futura):** pasarelas de pago reales, envío externo de correos SMTP/SMS, recuperación automática de contraseña por correo, mapa interactivo (Leaflet/OSM), lista de favoritos, comparador de hoteles, QR de validación en recepción, centro avanzado de alertas y auditoría detallada.

### 1.3 Definiciones, acrónimos y abreviaturas

| Término / Acrónimo | Definición |
| :--- | :--- |
| **SRS** | *Software Requirements Specification* (Especificación de Requisitos de Software). |
| **MVP** | *Minimum Viable Product* (Producto Mínimo Viable). |
| **RF / RNF / RN** | Requisito Funcional / Requisito No Funcional / Regla de Negocio. |
| **HU / EP** | Historia de Usuario / Épica del Product Backlog. |
| **MER** | Modelo Entidad-Relación. |
| **RBAC** | *Role-Based Access Control* (Control de Acceso Basado en Roles). |
| **JWT** | *JSON Web Token*, estándar utilizado para autenticación stateless en la API REST. |
| **Check-in / Check-out** | Fecha de entrada (`fecha_entrada`) y fecha de salida (`fecha_salida`) de una reserva. |
| **Solapamiento** | Cruce de fechas entre dos reservas activas (`PENDIENTE` o `CONFIRMADA`) sobre una misma habitación (`entradaA < salidaB` y `salidaA > entradaB`). |

### 1.4 Referencias
1. **IEEE Std 830-1998:** *IEEE Recommended Practice for Software Requirements Specifications*.
2. **Repositorio GitHub:** https://github.com/Barreiro2008/Sistema-de-Reservas-Hoteleras
3. **Mockups en Google Stitch:** https://stitch.google.com/projects/16108700948321487765
4. `README.md`: Visión general, stack tecnológico, roles, módulos y flujo de ramas Git Flow (`main`, `dev`, `QA`).
5. `docs/01-documento-requisitos.md`: Análisis completo, arquitectura, modelo ER PostgreSQL, diagramas UML, seguridad (Ley 1581 de 2012) y matriz de trazabilidad.
6. `docs/02-backlog-historias.md`: Product Backlog con 8 épicas, 30 historias de usuario MVP (`HU-001` a `HU-030`) y 6 historias futuras (`HU-FUT-01` a `HU-FUT-06`).
7. `docs/mockups/prototipo/index.html`: Prototipo web navegable del MVP (11 pantallas HTML5/CSS3/JS).

### 1.5 Visión general del documento
Este SRS sigue la Sección 5 del estándar **IEEE Std 830-1998**:
- **Sección 2 (Descripción General):** presenta la arquitectura general, funciones del producto, perfiles de usuario, restricciones, suposiciones y separación entre MVP y Versión futura.
- **Sección 3 (Requisitos Específicos):** detalla las interfaces externas, los **40 requisitos funcionales del MVP** (más 6 futuros), rendimiento, restricciones de diseño, atributos de calidad y el modelo lógico PostgreSQL con sus 18 reglas de negocio.
- **Sección 4 (Apéndices):** incluye la matriz de permisos por rol (RBAC) y la matriz de trazabilidad completa.

---

## 2. Descripción General

### 2.1 Perspectiva del producto
En muchos establecimientos hoteleros pequeños y medianos, el control de habitaciones y reservas se realiza manualmente mediante hojas de cálculo o mensajería, ocasionando sobreventa (cruce de fechas), poca visibilidad de disponibilidad en tiempo real, desorden en estados de reserva y ausencia de métricas operativas.

El **Sistema de Reservas Hoteleras (`Estadia`)** es una aplicación web independiente bajo arquitectura de **monolito modular por capas** en **Spring Boot**, respaldada por **PostgreSQL** y documentada con **Springdoc OpenAPI**.

```text
[ Cliente Web (HTML5 + CSS3 + JavaScript / Prototipo) ]
                        │ HTTPS (JSON + Bearer JWT)
                        ▼
[ Backend Java 21 / Spring Boot 3.x (Monolito Modular) ]
  Security (JWT + BCrypt) → Controller → Service (@Transactional) → Repository
                        │
                        ▼ JDBC / Hibernate
[ Base de Datos PostgreSQL (7 Entidades + EXCLUDE USING gist) ]
```

### 2.2 Funciones del producto
1. **Autenticación y usuarios:** Registro de clientes, inicio/cierre de sesión con JWT, consulta y edición de perfil, administración de usuarios y roles (`CLIENTE`, `ADMIN`).
2. **Gestión de hoteles:** Registro, edición, activación/desactivación, contacto, servicios e imagen.
3. **Gestión de habitaciones:** Registro, edición, tipos de habitación, capacidad máxima, camas, tarifa por noche y estado (`DISPONIBLE`, `MANTENIMIENTO`, `INACTIVA`).
4. **Búsqueda y consulta:** Búsqueda por ciudad/ubicación, rango de fechas libres, precio y capacidad, más calendario visual de disponibilidad (14 días).
5. **Gestión de reservas:** Creación transaccional sin solapamiento, cálculo automático de noches y total, código único (`RES-YYYYMMDD-XXXX`), comprobante imprimible, historial, modificación en `PENDIENTE` y cancelación (≥ 24 h).
6. **Administración de reservas:** Consulta global, búsqueda por código, filtros por estado/hotel/fechas, confirmación (`PENDIENTE` → `CONFIRMADA`) y cancelación con motivo obligatorio.
7. **Panel administrativo y reportes:** Contadores operativos, indicadores básicos por estado/hotel, calendario de ocupación de 7 días y reportes por periodo/hotel.
8. **Notificaciones internas:** Registro automático y consulta en plataforma ante creación, confirmación, modificación, cancelación y recordatorios (≤ 48 h).

### 2.3 Características de los usuarios

| Actor / Rol | Perfil | Responsabilidades principales |
| :--- | :--- | :--- |
| **Visitante** (no autenticado) | Público general con manejo básico de navegador. | Explora hoteles activos, filtra por ubicación/fechas/precio/capacidad, consulta disponibilidad y se registra o inicia sesión. |
| **Cliente** (`CLIENTE`) | Huésped registrado con manejo básico de web. | Crea reservas, consulta su historial y comprobantes, modifica solicitudes `PENDIENTE`, cancela (≥ 24 h), edita su perfil y lee notificaciones internas. |
| **Administrador** (`ADMIN`) | Personal hotelero / TI con dominio medio-alto. | Gestiona hoteles, habitaciones, tipos y usuarios; confirma o cancela reservas (con motivo); consulta métricas, calendario de ocupación y reportes. |

### 2.4 Restricciones
- **Tecnológicas:** Backend en **Java 21 (LTS) + Spring Boot 3.x**; base de datos **PostgreSQL**; gestión de build con **Maven**; documentación API con **Springdoc OpenAPI**.
- **Seguridad y secretos:** Contraseñas cifradas con **BCrypt** (costo ≥ 10); autenticación stateless con **JWT**; credenciales externalizadas por variables de entorno (`.env` excluido en `.gitignore`).
- **Control de versiones:** Estrategia Git Flow adaptada (`main`, `QA`, `dev`, `docs/*`, `feature/*`, `fix/*`) con Conventional Commits y Pull Requests hacia `dev`.
- **Integridad histórica (`RN-016`):** Prohibido el borrado físico de hoteles, habitaciones o reservas con historial; se usa desactivación lógica o estados terminales.

### 2.5 Suposiciones y dependencias
- Se asume disponibilidad de **Java 21 (JDK)**, **Maven** y **PostgreSQL 15+** (local o en contenedor Docker) para ejecutar el backend.
- Se asume acceso desde navegadores modernos actualizados (Google Chrome, Microsoft Edge o Mozilla Firefox).
- Las notificaciones externas por correo (SMTP) y pasarelas de pago no forman parte de esta versión.

### 2.6 Distribución de requisitos (MVP vs. Versión Futura)

| Categoría | Alcance incluido |
| :--- | :--- |
| **MVP (Semanas 1–4)** | `RF-001` a `RF-040` (40 requisitos funcionales), `RNF-001` a `RNF-018` (18 no funcionales), `RN-001` a `RN-018` (18 reglas de negocio), `HU-001` a `HU-030` (30 historias / 81 Story Points). Incluye calendario de disponibilidad (14 días), comprobante imprimible, calendario de ocupación (7 días) e indicadores básicos. |
| **Versión Futura (v2.0)** | `RF-FUT-01` a `RF-FUT-06` y `HU-FUT-01` a `HU-FUT-06`: mapa interactivo (Leaflet/OSM), lista de favoritos, comparador de hoteles, QR de validación en recepción, centro avanzado de alertas e historial detallado de auditoría. |

---

## 3. Requisitos Específicos

### 3.1 Requisitos de interfaces externas

#### 3.1.1 Interfaces de usuario (UI)
- Interfaz web **responsiva** (escritorio ≥ 1280 px, tablet 768 px, móvil ≥ 360 px) validada en `docs/prototipo/` (11 pantallas implementadas en el prototipo MVP y 15 especificadas en diseño).
- Navegación diferenciada para Visitante, Cliente y Administrador, con estados vacíos informativos, validaciones por campo y confirmación previa en acciones destructivas.

#### 3.1.2 Interfaces de hardware
No requiere hardware especializado. Opera en servidores estándar con JVM + PostgreSQL y navegadores web en PC, portátil, tablet o móvil.

#### 3.1.3 Interfaces de software
- **Persistencia:** PostgreSQL mediante **Spring Data JPA / Hibernate** con consultas parametrizadas.
- **Documentación API:** **Springdoc OpenAPI (Swagger UI)** en `/swagger-ui.html`.

#### 3.1.4 Interfaces de comunicaciones
- API REST sobre **HTTP/HTTPS** en formato **JSON** (`/api/v1/...`), con cabecera `Authorization: Bearer <JWT>` en rutas protegidas.

---

### 3.2 Requisitos funcionales

#### 3.2.1 Módulo 1: Autenticación y usuarios (`EP-01`)
- **RF-001:** Permitir el registro de clientes con nombre, correo único, teléfono, documento y contraseña cifrada (`BCrypt`), asignando rol `CLIENTE`.
- **RF-002:** Autenticar usuarios por correo y contraseña devolviendo un token JWT válido.
- **RF-003:** Permitir el cierre de sesión descartando el token activo en el cliente.
- **RF-004:** Permitir al usuario autenticado consultar su perfil personal sin exponer `password_hash`.
- **RF-005:** Permitir al usuario autenticado editar su nombre, teléfono y contraseña (validando la actual).
- **RF-006:** Permitir al Administrador listar usuarios, activar/desactivar cuentas y asignar roles (`CLIENTE`, `ADMIN`).
- **RF-007:** Restringir cada endpoint según el rol autenticado y propiedad del recurso (`401`/`403`).

#### 3.2.2 Módulo 2: Gestión de hoteles (`EP-02`)
- **RF-008:** Permitir al Administrador registrar hoteles con nombre, descripción, dirección, ciudad, país, contacto, URL de imagen y servicios.
- **RF-009:** Permitir al Administrador editar la información de un hotel existente.
- **RF-010:** Permitir al Administrador activar o desactivar un hotel sin eliminar su historial.
- **RF-011:** Permitir consultar el listado paginado de hoteles activos y el detalle de un hotel con sus habitaciones.

#### 3.2.3 Módulo 3: Gestión de habitaciones (`EP-03`)
- **RF-012:** Permitir al Administrador registrar habitaciones vinculadas a un hotel con código único por hotel, tipo, capacidad, camas, precio y servicios.
- **RF-013:** Permitir al Administrador editar características y tarifas sin alterar reservas históricas.
- **RF-014:** Permitir al Administrador cambiar el estado operativo (`DISPONIBLE`, `MANTENIMIENTO`, `INACTIVA`).
- **RF-015:** Permitir gestionar los tipos de habitación (Estándar, Doble, Suite, Familiar).
- **RF-016:** Permitir consultar habitaciones por hotel (público: solo `DISPONIBLE`; admin: todos los estados).

#### 3.2.4 Módulo 4: Búsqueda y consulta (`EP-04`)
- **RF-017:** Buscar hoteles activos por ciudad o país (coincidencia parcial insensible a mayúsculas).
- **RF-018:** Filtrar habitaciones disponibles por rango de fechas (`fechaEntrada`, `fechaSalida`) excluyendo las ocupadas.
- **RF-019:** Filtrar por precio mínimo/máximo por noche y capacidad mínima de huéspedes.
- **RF-020:** Mostrar disponibilidad en tiempo real, noches calculadas y total estimado para las fechas seleccionadas.
- **RF-037:** Mostrar un **calendario visual de disponibilidad** (próximos 14 días) marcando días disponibles y ocupados por habitación.

#### 3.2.5 Módulo 5: Gestión de reservas (`EP-05`)
- **RF-021:** Permitir al cliente autenticado crear una reserva seleccionando habitación, fechas, huéspedes y observaciones.
- **RF-022:** Validar transaccionalmente que no exista otra reserva activa (`PENDIENTE` o `CONFIRMADA`) superpuesta.
- **RF-023:** Calcular automáticamente en el servidor la cantidad de noches y el precio total.
- **RF-024:** Generar automáticamente un código único de reserva (`RES-YYYYMMDD-XXXX`).
- **RF-025:** Permitir al cliente consultar únicamente su propio historial de reservas con filtro por estado.
- **RF-026:** Permitir al cliente modificar fechas o huéspedes de su reserva mientras esté `PENDIENTE` (≥ 24 h).
- **RF-027:** Permitir al cliente cancelar su reserva (`PENDIENTE` o `CONFIRMADA`) con al menos 24 horas de anticipación.
- **RF-038:** Generar una vista de **comprobante de reserva imprimible** con código único, titular, hotel, habitación, fechas, huéspedes y total (sin QR de validación en el MVP).

#### 3.2.6 Módulo 6: Administración de reservas (`EP-06`)
- **RF-028:** Permitir al Administrador listar todas las reservas y buscar por código único.
- **RF-029:** Permitir al Administrador filtrar reservas por estado, hotel y rango de fechas.
- **RF-030:** Permitir al Administrador confirmar reservas `PENDIENTE` → `CONFIRMADA`.
- **RF-031:** Permitir al Administrador cancelar reservas activas registrando un motivo obligatorio.

#### 3.2.7 Módulo 7: Panel administrativo y reportes (`EP-07`)
- **RF-032:** Mostrar métricas en tiempo real (total reservas, pendientes, confirmadas, canceladas y habitaciones disponibles).
- **RF-033:** Generar reportes de ocupación e ingresos estimados por periodo y hotel.
- **RF-039:** Mostrar en el panel administrativo un **calendario básico de ocupación** (habitaciones vs. próximos 7 días).
- **RF-040:** Mostrar **indicadores estadísticos básicos** por estado, por hotel y porcentaje de ocupación.

#### 3.2.8 Módulo 8: Notificaciones internas (`EP-08`)
- **RF-034:** Registrar notificación interna automática ante creación, confirmación, modificación o cancelación.
- **RF-035:** Permitir al cliente consultar sus notificaciones y marcarlas como leídas.
- **RF-036:** Generar recordatorio interno único para reservas `CONFIRMADA` dentro de las 48 horas previas al check-in.

#### 3.2.9 Requisitos de Versión Futura (Fuera del MVP)
- **RF-FUT-01:** Mapa interactivo de hoteles con marcadores y ficha emergente.
- **RF-FUT-02:** Lista de hoteles favoritos persistida por usuario.
- **RF-FUT-03:** Comparador de hasta 3 hoteles lado a lado.
- **RF-FUT-04:** Código QR de validación firmado para check-in en recepción.
- **RF-FUT-05:** Centro avanzado de alertas operativas configurables para administradores.
- **RF-FUT-06:** Historial detallado de auditoría de acciones administrativas.

---

### 3.3 Requisitos de rendimiento
- **RNF-006:** Búsquedas de hoteles y disponibilidad (≤ 20 registros/página) en **≤ 500 ms** (p95).
- **RNF-007:** Creación o confirmación transaccional de reserva en **≤ 800 ms**.
- **RNF-008:** Paginación obligatoria en colecciones crecientes (defecto `10` o `20`, máximo `100` por página).

---

### 3.4 Restricciones de diseño
- **RNF-013:** Arquitectura monolítica modular por capas (`config`, `controller`, `dto`, `entity`, `repository`, `service`, `security`, `exception`), con ≥ 70 % de cobertura unitaria objetivo en servicios.
- **RNF-014:** Endpoints documentados con **Springdoc OpenAPI** (`/swagger-ui.html`).
- **RNF-016:** Compatibilidad con **Java LTS (17/21)**, Maven y PostgreSQL 15+ mediante variables de entorno.

---

### 3.5 Atributos del sistema de software
- **Seguridad (`RNF-001` a `RNF-005`):** Contraseñas con **BCrypt** (costo ≥ 10), validación **JWT + roles** por endpoint, consultas parametrizadas JPA (0 concatenación SQL), validación `@Valid` (`400 Bad Request`) y protección de datos personales alineada con los principios de la **Ley 1581 de 2012 (Colombia)**.
- **Usabilidad (`RNF-009`, `RNF-010`):** Diseño responsivo (360 px a 1280+ px) y retroalimentación clara de errores, éxitos y estados vacíos.
- **Fiabilidad (`RNF-011`, `RNF-012`):** Transacciones ACID (`@Transactional`) con 0 reservas superpuestas y manejo centralizado de errores (`@RestControllerAdvice`) sin exponer *stack traces*.
- **Compatibilidad, Disponibilidad y Escalabilidad (`RNF-015`, `RNF-017`, `RNF-018`):** Soporte en Chrome, Edge y Firefox; endpoint de salud (< 2 s); diseño stateless mediante JWT.

---

### 3.6 Otros requisitos (Base de datos lógica y reglas de negocio)

#### 3.6.1 Modelo Entidad-Relación PostgreSQL (7 Entidades MVP)

```mermaid
erDiagram
    direction TB

    ROLES ||--o{ USUARIOS : "asigna"
    USUARIOS ||--o{ RESERVAS : "realiza"
    USUARIOS ||--o{ NOTIFICACIONES : "recibe"
    RESERVAS ||--o{ NOTIFICACIONES : "origina"
    HABITACIONES ||--o{ RESERVAS : "se_asocia"
    HOTELES ||--o{ HABITACIONES : "contiene"
    TIPOS_HABITACION ||--o{ HABITACIONES : "clasifica"
```

| Entidad (Tabla) | Descripción y restricciones principales |
| :--- | :--- |
| **`roles`** | Catálogo de roles (`CLIENTE`, `ADMIN`). |
| **`usuarios`** | Cuentas con `email` único, `documento_identidad` único, `password_hash` BCrypt y `activo`. |
| **`hoteles`** | Sedes hoteleras con ubicación, contacto, servicios, `imagen_url` y `activo`. |
| **`tipos_habitacion`** | Catálogo único de categorías (`Estándar`, `Doble`, `Suite`, `Familiar`). |
| **`habitaciones`** | Inventario con UK `(hotel_id, codigo)`, `capacidad_maxima >= 1`, `precio_por_noche > 0` (`numeric(12,2)`) y `estado`. |
| **`reservas`** | Reservas con `codigo_reserva` único, fechas válidas (`fecha_salida > fecha_entrada`), totales y restricción `EXCLUDE USING gist` sobre `daterange(fecha_entrada, fecha_salida, '[)')` donde `estado IN ('PENDIENTE', 'CONFIRMADA')`. |
| **`notificaciones`** | Avisos internos vinculados a `usuario_id` y `reserva_id` con estado `leida`. |

#### 3.6.2 Reglas de negocio (`RN-001` a `RN-018`)
- **RN-001 / RN-002 / RN-003:** Sin solapamiento entre reservas activas (se permite `check-out = check-in`); `fechaSalida > fechaEntrada`; `fechaEntrada >= hoy`.
- **RN-004 / RN-005:** `1 <= numeroHuespedes <= capacidadMaxima`; total calculado en servidor: `cantidadNoches × precioPorNoche`.
- **RN-006 / RN-007:** Solo hoteles activos (`activo = true`) y habitaciones en estado `DISPONIBLE` admiten reservas.
- **RN-008 / RN-009 / RN-010:** Estados controlados (`PENDIENTE`, `CONFIRMADA`, `CANCELADA`, `COMPLETADA`); cancelación por cliente ≥ 24 h; modificación por cliente solo en `PENDIENTE` y ≥ 24 h.
- **RN-011 / RN-012:** Privacidad por titular; motivo obligatorio en cancelación administrativa.
- **RN-013 / RN-014 / RN-015 / RN-016:** Unicidad de código de habitación por hotel, correo único, código único `RES-YYYYMMDD-XXXX` y preservación histórica lógica.
- **RN-017 / RN-018:** Comprobante fiel a los datos persistidos en servidor; cálculo de ocupación sobre habitaciones `DISPONIBLE` y reservas `PENDIENTE`/`CONFIRMADA`.

---

## 4. Apéndices

### Apéndice A: Matriz de permisos por rol (RBAC)

| Módulo / Capacidad | Visitante | Cliente (`CLIENTE`) | Administrador (`ADMIN`) |
| :--- | :---: | :---: | :---: |
| **1. Autenticación y usuarios** | Registro / Login | Perfil propio / Logout | CRUD usuarios, roles y perfil |
| **2. Hoteles** | Consultar activos | Consultar activos | CRUD completo + activar/desactivar |
| **3. Habitaciones y tipos** | Consultar `DISPONIBLE` | Consultar `DISPONIBLE` | CRUD completo + estados operativos |
| **4. Búsqueda y calendario 14 días** | Completo | Completo | Completo |
| **5. Reservas propias y comprobante** | — | Crear, ver propias, modificar (`PENDIENTE`), cancelar (≥ 24 h), comprobante | — |
| **6. Administración de reservas** | — | — | Consultar todas, buscar código, confirmar, cancelar con motivo |
| **7. Panel, ocupación 7 días y reportes** | — | — | Completo |
| **8. Notificaciones internas** | — | Consultar y marcar leídas | Generación automática del sistema |

---

### Apéndice B: Matriz de trazabilidad (Módulo ↔ Épica ↔ HU ↔ RF ↔ Entidad)

| Módulo | Épica | Historias de Usuario (MVP) | Requisitos Funcionales | Entidades MER principales |
| :--- | :--- | :--- | :--- | :--- |
| **1. Autenticación y usuarios** | EP-01 | HU-001 a HU-005 | RF-001 a RF-007 | `usuarios`, `roles` |
| **2. Gestión de hoteles** | EP-02 | HU-006 a HU-008 | RF-008 a RF-011 | `hoteles` |
| **3. Gestión de habitaciones** | EP-03 | HU-009 a HU-012 | RF-012 a RF-016 | `habitaciones`, `tipos_habitacion`, `hoteles` |
| **4. Búsqueda y consulta** | EP-04 | HU-013 a HU-016, HU-029 | RF-017 a RF-020, RF-037 | `hoteles`, `habitaciones`, `reservas` |
| **5. Gestión de reservas** | EP-05 | HU-017 a HU-020, HU-029 | RF-021 a RF-027, RF-038 | `reservas`, `habitaciones`, `usuarios` |
| **6. Administración de reservas** | EP-06 | HU-021 a HU-024 | RF-028 a RF-031 | `reservas`, `usuarios`, `hoteles` |
| **7. Panel administrativo y reportes** | EP-07 | HU-025, HU-026, HU-030 | RF-032, RF-033, RF-039, RF-040 | `reservas`, `habitaciones`, `hoteles` |
| **8. Notificaciones internas** | EP-08 | HU-027, HU-028 | RF-034 a RF-036 | `notificaciones`, `reservas`, `usuarios` |
