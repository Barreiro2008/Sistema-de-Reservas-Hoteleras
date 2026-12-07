# Especificación de Requisitos de Software (SRS) — Sistema de Reservas Hoteleras

| Campo | Detalle |
| :--- | :--- |
| **Proyecto** | Sistema de Reservas Hoteleras (Estadia) |
| **Estándar de referencia** | IEEE 830 / SENA — Análisis y Desarrollo de Software (ADSO) |
| **Aprendiz** | Juan Manuel Barreiro Polo |
| **Repositorio oficial en GitHub** | https://github.com/Barreiro2008/Sistema-de-Reservas-Hoteleras |
| **Stack tecnológico** | Java 21 (LTS), Spring Boot 3.x, PostgreSQL, HTML5/CSS3/JS |
| **Versión** | 1.0 (MVP) |

## Tabla de Contenido del SRS
1. Planteamiento del Problema, Justificación, Objetivos, Alcance (MVP vs. Versión Futura) y Actores
2. Requisitos Funcionales (RF-001 a RF-040 y RF-FUT-01 a RF-FUT-06)
3. Requisitos No Funcionales (RNF-001 a RNF-018)
4. Reglas de Negocio (RN-001 a RN-018)
5. Arquitectura de Software y Contratos API REST (/api/v1)
6. Modelo Entidad-Relación y Diccionario de Datos (PostgreSQL)
7. Diagramas UML (Casos de Uso, Clases, Actividades y Secuencia)
8. Especificación de Interfaces UX/UI y Prototipo Navegable (docs/prototipo/)
9. Atributos de Calidad, Seguridad (Ley 1581 de 2012), Riesgos y Matriz de Trazabilidad (CP-01 a CP-33)

---
# Documento de Requisitos y Diseño (SRS) — Sistema de Reservas Hoteleras

---



---

**Aprendiz:** Juan Manuel Barreiro Polo · **Programa:** SENA ADSO · **Stack:** Java, Spring Boot, PostgreSQL

---



---

---

---

# Planteamiento del Problema

## 1. Descripción de la situación actual

En numerosos establecimientos hoteleros pequeños y medianos, la gestión de habitaciones, disponibilidad y solicitudes de reserva continúa realizándose mediante hojas de cálculo, cuadernos de registro o canales de mensajería instantánea sin centralización. Esta operación fragmentada genera inconsistencias frecuentes entre la disponibilidad real y la información entregada al huésped.

Cuando un cliente solicita una habitación por teléfono o mensajería, el personal debe consultar manualmente qué habitaciones están libres en un rango de fechas, calcular de forma manual el total de noches y la tarifa aplicable, y anotar el compromiso sin validaciones automáticas. Ante cambios de fechas, cancelaciones o picos de demanda, se producen errores humanos que afectan directamente la experiencia del cliente y la rentabilidad del hotel.

## 2. Identificación del problema

La ausencia de una plataforma web centralizada con validación transaccional de disponibilidad provoca cuatro problemas críticos:

1. **Sobreventa (overbooking) y cruce de fechas:** Al no existir una verificación automática de solapamiento de fechas sobre cada habitación, dos clientes pueden recibir confirmación para la misma habitación en fechas traslapadas.
2. **Baja visibilidad de disponibilidad en tiempo real:** Los clientes no pueden consultar de forma autónoma qué hoteles y habitaciones cumplen con sus criterios (ubicación, fechas, capacidad y presupuesto).
3. **Desorden en el seguimiento de estados de reserva:** Sin un ciclo de vida controlado (`PENDIENTE`, `CONFIRMADA`, `CANCELADA`, `COMPLETADA`), resulta difícil distinguir reservas confirmadas de solicitudes pendientes o canceladas.
4. **Carencia de indicadores operativos:** Los administradores carecen de reportes consolidados de ocupación, reservas por periodo y disponibilidad por hotel para tomar decisiones oportunas.

## 3. Formulación del problema

¿Cómo diseñar y desarrollar una plataforma web de reservas hoteleras, segura y mantenible con Java, Spring Boot y PostgreSQL, que centralice la gestión de hoteles, habitaciones y reservas, garantice la integridad de la disponibilidad sin solapamiento de fechas y ofrezca control operativo para administradores y autoservicio para clientes?

---

# Justificación

## 1. Justificación funcional y operativa

Un sistema web centralizado de reservas hoteleras elimina la dependencia de registros manuales y reduce el riesgo de errores en la asignación de habitaciones. Al automatizar el cálculo de noches, el valor total de la estadía y la validación de disponibilidad en tiempo real, el establecimiento optimiza el tiempo de atención y mejora la confianza del cliente desde la búsqueda hasta la confirmación.

Para el equipo administrativo, contar con un panel consolidado por hotel y por periodo permite conocer la ocupación real, aprobar o cancelar solicitudes bajo reglas claras y mantener actualizado el inventario de habitaciones (activas, inactivas o en mantenimiento).

## 2. Justificación técnica

La elección de **Java (LTS)** junto con **Spring Boot** y **PostgreSQL** responde a estándares consolidados en la industria para sistemas transaccionales:

- **Integridad de datos y concurrencia:** PostgreSQL permite modelar restricciones estrictas, transacciones ACID e incluso reglas de exclusión temporal para impedir que una misma habitación sea reservada en fechas superpuestas.
- **Mantenibilidad y escalabilidad ordenada:** Una arquitectura monolítica modular por capas en Spring Boot evita la complejidad innecesaria de microservicios en un equipo pequeño, manteniendo separación clara entre controladores, lógica de negocio y acceso a datos.
- **Seguridad desde el diseño:** Spring Security, junto con el cifrado de contraseñas (BCrypt) y control de acceso basado en roles (`CLIENTE`, `ADMIN`), protege la información personal y restringe operaciones críticas.

## 3. Justificación académica (SENA — ADSO)

Desde el punto de vista formativo, el proyecto integra las competencias clave del programa **Análisis y Desarrollo de Software (ADSO)**: levantamiento de requisitos, modelado UML, diseño de bases de datos relacionales, arquitectura de software, desarrollo backend REST, construcción de interfaces web, pruebas y control de versiones profesional con Git y GitHub.

---

# Objetivos del Proyecto

## 1. Objetivo general

Diseñar y desarrollar un sistema web de reservas hoteleras utilizando Java, Spring Boot y PostgreSQL que permita gestionar hoteles, habitaciones, disponibilidad, clientes y reservas de forma centralizada, segura, intuitiva y mantenible, garantizando la integridad de las reservas y facilitando la supervisión administrativa.

## 2. Objetivos específicos

1. **Analizar y especificar** el problema, los actores, los requisitos funcionales y no funcionales, las reglas de negocio y las historias de usuario del sistema bajo un enfoque Scrum simplificado.
2. **Diseñar una arquitectura** de monolito modular por capas para Spring Boot junto con un modelo entidad-relación normalizado en PostgreSQL que prevenga el solapamiento de fechas en las reservas.
3. **Elaborar los artefactos de diseño** (diagramas UML, decisiones arquitectónicas, especificación de interfaces UX/UI y matriz de trazabilidad) que sirvan de guía directa para la construcción del sistema.
4. **Implementar el backend REST** en Java y Spring Boot con validaciones, manejo centralizado de excepciones, control de acceso basado en roles y documentación OpenAPI.
5. **Desarrollar las interfaces web** integradas con la API REST para cubrir los flujos de consulta, reserva, autogestión de clientes y administración hotelera.
6. **Validar la calidad del MVP** mediante pruebas funcionales, de integración y de seguridad básica, aplicando control de versiones profesional con Git Flow, Issues y Pull Requests en GitHub.

---

# Alcance, Limitaciones y Beneficiarios

## 1. Alcance del MVP (4 semanas)

El sistema cubrirá un Producto Mínimo Viable (MVP) funcional compuesto por ocho módulos integrados:

- **Autenticación y gestión de usuarios:** registro de clientes, inicio/cierre de sesión, consulta y edición de perfil, administración de usuarios y control de acceso por roles (`CLIENTE`, `ADMIN`).
- **Gestión de hoteles:** registro, edición, activación/desactivación, información de contacto, ubicación, descripción, servicios e imágenes por URL.
- **Gestión de habitaciones:** registro, edición, tipos de habitación, capacidad máxima, número de camas, precio por noche, estado operativo y asociación al hotel.
- **Búsqueda y consulta:** búsqueda de hoteles y habitaciones disponibles filtrando por ubicación, fechas (entrada/salida), precio y capacidad.
- **Gestión de reservas (Cliente):** creación de reserva con validación de disponibilidad, cálculo automático de noches y total, generación de código único, historial, modificación y cancelación bajo políticas definidas.
- **Administración de reservas (Admin):** listado global, búsqueda por código, filtrado por estado/hotel/fechas, confirmación y cancelación autorizada.
- **Panel administrativo y reportes:** indicadores de resumen (reservas totales, pendientes, confirmadas, habitaciones disponibles, ocupación) y reportes por periodo y hotel.
- **Notificaciones internas:** registro y visualización en plataforma de confirmaciones, cancelaciones, cambios de estado y recordatorios de reserva.

## 2. Limitaciones y exclusiones explícitas

Para mantener un alcance realista en cuatro semanas académicas, quedan **fuera del MVP**:

- **Pasarelas de pago reales:** no se procesarán cobros con tarjetas ni integraciones bancarias; el precio total se calcula de forma informativa y contable en la reserva.
- **Envío real de correos electrónicos (SMTP) o SMS:** las notificaciones se gestionarán internamente en base de datos y en la interfaz web; el envío externo queda documentado como mejora futura.
- **Recuperación automática de contraseña por correo:** al depender de un servicio SMTP externo, queda planteada como evolución posterior (o restablecimiento administrativo).
- **Arquitectura de microservicios e inteligencia artificial:** se descartan por complejidad innecesaria frente a un monolito modular mantenible.

## 3. Beneficiarios

- **Clientes / Huéspedes:** obtienen transparencia en tarifas, consulta autónoma de disponibilidad en tiempo real y seguimiento claro de sus reservas.
- **Administradores hoteleros:** reducen errores de sobreventa, centralizan su inventario y disponen de métricas de ocupación para la toma de decisiones.
- **Equipo de desarrollo / Aprendiz SENA:** consolida una base arquitectónica y documental sólida, explicable y lista para sustentación.

## 4. Clasificación de funcionalidades complementarias: MVP vs. Versión Futura

| Funcionalidad propuesta | Clasificación | Justificación |
| :--- | :--- | :--- |
| **Calendario de disponibilidad** | **MVP** | Apoya directamente `RF-018`/`RF-020` y reduce errores de selección de fechas reutilizando la tabla `reservas`. |
| **Comprobante de reserva (sin QR de validación)** | **MVP** | Complementa `RF-024` mostrando código único, hotel, habitación, fechas, huéspedes y total calculado, sin requerir nuevas tablas. |
| **Calendario de ocupación administrativo (básico)** | **MVP** | Refuerza `RF-032` (control de ocupación en 7 días) con consultas directas sobre `habitaciones` y `reservas`. |
| **Indicadores estadísticos (básicos)** | **MVP** | Cubiertos por `RF-032`/`RF-033` (conteo por estado, reservas por hotel y porcentaje de ocupación). |
| **Mapa interactivo (Leaflet/OpenStreetMap)** | **Versión futura** | Aporta valor visual pero no es indispensable para reservar; requiere latitud/longitud en `hoteles` y dependencia externa de mapas. |
| **Lista de favoritos** | **Versión futura** | No bloquea el flujo principal de reserva; en backend exigiría una nueva tabla `favoritos` y endpoints propios. |
| **Comparador de hoteles** | **Versión futura** | Mejora de exploración no crítica para un MVP de 4 semanas. |
| **QR de validación en comprobante** | **Versión futura** | La validación real por QR en recepción requiere endpoints de verificación y controles de seguridad adicionales. |
| **Centro avanzado de alertas/notificaciones admin** | **Versión futura** | El MVP cubre reservas pendientes y notificaciones internas al cliente (`EP-08`); un centro avanzado queda para evolución posterior. |
| **Historial detallado de auditoría** | **Versión futura** | Exigiría una tabla `auditoria_acciones` e interceptores transversales en todos los servicios administrativos. |

---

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

---

# Requisitos Funcionales (RF)

Este documento especifica los **36 requisitos funcionales** del Sistema de Reservas Hoteleras, distribuidos entre los ocho módulos del MVP. Cada requisito incluye su identificador, nombre, descripción verificable, actor principal, prioridad MoSCoW, historia de usuario asociada y criterio de verificación.

| ID | Nombre | Descripción | Actor | Prioridad | HU Relacionada | Criterio de verificación |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **RF-001** | Registro de cliente | El sistema debe permitir que un visitante se registre como cliente ingresando nombre completo, correo electrónico único, teléfono, documento de identidad y contraseña. | Visitante | Must | HU-001 | Al enviar datos válidos, se crea el usuario con rol `CLIENTE` y contraseña cifrada; si el correo ya existe, retorna error `409 Conflict`. |
| **RF-002** | Inicio de sesión | El sistema debe autenticar al usuario mediante correo electrónico y contraseña, devolviendo un token de acceso válido (JWT). | Visitante / Cliente / Admin | Must | HU-002 | Con credenciales válidas retorna `200 OK` y token con rol; con credenciales inválidas retorna `401 Unauthorized`. |
| **RF-003** | Cierre de sesión | El sistema debe permitir al usuario cerrar su sesión invalidando o descartando el token activo en el cliente (y en lista de revocación si aplica). | Cliente / Admin | Must | HU-003 | Tras cerrar sesión, las peticiones posteriores a endpoints protegidos sin nuevo login son rechazadas. |
| **RF-004** | Consulta de perfil personal | El sistema debe permitir al usuario autenticado consultar sus datos personales (nombre, correo, teléfono, documento y rol). | Cliente / Admin | Should | HU-004 | Una petición autenticada retorna únicamente los datos del usuario dueño del token sin exponer el hash de contraseña. |
| **RF-005** | Edición de perfil personal | El sistema debe permitir al usuario autenticado actualizar su nombre, teléfono y contraseña (validando la contraseña actual). | Cliente / Admin | Should | HU-004 | Al enviar datos válidos, los campos se actualizan en PostgreSQL y la respuesta refleja los cambios. |
| **RF-006** | Administración de usuarios y roles | El sistema debe permitir al administrador listar usuarios, consultar su detalle, activar/desactivar cuentas y asignar roles (`CLIENTE`, `ADMIN`). | Administrador | Must | HU-005 | Solo un usuario con rol `ADMIN` puede cambiar el estado o rol de otro usuario; un `CLIENTE` recibe `403 Forbidden`. |
| **RF-007** | Control de acceso por rol | El sistema debe restringir cada endpoint según el rol del usuario autenticado (`CLIENTE` o `ADMIN`) y la propiedad del recurso. | Sistema | Must | HU-002, HU-005 | Intentar acceder a rutas `/api/v1/admin/**` con rol `CLIENTE` retorna `403 Forbidden`. |
| **RF-008** | Registro de hotel | El sistema debe permitir al administrador registrar un hotel con nombre, descripción, dirección, ciudad, país, teléfono, correo, URL de imagen y servicios. | Administrador | Must | HU-006 | Al enviar datos válidos, el hotel se guarda activo por defecto y retorna `201 Created` con su ID. |
| **RF-009** | Edición de hotel | El sistema debe permitir al administrador modificar la información, servicios, contacto e imágenes de un hotel existente. | Administrador | Must | HU-007 | Los cambios persisten en base de datos y se reflejan inmediatamente en el catálogo público. |
| **RF-010** | Activación y desactivación de hotel | El sistema debe permitir al administrador activar o desactivar un hotel sin eliminar su historial. | Administrador | Must | HU-007 | Un hotel desactivado deja de recibir nuevas reservas y no aparece en búsquedas públicas de clientes. |
| **RF-011** | Consulta de hoteles | El sistema debe permitir consultar la lista de hoteles activos y el detalle completo de un hotel específico junto con sus habitaciones asociadas. | Visitante / Cliente / Admin | Must | HU-008, HU-012 | El endpoint público devuelve hoteles activos paginados; el detalle incluye descripción, servicios y habitaciones. |
| **RF-012** | Registro de habitación | El sistema debe permitir al administrador registrar una habitación asociada a un hotel, indicando número/código, tipo de habitación, capacidad máxima, número de camas, precio por noche, descripción y servicios. | Administrador | Must | HU-009 | La habitación queda vinculada al hotel; el código de habitación no puede duplicarse dentro del mismo hotel. |
| **RF-013** | Edición de habitación | El sistema debe permitir al administrador actualizar precio por noche, capacidad, camas, descripción, servicios y tipo de una habitación. | Administrador | Must | HU-010 | Los cambios se guardan sin alterar el precio histórico de reservas ya confirmadas. |
| **RF-014** | Gestión de estado operativo de habitación | El sistema debe permitir al administrador cambiar el estado de una habitación (`DISPONIBLE`, `MANTENIMIENTO`, `INACTIVA`). | Administrador | Must | HU-010 | Una habitación en `MANTENIMIENTO` o `INACTIVA` no puede ser seleccionada para nuevas reservas. |
| **RF-015** | Gestión de tipos de habitación | El sistema debe permitir al administrador consultar y gestionar los tipos de habitación (ej. Estándar, Doble, Suite) con su descripción base. | Administrador | Should | HU-011 | Al registrar o filtrar habitaciones se utilizan los tipos registrados en el catálogo. |
| **RF-016** | Consulta de habitaciones por hotel | El sistema debe permitir consultar las habitaciones asociadas a un hotel, mostrando características, precio, capacidad y estado. | Visitante / Cliente / Admin | Must | HU-012 | Para visitantes/clientes solo se muestran habitaciones activas/disponibles; el administrador ve todos los estados. |
| **RF-017** | Búsqueda de hoteles por ubicación | El sistema debe permitir buscar hoteles filtrando por ciudad o país (búsqueda insensible a mayúsculas y coincidencia parcial). | Visitante / Cliente | Must | HU-013 | Al ingresar una ciudad, solo se listan hoteles activos cuya ubicación coincida con el criterio. |
| **RF-018** | Filtrado por fechas de disponibilidad | El sistema debe permitir buscar habitaciones disponibles en un rango de fechas (`fechaEntrada` y `fechaSalida`), excluyendo las ocupadas en ese intervalo. | Visitante / Cliente | Must | HU-014 | Si una habitación tiene una reserva `PENDIENTE` o `CONFIRMADA` superpuesta con el rango buscado, no se muestra como disponible. |
| **RF-019** | Filtrado por precio y capacidad | El sistema debe permitir filtrar habitaciones y hoteles por rango de precio por noche (mínimo/máximo) y capacidad mínima de huéspedes. | Visitante / Cliente | Must | HU-015 | Todos los resultados devueltos cumplen simultáneamente el límite de precio y la capacidad solicitada. |
| **RF-020** | Visualización de detalle de disponibilidad | El sistema debe mostrar al usuario si una habitación está disponible para las fechas seleccionadas junto con el desglose de noches y tarifa estimada. | Visitante / Cliente | Should | HU-014, HU-016 | Al seleccionar fechas válidas en el detalle, se muestran noches calculadas y disponibilidad confirmada en tiempo real. |
| **RF-021** | Creación de reserva | El sistema debe permitir a un cliente autenticado crear una reserva seleccionando habitación, fecha de entrada, fecha de salida, número de huéspedes y observaciones opcionales. | Cliente | Must | HU-017 | Si el hotel y habitación están activos, la capacidad alcanza y no hay solapamiento, se crea la reserva en estado `PENDIENTE` con código único. |
| **RF-022** | Validación de disponibilidad en creación | El sistema debe verificar transaccionalmente al crear una reserva que no exista otra reserva activa (`PENDIENTE` o `CONFIRMADA`) para esa habitación en fechas superpuestas. | Sistema | Must | HU-017 | Dos peticiones concurrentes para la misma habitación y fechas traslapadas no pueden crear dos reservas activas; la segunda recibe `409 Conflict`. |
| **RF-023** | Cálculo automático de noches y precio total | El sistema debe calcular automáticamente la cantidad de noches (`fechaSalida - fechaEntrada`) y el precio total (`noches × precioPorNoche`) en el servidor. | Sistema | Must | HU-017 | El cliente no puede manipular el total enviado; el servidor calcula y persiste el valor exacto. |
| **RF-024** | Generación de código único de reserva | El sistema debe generar automáticamente un código alfanumérico único (ej. `RES-YYYYMMDD-XXXX`) al crear cada reserva. | Sistema | Must | HU-017 | Cada reserva registrada posee un código único irrepetible indexado para búsqueda rápida. |
| **RF-025** | Consulta de historial de reservas del cliente | El sistema debe permitir al cliente consultar únicamente sus propias reservas, ordenadas por fecha de creación, con opción de filtrar por estado. | Cliente | Must | HU-018 | Un cliente nunca puede ver reservas pertenecientes a otro cliente. |
| **RF-026** | Modificación de reserva por cliente | El sistema debe permitir al cliente modificar fechas o número de huéspedes de su propia reserva mientras esté en estado `PENDIENTE` y respetando la antelación mínima. | Cliente | Should | HU-019 | Al modificar fechas, se revalida disponibilidad y se recalcula el precio total; si ya está `CANCELADA` o `COMPLETADA`, se rechaza. |
| **RF-027** | Cancelación de reserva por cliente | El sistema debe permitir al cliente cancelar su propia reserva en estado `PENDIENTE` o `CONFIRMADA` cumpliendo la política de antelación mínima (24 horas antes del check-in). | Cliente | Must | HU-020 | La reserva pasa a estado `CANCELADA`, registra fecha/motivo de cancelación y libera las fechas para otros huéspedes. |
| **RF-028** | Consulta global y búsqueda de reservas | El sistema debe permitir al administrador listar todas las reservas del sistema y buscar por código de reserva. | Administrador | Must | HU-021 | Al buscar por un código existente, retorna el detalle completo de la reserva, habitación, hotel y datos del cliente. |
| **RF-029** | Filtrado administrativo de reservas | El sistema debe permitir al administrador filtrar reservas por estado, por hotel y por rango de fechas. | Administrador | Must | HU-022 | La combinación de filtros devuelve únicamente las reservas coincidentes de forma paginada. |
| **RF-030** | Confirmación de reserva por administrador | El sistema debe permitir al administrador confirmar una reserva en estado `PENDIENTE`, cambiando su estado a `CONFIRMADA`. | Administrador | Must | HU-023 | Solo reservas `PENDIENTE` pueden pasar a `CONFIRMADA`; se registra notificación interna al cliente. |
| **RF-031** | Cancelación autorizada por administrador | El sistema debe permitir al administrador cancelar cualquier reserva activa (`PENDIENTE` o `CONFIRMADA`) registrando un motivo obligatorio. | Administrador | Must | HU-024 | La reserva cambia a `CANCELADA`, guarda el motivo administrativo y libera la habitación. |
| **RF-032** | Panel de resumen operativo | El sistema debe mostrar al administrador un tablero con métricas en tiempo real: total de reservas, reservas pendientes, confirmadas, canceladas y habitaciones disponibles. | Administrador | Must | HU-025 | Los contadores del panel coinciden exactamente con los registros vigentes en PostgreSQL. |
| **RF-033** | Reportes de ocupación por periodo y hotel | El sistema debe generar reportes de ocupación y resumen de ingresos estimados filtrados por rango de fechas y por hotel. | Administrador | Should | HU-026 | Al seleccionar un rango de fechas y opcionalmente un hotel, muestra porcentaje de ocupación, noches reservadas y total estimado. |
| **RF-034** | Registro automático de notificaciones internas | El sistema debe generar una notificación interna para el cliente cuando su reserva sea creada, confirmada, modificada o cancelada. | Sistema | Must | HU-027 | Cada cambio de estado en una reserva crea un registro en la tabla de notificaciones asociado al cliente. |
| **RF-035** | Consulta y lectura de notificaciones | El sistema debe permitir al cliente consultar sus notificaciones internas y marcarlas como leídas. | Cliente | Should | HU-027 | El cliente visualiza sus notificaciones ordenadas de la más reciente a la más antigua y puede marcarlas como leídas. |
| **RF-036** | Generación de recordatorios internos de reserva | El sistema debe identificar y mostrar recordatorios internos para reservas `CONFIRMADA` cuya fecha de entrada sea próxima (ej. dentro de las próximas 48 horas). | Sistema / Cliente | Could | HU-028 | Al consultar sus reservas o notificaciones dentro de las 48 h previas al check-in, se visualiza el recordatorio correspondiente. |
| **RF-037** | Calendario visual de disponibilidad | El sistema debe mostrar visualmente los días disponibles y ocupados de una habitación en un horizonte próximo (ej. 14 días) según sus reservas activas. | Visitante / Cliente | Must | HU-029 | Los días cubiertos por reservas `PENDIENTE` o `CONFIRMADA` aparecen marcados como ocupados. |
| **RF-038** | Comprobante de reserva imprimible | El sistema debe generar una vista de comprobante con código único, titular, hotel, habitación, fechas, huéspedes, total y opción de impresión (sin QR de validación real en el MVP). | Cliente | Must | HU-029 | Al confirmar una reserva o consultarla en "Mis reservas", el usuario visualiza e imprime su comprobante completo. |
| **RF-039** | Calendario básico de ocupación administrativa | El sistema debe mostrar en el panel administrativo una matriz de habitaciones vs. los próximos 7 días indicando disponibilidad u ocupación. | Administrador | Should | HU-030 | Las celdas reflejan en tiempo real las reservas `PENDIENTE`/`CONFIRMADA` y estados `MANTENIMIENTO`/`INACTIVA`. |
| **RF-040** | Indicadores estadísticos básicos | El sistema debe mostrar en el panel administrativo la distribución de reservas por estado, por hotel y el porcentaje de ocupación del periodo próximo. | Administrador | Should | HU-030 | Los indicadores y porcentajes coinciden con los registros vigentes de reservas y habitaciones activas. |

## Requisitos de Versión Futura (Fuera del MVP)

| ID | Nombre | Descripción resumida | Versión objetivo |
| :--- | :--- | :--- | :--- |
| **RF-FUT-01** | Mapa interactivo de hoteles | Ubicación geográfica de hoteles en mapa con marcadores y ficha emergente. | Versión 2.0 |
| **RF-FUT-02** | Lista de favoritos | Guardar y administrar hoteles favoritos persistidos por usuario en base de datos. | Versión 2.0 |
| **RF-FUT-03** | Comparador de hoteles | Comparación lado a lado de hasta 3 hoteles por precio, servicios y calificación. | Versión 2.0 |
| **RF-FUT-04** | Código QR de validación | Emisión y verificación de código QR firmado para check-in en recepción. | Versión 2.0 |
| **RF-FUT-05** | Centro avanzado de alertas admin | Bandeja en tiempo real de alertas operativas configurables para administradores. | Versión 2.0 |
| **RF-FUT-06** | Auditoría detallada de acciones | Registro histórico inmutable de toda acción administrativa con actor, fecha y detalle. | Versión 2.0 |

---

# Requisitos No Funcionales (RNF)

Este documento define **18 requisitos no funcionales** medibles y verificables, organizados por los atributos de calidad del sistema.

| ID | Atributo | Nombre | Descripción y criterio medible |
| :--- | :--- | :--- | :--- |
| **RNF-001** | Seguridad | Cifrado de contraseñas | Todas las contraseñas de usuario deben almacenarse utilizando el algoritmo **BCrypt** con factor de costo mínimo `10`. Nunca se almacenarán ni expondrán en texto plano en logs o respuestas JSON. |
| **RNF-002** | Seguridad | Autenticación y control de acceso | Todos los endpoints privados deben validar el token JWT y verificar el rol (`CLIENTE` o `ADMIN`) antes de ejecutar lógica de negocio, rechazando accesos no autorizados con `401` o `403`. |
| **RNF-003** | Seguridad | Prevención de inyección SQL | El 100 % de las consultas a PostgreSQL deben realizarse mediante Spring Data JPA / consultas parametrizadas, prohibiendo la concatenación directa de cadenas SQL con entradas de usuario. |
| **RNF-004** | Seguridad | Validación estricta de entradas | Todas las peticiones `POST` y `PUT`/`PATCH` deben validar tipos, formatos, longitudes y rangos mediante **Bean Validation** (`@Valid`), devolviendo errores estructurados `400 Bad Request`. |
| **RNF-005** | Seguridad | Protección de datos personales | Conforme a la **Ley 1581 de 2012 (Colombia)**, los datos personales de clientes (documento, teléfono, correo) solo serán accesibles para el titular y administradores autorizados, sin exposición en endpoints públicos. |
| **RNF-006** | Rendimiento | Tiempo de respuesta de búsquedas | Las consultas de búsqueda de hoteles y disponibilidad de habitaciones (con paginación de hasta 20 registros) deben responder en **≤ 500 ms** en el percentil 95 bajo carga académica normal (hasta 50 usuarios concurrentes). |
| **RNF-007** | Rendimiento | Tiempo de respuesta de reservas | La operación transaccional de creación o confirmación de reserva debe completarse en **≤ 800 ms** incluyendo la validación de solapamiento en PostgreSQL. |
| **RNF-008** | Rendimiento | Paginación obligatoria en listados | Todo endpoint que retorne colecciones potencialmente crecientes (hoteles, habitaciones, reservas, usuarios) debe implementar paginación con tamaño por defecto de `10` o `20` y máximo `100` registros por página. |
| **RNF-009** | Usabilidad | Diseño responsivo | La interfaz web debe adaptarse correctamente a resoluciones de escritorio (≥ 1280 px), tablet (768 px) y móvil (≥ 360 px) sin desbordamiento horizontal ni pérdida de funcionalidad. |
| **RNF-010** | Usabilidad | Retroalimentación clara al usuario | Toda acción de formulario debe mostrar mensajes claros en español ante validaciones fallidas (indicando el campo exacto) o confirmaciones exitosas, con estados vacíos informativos cuando no existan datos. |
| **RNF-011** | Fiabilidad | Integridad transaccional y concurrencia | Las operaciones críticas de reserva deben ejecutarse bajo transacciones ACID (`@Transactional`) y restricciones de PostgreSQL para garantizar **0 reservas confirmadas superpuestas** incluso ante peticiones simultáneas. |
| **RNF-012** | Fiabilidad | Manejo centralizado de excepciones | El backend debe contar con un `@RestControllerAdvice` que capture excepciones de negocio, validación y seguridad, respondiendo con un formato JSON estándar (`timestamp`, `status`, `error`, `message`, `path`) sin exponer trazas internas (`stack trace`). |
| **RNF-013** | Mantenibilidad | Arquitectura modular y estándares | El código backend debe organizarse en capas limpias (controller, service, repository, entity, dto, exception, security, config), con clases y métodos de responsabilidad única y cobertura de pruebas unitarias de al menos **70 %** en la capa de servicios. |
| **RNF-014** | Mantenibilidad | Documentación automática de API | Todos los endpoints REST deben estar documentados con **Springdoc OpenAPI (Swagger UI)** accesible en entorno de desarrollo (`/swagger-ui.html`) con descripción de parámetros, códigos de respuesta y esquemas DTO. |
| **RNF-015** | Compatibilidad | Compatibilidad con navegadores modernos | La aplicación web debe funcionar correctamente en las versiones estables actuales de Google Chrome, Microsoft Edge y Mozilla Firefox. |
| **RNF-016** | Compatibilidad | Portabilidad de entorno | El proyecto backend debe compilar y ejecutarse con **Java LTS (17 o 21)**, Maven y PostgreSQL 15+ en sistemas Windows y Linux mediante configuración externalizada por variables de entorno. |
| **RNF-017** | Disponibilidad | Tolerancia a reinicios y salud del servicio | El backend debe exponer un endpoint de estado (`/actuator/health` o `/api/v1/health`) que permita verificar en menos de 2 segundos si la aplicación y la conexión a PostgreSQL están operativas. |
| **RNF-018** | Escalabilidad | Diseño stateless y preparado para crecimiento | Al mantener autenticación stateless (JWT) y lógica desacoplada de estado en memoria del servidor, la API debe permitir escalar horizontalmente o migrar módulos futuros sin reescribir la base de datos. |

---

# Reglas de Negocio (RN)

Este documento establece las **16 reglas de negocio** que gobiernan el comportamiento del Sistema de Reservas Hoteleras y su propósito dentro del dominio.

| ID | Nombre | Regla | Propósito |
| :--- | :--- | :--- | :--- |
| **RN-001** | Prevención de solapamiento de fechas | Una habitación no puede tener dos reservas activas (`PENDIENTE` o `CONFIRMADA`) cuyas fechas se superpongan (`entradaA < salidaB` y `salidaA > entradaB`). Se permite que una reserva entre el mismo día en que otra finaliza (check-out = check-in). | Evitar la sobreventa (overbooking) y garantizar la disponibilidad real de cada habitación. |
| **RN-002** | Coherencia de fechas de estadía | La fecha de salida (`fechaSalida`) debe ser estrictamente posterior a la fecha de entrada (`fechaEntrada`), garantizando al menos 1 noche de estadía. | Asegurar cálculos válidos de noches y evitar reservas con duración cero o negativa. |
| **RN-003** | No retroactividad de reservas | La fecha de entrada de una nueva reserva debe ser igual o posterior a la fecha actual del sistema. | Impedir el registro de reservas en fechas pasadas que distorsionen la disponibilidad e indicadores. |
| **RN-004** | Límite de capacidad de huéspedes | El número de huéspedes indicado en una reserva debe ser mayor o igual a 1 y no puede superar la capacidad máxima configurada de la habitación. | Garantizar el cumplimiento de las condiciones físicas y de seguridad de cada habitación. |
| **RN-005** | Cálculo oficial del precio total | El precio total de la reserva debe calcularse en el servidor multiplicando la cantidad de noches por el precio por noche vigente de la habitación al momento de reservar. | Evitar manipulación de precios desde el cliente y conservar trazabilidad financiera ante futuros cambios de tarifa. |
| **RN-006** | Restricción por hotel activo | Solo pueden consultarse públicamente y recibir nuevas reservas los hoteles cuyo estado sea activo (`activo = true`). | Permitir que un hotel fuera de operación o en cierre temporal no reciba solicitudes nuevas sin perder su historial. |
| **RN-007** | Restricción por habitación disponible | No se pueden crear reservas sobre habitaciones cuyo estado operativo sea `INACTIVA` o `MANTENIMIENTO`. | Asegurar que únicamente habitaciones habilitadas puedan ser reservadas por los clientes. |
| **RN-008** | Ciclo de vida controlado de reservas | Toda reserva debe seguir transiciones válidas de estado: nace en `PENDIENTE`; puede pasar a `CONFIRMADA` o `CANCELADA`; una reserva `CONFIRMADA` puede pasar a `COMPLETADA` o `CANCELADA`; los estados `CANCELADA` y `COMPLETADA` son terminales. | Mantener orden operativo y evitar cambios inconsistentes (ej. reactivar una reserva cancelada). |
| **RN-009** | Política de cancelación del cliente | Un cliente solo puede cancelar sus reservas en estado `PENDIENTE` o `CONFIRMADA` si faltan al menos **24 horas** para la fecha de entrada; dentro de las últimas 24 horas solo un administrador puede autorizar la cancelación. | Proteger al hotel frente a cancelaciones de último minuto sin control operativo. |
| **RN-010** | Política de modificación por cliente | Un cliente únicamente puede modificar fechas o huéspedes de una reserva mientras se encuentre en estado `PENDIENTE` y con al menos **24 horas** de anticipación a la fecha de entrada. | Evitar alteraciones directas sobre reservas ya confirmadas sin revisión administrativa. |
| **RN-011** | Aislamiento de privacidad del cliente | Los clientes solo pueden consultar, modificar o cancelar sus propias reservas y ver sus propias notificaciones. | Proteger la privacidad de los huéspedes y cumplir con el principio de menor privilegio. |
| **RN-012** | Motivo obligatorio en cancelación administrativa | Cuando un administrador cancela una reserva (`PENDIENTE` o `CONFIRMADA`), debe registrar obligatoriamente un motivo de cancelación. | Garantizar transparencia hacia el cliente y trazabilidad para auditoría interna. |
| **RN-013** | Unicidad de código de habitación por hotel | Dentro de un mismo hotel no pueden existir dos habitaciones con el mismo número o código identificador. | Evitar ambigüedades al asignar o administrar habitaciones dentro de una sede hotelera. |
| **RN-014** | Unicidad de correo electrónico de usuario | Cada cuenta de usuario debe estar asociada a un correo electrónico único en todo el sistema. | Garantizar una identificación inequívoca en el inicio de sesión y notificaciones. |
| **RN-015** | Generación de código único de reserva | Cada reserva creada recibe un código único legible (formato `RES-YYYYMMDD-XXXX`) que no puede modificarse ni reutilizarse. | Facilitar la búsqueda y atención rápida tanto al huésped como al administrador. |
| **RN-016** | Preservación histórica de registros | Los hoteles, habitaciones y reservas con historial no se eliminan físicamente de la base de datos; se gestionan mediante desactivación lógica o estados terminales. | Conservar la integridad referencial, la auditoría y la exactitud de los reportes históricos. |
| **RN-017** | Integridad del comprobante de reserva | El comprobante generado debe reflejar exactamente los datos persistidos de la reserva (código único, fechas, huéspedes, noches y precio total calculado en servidor), sin edición manual por el usuario. | Asegurar fidelidad documental entre la reserva registrada y el comprobante mostrado o impreso. |
| **RN-018** | Cálculo base de ocupación operativa | El porcentaje y calendario de ocupación se calculan únicamente sobre habitaciones en estado `DISPONIBLE` frente a reservas en estado `PENDIENTE` o `CONFIRMADA`. | Evitar distorsionar la ocupación real contando habitaciones inactivas o reservas canceladas. |

---

# Arquitectura de Software

## 1. Estilo arquitectónico seleccionado

Se selecciona un **Monolito Modular Organizado por Capas**, aplicando principios de separación de responsabilidades inspirados en Clean Architecture donde aportan valor real (independencia entre contratos REST/DTOs y entidades de persistencia, lógica de negocio encapsulada en servicios).

### Justificación
- **Adecuado al equipo y plazo (4 semanas):** Un solo desplegable en Spring Boot evita la sobrecarga operativa de microservicios (orquestación, latencia de red, transacciones distribuidas, múltiples repositorios).
- **Claridad académica (ADSO):** Cada capa tiene un propósito concreto y fácil de explicar durante una sustentación.
- **Integridad transaccional simple:** Todas las validaciones de reserva (disponibilidad, cálculo de noches, generación de código y notificación interna) ocurren en una única transacción `@Transactional` sobre PostgreSQL.

## 2. Capas y responsabilidades

| Capa | Paquete | Responsabilidad |
| :--- | :--- | :--- |
| **Presentación / API** | `controller` | Exponer endpoints REST (`/api/v1/...`), recibir peticiones HTTP, disparar validación (`@Valid`), delegar al servicio y retornar `ResponseEntity` con códigos HTTP estándar. |
| **Contratos** | `dto` | Definir objetos de entrada (`Request`) y salida (`Response`) desacoplados de las entidades JPA, protegiendo datos sensibles (ej. `passwordHash`). |
| **Mapeo** | `mapper` | Convertir de forma limpia y explícita entre entidades JPA y DTOs. |
| **Negocio** | `service` | Implementar reglas de negocio (`RN-001` a `RN-016`), cálculos, transiciones de estado y transacciones `@Transactional`. |
| **Persistencia** | `repository` | Interfaces Spring Data JPA para consultas parametrizadas, paginación (`Pageable`) y consultas de disponibilidad. |
| **Dominio / Modelo** | `entity` | Entidades JPA mapeadas a las tablas de PostgreSQL con restricciones e índices coherentes. |
| **Seguridad** | `security` | Configuración de Spring Security, filtro de validación JWT, `UserDetailsService` y control de acceso por rol (`CLIENTE`, `ADMIN`). |
| **Manejo de errores** | `exception` | Excepciones de dominio personalizadas (`ResourceNotFoundException`, `BusinessConflictException`) y `@RestControllerAdvice` centralizado. |
| **Configuración** | `config` | Configuración de CORS, OpenAPI/Swagger, `PasswordEncoder` (BCrypt) y auditoría. |

## 3. Organización de paquetes propuesta

```text
com.hotel.reservas
├── config/          # SecurityConfig, OpenApiConfig, CorsConfig
├── controller/      # AuthController, HotelController, HabitacionController, ReservaController, AdminController, NotificacionController
├── dto/
│   ├── request/     # LoginRequest, RegistroRequest, CrearReservaRequest, ...
│   └── response/    # AuthResponse, HotelResponse, ReservaResponse, ErrorResponse, ...
├── entity/          # Usuario, Rol, Hotel, TipoHabitacion, Habitacion, Reserva, Notificacion
├── exception/       # GlobalExceptionHandler, BusinessConflictException, ResourceNotFoundException
├── mapper/          # HotelMapper, HabitacionMapper, ReservaMapper, UsuarioMapper
├── repository/      # UsuarioRepository, HotelRepository, HabitacionRepository, ReservaRepository, ...
├── security/        # JwtService, JwtAuthenticationFilter, CustomUserDetailsService
└── service/         # AuthService, HotelService, HabitacionService, ReservaService, ReporteService, NotificacionService
```

## 4. Flujo de una petición HTTP (Cliente → Base de datos → Respuesta)

1. El **cliente web** envía una petición HTTP (ej. `POST /api/v1/reservas`) con cabecera `Authorization: Bearer <token>`.
2. El **Filtro de Seguridad (`JwtAuthenticationFilter`)** intercepta la petición, valida la firma y expiración del JWT, carga el usuario y su rol en el `SecurityContext`.
3. El **Controlador (`ReservaController`)** recibe el `CrearReservaRequest`, ejecuta Bean Validation (`@Valid`). Si hay errores de formato, responde `400 Bad Request` vía `GlobalExceptionHandler`.
4. El **Servicio (`ReservaService`)** inicia una transacción `@Transactional`, valida reglas de negocio (`RN-001` a `RN-007`), calcula noches y total, genera el código único y guarda la reserva y la notificación interna mediante los repositorios.
5. El **Repositorio (`ReservaRepository`)** ejecuta las consultas parametrizadas en **PostgreSQL** mediante Hibernate/JPA.
6. El **Mapper** transforma la entidad guardada en `ReservaResponse` y el controlador devuelve `201 Created` con el JSON resultante.

## 5. Evaluación y justificación tecnológica

| Tecnología | Propósito en el proyecto | Justificación |
| :--- | :--- | :--- |
| **Java 17 o 21 (LTS)** | Lenguaje principal del backend | Estabilidad a largo plazo, tipado fuerte, amplio soporte en Spring Boot 3.x. |
| **Spring Boot 3.x** | Framework de aplicación | Acelera configuración, inyección de dependencias, servidor embebido y pruebas. |
| **Spring Web** | Capa REST MVC | Estándar maduro para controladores REST, serialización JSON y códigos HTTP. |
| **Spring Data JPA + Hibernate** | Persistencia ORM | Reduce código repetitivo CRUD, soporta paginación y previene SQL injection con consultas parametrizadas. |
| **Spring Security** | Autenticación y autorización | Protección declarativa por roles (`@PreAuthorize` / `SecurityFilterChain`) y BCrypt integrado. |
| **PostgreSQL** | Base de datos relacional | Motor robusto ACID con tipos exactos (`numeric`, `date`, `timestamptz`) y soporte avanzado para evitar solapamiento de rangos. |
| **Bean Validation** | Validación de DTOs | Reglas declarativas (`@NotBlank`, `@Email`, `@FutureOrPresent`, `@Min`) antes de llegar al servicio. |
| **Springdoc OpenAPI** | Documentación de endpoints | Genera Swagger UI automáticamente a partir del código real sin desfase documental. |
| **Maven** | Gestión de dependencias y build | Estándar estable en Java para compilar, empaquetar y ejecutar pruebas. |
| **JUnit 5 + Mockito** | Pruebas unitarias y de servicios | Permite probar reglas de negocio y casos borde de reservas de forma aislada y rápida. |

## 6. Principios de diseño aplicados

- **SOLID & Alta cohesión / Bajo acoplamiento:** cada servicio atiende un agregado claro (`HotelService`, `ReservaService`) comunicándose por interfaces.
- **DRY & KISS:** validaciones y manejo de errores centralizados en `GlobalExceptionHandler` y `Bean Validation`, sin sobreingeniería.
- **Seguridad desde el diseño:** DTOs separados para nunca filtrar `passwordHash`, contraseñas cifradas con BCrypt y rutas protegidas por defecto.

## 7. Impacto de las funcionalidades diferenciales del MVP en la arquitectura

Las cuatro funcionalidades incorporadas al MVP (**calendario de disponibilidad**, **comprobante imprimible**, **calendario básico de ocupación** e **indicadores estadísticos básicos**) **no modifican el estilo arquitectónico ni introducen nuevas capas o dependencias externas**:
- El calendario de disponibilidad y el calendario de ocupación consultan directamente los rangos de fechas en `ReservaRepository`.
- El comprobante imprimible reutiliza el contrato `ReservaResponse` devuelto por `ReservaController`.
- Los indicadores básicos reutilizan `ReporteService` y `AdminController`.
- Las funcionalidades clasificadas como **Versión futura** (mapa con coordenadas, favoritos, comparador, QR de validación, alertas avanzadas y auditoría detallada) quedan fuera del alcance actual para mantener el principio KISS y la viabilidad en 4 semanas.

---

# Mapa Preliminar de Contratos API REST (`/api/v1`)

Este documento define el diseño preliminar de los endpoints REST que se implementarán en la **Semana 2** con Spring Boot, asegurando coherencia con los requisitos funcionales (`RF-001` a `RF-036`), las reglas de negocio y la arquitectura por capas.

## 1. Convenciones generales

- **Prefijo base:** `/api/v1` (sustantivos en plural y minúsculas).
- **Paginación estándar (`RNF-008`):** parámetros `?page=0&size=10&sort=id,asc`.
- **Formato estándar de error (`RNF-012`):**
  ```json
  {
    "timestamp": "2026-11-30T18:00:00Z",
    "status": 409,
    "error": "Conflict",
    "message": "La habitación ya tiene una reserva activa en las fechas seleccionadas.",
    "path": "/api/v1/reservas"
  }
  ```

## 2. Endpoints por módulo

### Autenticación y Perfil (`EP-01`)
| Método | Ruta | Acceso | Descripción | Códigos |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/registro` | Público | Registrar nuevo cliente (`RF-001`) | `201`, `400`, `409` |
| `POST` | `/api/v1/auth/login` | Público | Autenticar y emitir JWT (`RF-002`) | `200`, `401` |
| `POST` | `/api/v1/auth/logout` | Autenticado | Cierre de sesión (`RF-003`) | `204`, `401` |
| `GET` | `/api/v1/usuarios/perfil` | Autenticado | Consultar perfil propio (`RF-004`) | `200`, `401` |
| `PUT` | `/api/v1/usuarios/perfil` | Autenticado | Editar datos o contraseña (`RF-005`) | `200`, `400`, `401` |

### Catálogo Público y Búsqueda (`EP-02`, `EP-03`, `EP-04`)
| Método | Ruta | Acceso | Descripción | Códigos |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/hoteles` | Público | Listar/filtrar hoteles activos por ciudad, fechas, precio y capacidad (`RF-011`, `RF-017`–`RF-019`) | `200`, `400` |
| `GET` | `/api/v1/hoteles/{id}` | Público | Detalle del hotel y habitaciones disponibles (`RF-011`, `RF-016`) | `200`, `404` |
| `GET` | `/api/v1/habitaciones/{id}/disponibilidad` | Público | Verificar disponibilidad y cálculo de noches/total (`RF-020`) | `200`, `400`, `404` |

### Reservas y Notificaciones del Cliente (`EP-05`, `EP-08`)
| Método | Ruta | Acceso | Descripción | Códigos |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/reservas` | `CLIENTE` | Crear reserva validando solapamiento y calculando total (`RF-021`–`RF-024`) | `201`, `400`, `409` |
| `GET` | `/api/v1/reservas/mias` | `CLIENTE` | Historial de reservas propias con filtro por estado (`RF-025`) | `200`, `401` |
| `PUT` | `/api/v1/reservas/{id}` | `CLIENTE` | Modificar fechas/huéspedes si está `PENDIENTE` (`RF-026`) | `200`, `400`, `403`, `409` |
| `PATCH` | `/api/v1/reservas/{id}/cancelar` | `CLIENTE` | Cancelar reserva propia con ≥ 24 h de anticipación (`RF-027`) | `200`, `403`, `409` |
| `GET` | `/api/v1/notificaciones` | `CLIENTE` | Listar notificaciones y recordatorios internos (`RF-035`, `RF-036`) | `200`, `401` |
| `PATCH` | `/api/v1/notificaciones/{id}/leer` | `CLIENTE` | Marcar notificación como leída (`RF-035`) | `200`, `403`, `404` |

### Administración y Reportes (`EP-01`, `EP-02`, `EP-03`, `EP-06`, `EP-07`)
| Método | Ruta | Acceso | Descripción | Códigos |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/admin/usuarios` | `ADMIN` | Listar usuarios (`RF-006`) | `200`, `403` |
| `PATCH` | `/api/v1/admin/usuarios/{id}` | `ADMIN` | Activar/desactivar cuenta o cambiar rol (`RF-006`) | `200`, `403`, `404` |
| `POST` | `/api/v1/admin/hoteles` | `ADMIN` | Registrar hotel (`RF-008`) | `201`, `400`, `403` |
| `PUT` | `/api/v1/admin/hoteles/{id}` | `ADMIN` | Editar hotel (`RF-009`) | `200`, `400`, `404` |
| `PATCH` | `/api/v1/admin/hoteles/{id}/estado` | `ADMIN` | Activar/desactivar hotel (`RF-010`) | `200`, `404` |
| `POST` | `/api/v1/admin/habitaciones` | `ADMIN` | Registrar habitación (`RF-012`) | `201`, `400`, `409` |
| `PUT` | `/api/v1/admin/habitaciones/{id}` | `ADMIN` | Editar habitación (`RF-013`) | `200`, `400`, `404` |
| `PATCH` | `/api/v1/admin/habitaciones/{id}/estado` | `ADMIN` | Cambiar estado operativo (`RF-014`) | `200`, `404` |
| `GET` | `/api/v1/admin/reservas` | `ADMIN` | Consultar/filtrar reservas por código, estado, hotel y fechas (`RF-028`, `RF-029`) | `200`, `403` |
| `PATCH` | `/api/v1/admin/reservas/{id}/confirmar` | `ADMIN` | Confirmar reserva `PENDIENTE` → `CONFIRMADA` (`RF-030`) | `200`, `409` |
| `PATCH` | `/api/v1/admin/reservas/{id}/cancelar` | `ADMIN` | Cancelar reserva con motivo obligatorio (`RF-031`) | `200`, `400`, `409` |
| `GET` | `/api/v1/admin/reportes/resumen` | `ADMIN` | Indicadores del panel administrativo (`RF-032`) | `200`, `403` |
| `GET` | `/api/v1/admin/reportes/ocupacion` | `ADMIN` | Reporte de ocupación por periodo y hotel (`RF-033`) | `200`, `400`, `403` |

---

# Modelo Entidad-Relación y Diseño de Base de Datos (PostgreSQL)

## 1. Entidades del modelo

El modelo relacional se compone de **7 entidades** normalizadas hasta Tercera Forma Normal (3FN):

1. **`roles`**: Catálogo de roles de acceso (`CLIENTE`, `ADMIN`).
2. **`usuarios`**: Cuentas de clientes y administradores.
3. **`hoteles`**: Establecimientos hoteleros con ubicación, contacto, servicios e imagen.
4. **`tipos_habitacion`**: Catálogo de categorías de habitación (Estándar, Doble, Suite, Familiar).
5. **`habitaciones`**: Inventario físico reservable asociado a cada hotel y tipo.
6. **`reservas`**: Transacciones de reserva con fechas, huéspedes, total, código único y estado.
7. **`notificaciones`**: Registro de notificaciones internas y recordatorios generados para el usuario.

## 2. Diagrama Entidad-Relación (Mermaid)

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

    ROLES {
        bigint id PK
        text nombre UK
        text descripcion
    }

    USUARIOS {
        bigint id PK
        bigint rol_id FK
        text nombre_completo
        text email UK
        text password_hash
        text telefono
        text documento_identidad UK
        boolean activo
        timestamptz creado_en
        timestamptz actualizado_en
    }

    HOTELES {
        bigint id PK
        text nombre
        text descripcion
        text direccion
        text ciudad
        text pais
        text telefono
        text email_contacto
        text imagen_url
        text servicios
        boolean activo
        timestamptz creado_en
        timestamptz actualizado_en
    }

    TIPOS_HABITACION {
        bigint id PK
        text nombre UK
        text descripcion
    }

    HABITACIONES {
        bigint id PK
        bigint hotel_id FK
        bigint tipo_habitacion_id FK
        text codigo
        integer capacidad_maxima
        integer numero_camas
        numeric precio_por_noche
        text descripcion
        text servicios
        text estado
        timestamptz creado_en
        timestamptz actualizado_en
    }

    RESERVAS {
        bigint id PK
        text codigo_reserva UK
        bigint usuario_id FK
        bigint habitacion_id FK
        date fecha_entrada
        date fecha_salida
        integer numero_huespedes
        integer cantidad_noches
        numeric precio_noche_aplicado
        numeric precio_total
        text estado
        text observaciones
        text motivo_cancelacion
        timestamptz cancelada_en
        timestamptz creado_en
        timestamptz actualizado_en
    }

    NOTIFICACIONES {
        bigint id PK
        bigint usuario_id FK
        bigint reserva_id FK
        text tipo
        text titulo
        text mensaje
        boolean leida
        timestamptz creado_en
    }
```

## 3. Cardinalidades y relaciones

- **Roles → Usuarios (1:N):** Un rol pertenece a muchos usuarios; cada usuario tiene un rol principal obligatorio.
- **Hoteles → Habitaciones (1:N):** Un hotel posee muchas habitaciones; cada habitación pertenece a un único hotel.
- **Tipos de habitación → Habitaciones (1:N):** Un tipo clasifica muchas habitaciones; cada habitación tiene un único tipo.
- **Usuarios → Reservas (1:N):** Un cliente puede realizar múltiples reservas a lo largo del tiempo; cada reserva pertenece a un único usuario titular.
- **Habitaciones → Reservas (1:N):** Una habitación puede tener múltiples reservas en fechas distintas; cada reserva apunta a una habitación específica.
- **Usuarios → Notificaciones (1:N):** Un usuario recibe cero o muchas notificaciones internas.
- **Reservas → Notificaciones (1:N):** Una reserva origina múltiples notificaciones a lo largo de su ciclo de vida (creación, confirmación, cancelación, recordatorio).

## 4. Normalización e integridad referencial

- **1FN:** Todos los atributos son atómicos y cuentan con clave primaria `bigint` autoincremental (`GENERATED ALWAYS AS IDENTITY`).
- **2FN:** No existen dependencias parciales, pues todas las tablas usan clave primaria simple subrogada (`id`).
- **3FN:** Los atributos descriptivos del tipo de habitación (`tipos_habitacion`) y del rol (`roles`) están separados en tablas catálogo. En `reservas` se almacena `precio_noche_aplicado` y `precio_total` como instantánea histórica (`RN-005`), no como redundancia sino para proteger el valor pactado si el hotel cambia su tarifa después.
- **Integridad referencial:** Todas las claves foráneas se definen con `ON DELETE RESTRICT` (alineado con `RN-016` de preservación histórica mediante desactivación lógica).

## 5. Prevención de fechas superpuestas y concurrencia en PostgreSQL

Para cumplir estrictamente `RN-001` y `RNF-011` incluso bajo peticiones simultáneas en la Semana 2, se diseñan **dos capas complementarias de protección**:

1. **Nivel de aplicación (Spring Boot + JPA):**
   - El método de creación/modificación en `ReservaService` se ejecuta con `@Transactional`.
   - Antes de insertar, consulta si existen reservas para `habitacion_id` con estado en `('PENDIENTE', 'CONFIRMADA')` que cumplan la condición de solapamiento: `fecha_entrada < :nuevaSalida AND fecha_salida > :nuevaEntrada`.
   - Adicionalmente, se puede bloquear la fila de la habitación con `SELECT ... FOR UPDATE` (`LockModeType.PESSIMISTIC_WRITE`) al iniciar la transacción, serializando solicitudes concurrentes sobre la misma habitación.

2. **Nivel de base de datos (PostgreSQL `EXCLUDE USING gist`):**
   - Como barrera definitiva ante cualquier condición de carrera, PostgreSQL permite activar la extensión `btree_gist` y crear una restricción de exclusión sobre el rango semiabierto `[fecha_entrada, fecha_salida)` (el uso de `[)` permite que una reserva salga el mismo día en que otra entra, `check-out = check-in`):
     ```sql
     -- Análisis de diseño para Semana 2 (no ejecutar aún)
     CREATE EXTENSION IF NOT EXISTS btree_gist;

     ALTER TABLE reservas
       ADD CONSTRAINT ex_reservas_sin_solapamiento
       EXCLUDE USING gist (
         habitacion_id WITH =,
         daterange(fecha_entrada, fecha_salida, '[)') WITH &&
       )
       WHERE (estado IN ('PENDIENTE', 'CONFIRMADA'));
     ```
   - Si dos transacciones concurrentes intentan insertar fechas superpuestas, PostgreSQL garantiza que la segunda falle con error de restricción (`23P01`), que el `GlobalExceptionHandler` traducirá a `409 Conflict`.

## 6. Índices recomendados

- `idx_hoteles_ciudad_activo` sobre `(ciudad, activo)` para búsquedas por ubicación (`RF-017`).
- `idx_habitaciones_hotel_estado` sobre `(hotel_id, estado)` para consultas de habitaciones disponibles (`RF-016`).
- `idx_reservas_habitacion_fechas` sobre `(habitacion_id, fecha_entrada, fecha_salida)` donde `estado IN ('PENDIENTE', 'CONFIRMADA')` (índice parcial).
- `idx_reservas_usuario_estado` sobre `(usuario_id, estado)` para "Mis reservas" (`RF-025`).
- `idx_notificaciones_usuario_leida` sobre `(usuario_id, leida, creado_en DESC)`.

## 7. Alcance de base de datos: MVP vs. Versión Futura

Las **7 tablas actuales** (`roles`, `usuarios`, `hoteles`, `tipos_habitacion`, `habitaciones`, `reservas`, `notificaciones`) cubren el **100 % del MVP**, incluyendo el calendario de disponibilidad (`RF-037`), comprobante imprimible (`RF-038`), calendario de ocupación (`RF-039`) e indicadores básicos (`RF-040`).

Para **Versión Futura (Post-MVP)** quedarían reservadas únicamente las siguientes extensiones (no incluidas en el modelo actual):
- Columnas `latitud` y `longitud` en `hoteles` (para mapa interactivo `RF-FUT-01`).
- Tabla `favoritos` (`usuario_id`, `hotel_id`) (para lista de favoritos `RF-FUT-02`).
- Tabla `auditoria_acciones` (para historial detallado de auditoría `RF-FUT-06`).

---

# Diccionario de Datos (PostgreSQL)

Convenciones de tipos siguiendo buenas prácticas de PostgreSQL:
- Identificadores primarios y foráneos: `bigint`.
- Textos variables: `text` con restricciones `CHECK` de longitud cuando corresponda.
- Valores monetarios: `numeric(12,2)` (nunca `float` ni `double` para evitar errores de redondeo).
- Fechas de estadía: `date`; marcas de tiempo de auditoría: `timestamptz`.

---

## 1. Tabla `roles`

| Columna | Tipo PostgreSQL | Nulo | Clave / Restricción | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | PK, Identity | Identificador único del rol. |
| `nombre` | `text` | NO | UK, `CHECK (nombre IN ('CLIENTE', 'ADMIN'))` | Nombre único del rol en el sistema. |
| `descripcion` | `text` | SÍ | — | Descripción de los permisos del rol. |

## 2. Tabla `usuarios`

| Columna | Tipo PostgreSQL | Nulo | Clave / Restricción | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | PK, Identity | Identificador único del usuario. |
| `rol_id` | `bigint` | NO | FK → `roles(id)` | Rol asignado al usuario. |
| `nombre_completo` | `text` | NO | `CHECK (length(nombre_completo) >= 3)` | Nombre y apellidos del usuario. |
| `email` | `text` | NO | UK | Correo electrónico único (`RN-014`). |
| `password_hash` | `text` | NO | — | Hash BCrypt de la contraseña (`RNF-001`). |
| `telefono` | `text` | NO | — | Número de contacto telefónico. |
| `documento_identidad` | `text` | NO | UK | Documento de identificación del titular. |
| `activo` | `boolean` | NO | `DEFAULT true` | Indica si la cuenta puede iniciar sesión. |
| `creado_en` | `timestamptz` | NO | `DEFAULT now()` | Fecha y hora de creación del registro. |
| `actualizado_en` | `timestamptz` | NO | `DEFAULT now()` | Última fecha de actualización. |

## 3. Tabla `hoteles`

| Columna | Tipo PostgreSQL | Nulo | Clave / Restricción | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | PK, Identity | Identificador único del hotel. |
| `nombre` | `text` | NO | — | Nombre comercial del hotel. |
| `descripcion` | `text` | NO | — | Descripción general y atractivos. |
| `direccion` | `text` | NO | — | Dirección física del establecimiento. |
| `ciudad` | `text` | NO | — | Ciudad de ubicación (usada en filtros). |
| `pais` | `text` | NO | — | País de ubicación. |
| `telefono` | `text` | NO | — | Teléfono de contacto del hotel. |
| `email_contacto` | `text` | NO | — | Correo electrónico de contacto del hotel. |
| `imagen_url` | `text` | SÍ | — | URL de imagen principal del hotel. |
| `servicios` | `text` | SÍ | — | Listado textual o separado por comas de servicios (Wi-Fi, piscina, desayuno). |
| `activo` | `boolean` | NO | `DEFAULT true` | Controla visibilidad y recepción de reservas (`RN-006`). |
| `creado_en` | `timestamptz` | NO | `DEFAULT now()` | Fecha de registro. |
| `actualizado_en` | `timestamptz` | NO | `DEFAULT now()` | Última actualización. |

## 4. Tabla `tipos_habitacion`

| Columna | Tipo PostgreSQL | Nulo | Clave / Restricción | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | PK, Identity | Identificador del tipo de habitación. |
| `nombre` | `text` | NO | UK | Nombre del tipo (Estándar, Doble, Suite, Familiar). |
| `descripcion` | `text` | SÍ | — | Descripción de la categoría. |

## 5. Tabla `habitaciones`

| Columna | Tipo PostgreSQL | Nulo | Clave / Restricción | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | PK, Identity | Identificador único de la habitación. |
| `hotel_id` | `bigint` | NO | FK → `hoteles(id)`, UK compuesta `(hotel_id, codigo)` | Hotel al que pertenece. |
| `tipo_habitacion_id` | `bigint` | NO | FK → `tipos_habitacion(id)` | Categoría de la habitación. |
| `codigo` | `text` | NO | UK compuesta `(hotel_id, codigo)` | Número o código único dentro del hotel (`RN-013`). |
| `capacidad_maxima` | `integer` | NO | `CHECK (capacidad_maxima >= 1)` | Máximo de huéspedes permitidos (`RN-004`). |
| `numero_camas` | `integer` | NO | `CHECK (numero_camas >= 1)` | Cantidad de camas disponibles. |
| `precio_por_noche` | `numeric(12,2)` | NO | `CHECK (precio_por_noche > 0)` | Tarifa por noche vigente. |
| `descripcion` | `text` | SÍ | — | Descripción detallada de la habitación. |
| `servicios` | `text` | SÍ | — | Amenidades específicas (aire acondicionado, TV, balcón). |
| `estado` | `text` | NO | `CHECK (estado IN ('DISPONIBLE', 'MANTENIMIENTO', 'INACTIVA'))` | Estado operativo (`RN-007`). |
| `creado_en` | `timestamptz` | NO | `DEFAULT now()` | Fecha de creación. |
| `actualizado_en` | `timestamptz` | NO | `DEFAULT now()` | Última actualización. |

## 6. Tabla `reservas`

| Columna | Tipo PostgreSQL | Nulo | Clave / Restricción | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | PK, Identity | Identificador único de la reserva. |
| `codigo_reserva` | `text` | NO | UK | Código único legible (`RES-YYYYMMDD-XXXX`, `RN-015`). |
| `usuario_id` | `bigint` | NO | FK → `usuarios(id)` | Cliente titular de la reserva. |
| `habitacion_id` | `bigint` | NO | FK → `habitaciones(id)` | Habitación reservada. |
| `fecha_entrada` | `date` | NO | — | Fecha de check-in. |
| `fecha_salida` | `date` | NO | `CHECK (fecha_salida > fecha_entrada)` | Fecha de check-out (`RN-002`). |
| `numero_huespedes` | `integer` | NO | `CHECK (numero_huespedes >= 1)` | Cantidad de huéspedes declarada. |
| `cantidad_noches` | `integer` | NO | `CHECK (cantidad_noches >= 1)` | Diferencia en días calculada en servidor. |
| `precio_noche_aplicado` | `numeric(12,2)` | NO | `CHECK (precio_noche_aplicado > 0)` | Tarifa por noche vigente al momento de reservar. |
| `precio_total` | `numeric(12,2)` | NO | `CHECK (precio_total > 0)` | `cantidad_noches × precio_noche_aplicado` (`RN-005`). |
| `estado` | `text` | NO | `CHECK (estado IN ('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'COMPLETADA'))` | Estado controlado del ciclo de vida (`RN-008`). |
| `observaciones` | `text` | SÍ | — | Comentarios opcionales del cliente. |
| `motivo_cancelacion` | `text` | SÍ | — | Razón de cancelación (obligatoria para admin, `RN-012`). |
| `cancelada_en` | `timestamptz` | SÍ | — | Marca temporal de cancelación. |
| `creado_en` | `timestamptz` | NO | `DEFAULT now()` | Fecha y hora de creación. |
| `actualizado_en` | `timestamptz` | NO | `DEFAULT now()` | Última actualización. |

## 7. Tabla `notificaciones`

| Columna | Tipo PostgreSQL | Nulo | Clave / Restricción | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | NO | PK, Identity | Identificador único de la notificación. |
| `usuario_id` | `bigint` | NO | FK → `usuarios(id)` | Usuario destinatario. |
| `reserva_id` | `bigint` | SÍ | FK → `reservas(id)` | Reserva asociada al evento. |
| `tipo` | `text` | NO | `CHECK (tipo IN ('CREACION', 'CONFIRMACION', 'MODIFICACION', 'CANCELACION', 'RECORDATORIO'))` | Categoría de notificación interna. |
| `titulo` | `text` | NO | — | Título corto del aviso. |
| `mensaje` | `text` | NO | — | Contenido descriptivo con código de reserva y fechas. |
| `leida` | `boolean` | NO | `DEFAULT false` | Indica si el usuario ya leyó la notificación. |
| `creado_en` | `timestamptz` | NO | `DEFAULT now()` | Fecha y hora de generación. |

---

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

---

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

---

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

---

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

---

# Especificación UX/UI y Prototipos de Interfaces

## 1. Lineamientos generales de diseño

- **Enfoque:** Diseño limpio, moderno, responsivo (escritorio ≥ 1280 px, tablet 768 px, móvil ≥ 360 px) y accesible (contraste legible, etiquetas explícitas en formularios, navegación por teclado).
- **Jerarquía visual:** Barra de navegación superior fija (logo, buscador rápido, enlaces según rol, campana de notificaciones y menú de perfil); contenido principal en tarjetas o tablas claras; acciones primarias destacadas y acciones destructivas (cancelar/desactivar) con confirmación previa.
- **Navegación por rol:**
  - *Visitante:* Inicio, Catálogo de hoteles, Iniciar sesión, Registrarse.
  - *Cliente:* Inicio, Catálogo de hoteles, Mis reservas, Notificaciones, Mi perfil, Cerrar sesión.
  - *Administrador:* Panel administrativo, Gestión de hoteles, Gestión de habitaciones, Gestión de reservas, Gestión de usuarios, Reportes, Mi perfil, Cerrar sesión.

---

## 2. Especificación de las 15 interfaces del sistema

### 2.1. Página de inicio
- **Componentes:** Hero con buscador rápido (ciudad, fecha entrada, fecha salida, huéspedes), sección de hoteles destacados, guía breve de 3 pasos ("Busca → Elige habitación → Reserva").
- **Validaciones:** Fecha de entrada ≥ hoy; fecha de salida > entrada antes de enviar búsqueda.
- **Estado vacío:** Si aún no hay hoteles activos, muestra mensaje "Próximamente nuevos hoteles disponibles".
- **Mensajes:** Error si rango de fechas es inválido ("La fecha de salida debe ser posterior a la de entrada").

### 2.2. Inicio de sesión
- **Componentes:** Tarjeta centrada con campos `Correo electrónico` y `Contraseña` (botón mostrar/ocultar), botón primario "Ingresar" y enlace a Registro.
- **Validaciones:** Formato de correo válido, contraseña obligatoria.
- **Errores / Éxito:** Error `401`: "Correo o contraseña incorrectos" (sin revelar cuál falló). Éxito: redirección al catálogo (Cliente) o al Panel administrativo (Admin).

### 2.3. Registro
- **Componentes:** Formulario con `Nombre completo`, `Correo electrónico`, `Teléfono`, `Documento de identidad`, `Contraseña` y `Confirmar contraseña`.
- **Validaciones:** Longitud mínima de nombre (3) y contraseña (8), coincidencia de contraseñas, correo válido.
- **Errores / Éxito:** Error `409`: "Este correo ya se encuentra registrado". Éxito: mensaje "Cuenta creada exitosamente" y redirección al login.

### 2.4. Catálogo de hoteles
- **Componentes:** Barra lateral/superior de filtros (ubicación, fechas, precio min/max, capacidad), grilla de tarjetas de hotel (imagen, nombre, ciudad, servicios principales, tarifa desde, botón "Ver hotel") y paginación.
- **Estado vacío:** Ilustración/ícono + "No encontramos hoteles con esos criterios" + botón "Limpiar filtros".
- **Errores:** Alerta si `precioMin > precioMax`.

### 2.5. Detalle del hotel
- **Componentes:** Galería/imagen principal, nombre, ubicación completa, descripción, lista de servicios (badges), datos de contacto (teléfono, correo) y listado de habitaciones del hotel con selector de fechas.
- **Estado vacío:** Si el hotel no tiene habitaciones `DISPONIBLE`: "Este hotel no cuenta con habitaciones habilitadas en este momento".

### 2.6. Consulta de habitaciones
- **Componentes:** Tarjetas o filas comparativas por habitación: código, tipo (Estándar, Doble, Suite), capacidad máxima, camas, amenidades, precio por noche, badge de disponibilidad para las fechas elegidas y botón "Reservar".
- **Validaciones:** Solicita fechas para calcular disponibilidad exacta y total estimado.
- **Estado vacío / Error:** Si la habitación está ocupada en las fechas seleccionadas, muestra badge "No disponible en estas fechas" y deshabilita el botón de reserva.

### 2.7. Formulario de reserva
- **Componentes:** Resumen lateral fijo (hotel, habitación, precio por noche, noches calculadas, total estimado) + formulario con `Fecha entrada`, `Fecha salida`, `Número de huéspedes` y `Observaciones`.
- **Validaciones:** `numeroHuespedes <= capacidadMaxima`, fechas válidas y no pasadas.
- **Errores:** Error `409` por solapamiento concurrente: "La habitación acaba de ser reservada para estas fechas. Por favor elige otro rango".

### 2.8. Confirmación de reserva
- **Componentes:** Tarjeta de confirmación con ícono de éxito, **código único de reserva** (`RES-YYYYMMDD-XXXX`) copiable, estado inicial `PENDIENTE`, desglose de fechas, huéspedes, total y botones "Ver mis reservas" y "Volver al catálogo".
- **Mensaje de éxito:** "¡Tu solicitud de reserva fue registrada con éxito!".

### 2.9. Mis reservas
- **Componentes:** Filtro por estado (`TODAS`, `PENDIENTE`, `CONFIRMADA`, `CANCELADA`, `COMPLETADA`), tarjetas/tabla con código, hotel, habitación, fechas, total, badge de estado y acciones contextuales ("Modificar" solo en `PENDIENTE`, "Cancelar" si faltan ≥ 24 h).
- **Estado vacío:** "Aún no tienes reservas registradas" + botón "Explorar hoteles".
- **Errores / Éxito:** Modal de confirmación al cancelar; error `409` si faltan < 24 h ("Las cancelaciones con menos de 24 horas requieren autorización del administrador").

### 2.10. Perfil de usuario
- **Componentes:** Formulario editable (`Nombre completo`, `Teléfono`), campos de solo lectura (`Correo`, `Documento`, `Rol`) y sección colapsable "Cambiar contraseña" (`Contraseña actual`, `Nueva contraseña`, `Confirmar nueva`).
- **Errores / Éxito:** Error `400` si la contraseña actual no coincide; éxito: "Perfil actualizado correctamente".

### 2.11. Panel administrativo
- **Componentes:** Tarjetas KPI en la parte superior (`Total reservas`, `Reservas pendientes`, `Reservas confirmadas`, `Habitaciones disponibles`), tabla rápida de últimas reservas pendientes por aprobar y accesos directos a gestión.
- **Estado vacío:** Contadores en `0` y mensaje "No hay reservas pendientes por revisar".

### 2.12. Gestión de hoteles
- **Componentes:** Botón "Nuevo hotel", buscador, tabla paginada (nombre, ciudad, contacto, estado `Activo`/`Inactivo`, acciones "Editar" y "Activar/Desactivar") y modal/formulario de creación-edición.
- **Validaciones:** Campos obligatorios y formato de correo/URL válidos.
- **Éxito:** "Hotel guardado correctamente" / "Estado del hotel actualizado".

### 2.13. Gestión de habitaciones
- **Componentes:** Selector de hotel, botón "Nueva habitación", tabla con código, tipo, capacidad, camas, precio por noche, estado (`DISPONIBLE`, `MANTENIMIENTO`, `INACTIVA`) y acciones de edición/cambio de estado.
- **Validaciones:** Código único por hotel, precio > 0, capacidad ≥ 1, camas ≥ 1.
- **Errores / Éxito:** Error `409` si el código ya existe en ese hotel; éxito al crear/actualizar.

### 2.14. Gestión de reservas
- **Componentes:** Buscador por código de reserva, filtros (estado, hotel, fecha desde/hasta), tabla con código, cliente (nombre y correo), hotel/habitación, fechas, total, estado y acciones ("Confirmar" en `PENDIENTE`, "Cancelar con motivo" en `PENDIENTE`/`CONFIRMADA`).
- **Validaciones:** En cancelación administrativa, el campo `Motivo de cancelación` es obligatorio antes de confirmar el modal.
- **Éxito:** "Reserva confirmada y cliente notificado" / "Reserva cancelada correctamente".

### 2.15. Panel de reportes
- **Componentes:** Filtros (`Fecha inicio`, `Fecha fin`, `Hotel` opcional), botón "Generar reporte", tarjetas de resultados (`Reservas confirmadas/completadas`, `Noches reservadas`, `% de ocupación`, `Ingresos estimados`) y tabla desglosada por hotel.
- **Validaciones:** `Fecha fin >= Fecha inicio`.
- **Estado vacío:** "No se encontraron reservas confirmadas o completadas en el periodo seleccionado".

---

## 3. Funcionalidades diferenciales alineadas al MVP en el prototipo (`prototipo/`)

1. **Identidad regional colombiana (incluyendo Huila):** El catálogo y la sección de destinos destacados incluyen alojamientos en Cartagena, Medellín, Bogotá, Santa Marta y Neiva/Huila (Desierto de la Tatacoa, Rivera y San Agustín).
2. **Calendario visual de disponibilidad (MVP — `RF-037`):** En `pages/detalle-hotel.html` y `pages/reserva.html` se muestra la disponibilidad de los próximos 14 días por habitación según las reservas activas.
3. **Comprobante de reserva imprimible (MVP — `RF-038`):** En `pages/reserva.html` y `pages/mis-reservas.html` se genera un comprobante claro e imprimible con código único, hotel, habitación, fechas, huéspedes y valor total (sin QR de validación real en el MVP).
4. **Panel administrativo con ocupación e indicadores básicos (MVP — `RF-039`, `RF-040`):** En `pages/admin/dashboard.html` se muestran indicadores por estado y hotel, porcentaje de ocupación próximo y calendario básico de ocupación de 7 días por habitación.

> **Nota de control de alcance:** Las funcionalidades de mapa interactivo, lista de favoritos, comparador de hoteles, QR de validación, centro avanzado de alertas e historial detallado de auditoría quedan documentadas en el SRS como **Versión futura (Post-MVP)** y no se presentan como implementadas en el prototipo MVP.

---

# Atributos de Calidad y Seguridad

## 1. Atributos de calidad del sistema

| Atributo | Criterio verificable | Mecanismo de cumplimiento | RNF asociados |
| :--- | :--- | :--- | :--- |
| **Seguridad** | Contraseñas cifradas, control de acceso estricto por rol y propiedad, 0 concatenación SQL, validación de entradas. | Spring Security, JWT, BCrypt (costo ≥ 10), JPA parametrizado, `@Valid`, DTOs sin campos sensibles. | RNF-001 a RNF-005 |
| **Rendimiento** | Búsquedas ≤ 500 ms (p95), creación/confirmación de reserva ≤ 800 ms, listados paginados. | Índices PostgreSQL, paginación `Pageable`, consultas optimizadas sin N+1. | RNF-006 a RNF-008 |
| **Usabilidad** | Diseño responsivo (360 px a 1280+ px), mensajes claros de error/éxito y estados vacíos. | Grillas responsivas, validación en cliente + servidor, textos claros en español. | RNF-009, RNF-010 |
| **Fiabilidad** | 0 reservas superpuestas, respuestas de error uniformes sin trazas internas. | `@Transactional`, `FOR UPDATE` / `EXCLUDE USING gist` en PostgreSQL, `@RestControllerAdvice`. | RNF-011, RNF-012 |
| **Mantenibilidad** | Arquitectura modular por capas, cobertura ≥ 70 % en servicios, API documentada. | Separación de responsabilidades, SOLID, JUnit 5 + Mockito, Springdoc OpenAPI. | RNF-013, RNF-014 |
| **Compatibilidad** | Operación en Chrome, Edge y Firefox; ejecución en Windows/Linux con Java LTS y PostgreSQL 15+. | Estándares web modernos y configuración externalizada por variables de entorno. | RNF-015, RNF-016 |
| **Disponibilidad** | Verificación de salud en < 2 s. | Endpoint de salud (`/actuator/health` o `/api/v1/health`). | RNF-017 |
| **Escalabilidad** | Sin estado de sesión en memoria del servidor. | Tokens JWT stateless. | RNF-018 |

## 2. Controles de seguridad obligatorios

1. **Hash seguro de contraseñas:** Uso de `BCryptPasswordEncoder` en Spring Security; prohibido almacenar texto plano o MD5/SHA1.
2. **Validación de entradas:** Uso de Bean Validation (`@NotBlank`, `@Email`, `@FutureOrPresent`, `@Min`, `@Size`) en todos los DTOs `Request`.
3. **Control de acceso por roles:** Rutas `/api/v1/admin/**` restringidas a `ADMIN`; rutas de reservas/perfil restringidas a usuarios autenticados validando propiedad (`usuarioId` del token = dueño del recurso).
4. **Prevención de inyección SQL:** Uso exclusivo de Spring Data JPA y parámetros enlazados (`:param`).
5. **Manejo centralizado de errores:** `GlobalExceptionHandler` retorna JSON estructurado sin exponer stack traces, nombres de tablas ni credenciales.
6. **Gestión de secretos:** Credenciales de PostgreSQL y clave de firma JWT externalizadas en variables de entorno (`.env` excluido en `.gitignore`).

## 3. Consideración de la Ley 1581 de 2012 (Colombia)

En Colombia, la **Ley 1581 de 2012** establece el régimen general de protección de datos personales. Para alinear el diseño del sistema con sus principios (finalidad, libertad, veracidad, transparencia, acceso y circulación restringida, seguridad y confidencialidad):

- **Finalidad y minimización:** Solo se solicitan los datos indispensables para gestionar reservas e identificar al huésped (`nombre_completo`, `email`, `telefono`, `documento_identidad`).
- **Acceso y circulación restringida:** Los datos personales nunca se exponen en endpoints públicos ni a otros clientes; únicamente el titular y administradores autorizados pueden consultarlos en el contexto de una reserva.
- **Derecho de actualización:** El usuario dispone de la funcionalidad de consulta y edición de perfil (`RF-004`, `RF-005`).
- **Aviso de transparencia:** En el formulario de registro se recomienda incluir la aceptación de la política de tratamiento de datos personales.

> **Nota de rigor:** Estas medidas constituyen buenas prácticas de diseño alineadas con los principios de la Ley 1581 de 2012; no implican ni afirman una certificación legal o auditoría formal externa sobre el sistema.

---

# Análisis de Riesgos del Proyecto

| ID | Riesgo | Categoría | Probabilidad | Impacto | Estrategia de mitigación |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **RSK-01** | Solapamiento de fechas en reservas por peticiones concurrentes (sobreventa). | Técnico / BD | Media | Crítico | Validación en `@Transactional` con bloqueo pesimista (`FOR UPDATE`) + restricción `EXCLUDE USING gist` en PostgreSQL (`RN-001`, `RNF-011`). |
| **RSK-02** | Desviación del alcance (intentar agregar pagos reales, correos SMTP o microservicios). | Alcance | Media | Alto | Mantener estrictamente el MVP definido en `alcance_y_limitaciones.md` y validar cada cambio contra el Product Backlog. |
| **RSK-03** | Exposición accidental de credenciales (`.env`, clave JWT, contraseña BD) en GitHub. | Seguridad | Baja | Crítico | Uso estricto de `.gitignore`, variables de entorno en `application.yml` y revisión de `git diff` antes de cada commit/push. |
| **RSK-04** | Fallos de seguridad por permisos mal configurados en endpoints administrativos. | Seguridad | Media | Alto | Pruebas explícitas de autorización (`401` sin token, `403` con rol `CLIENTE` en rutas `/admin/**`) y `SecurityFilterChain` restrictivo por defecto. |
| **RSK-05** | Retraso en la integración Frontend–Backend durante la Semana 3. | Cronograma | Media | Alto | Contratos DTO y endpoints documentados con Swagger/OpenAPI desde la Semana 2 y diseño previo de las 15 pantallas en Semana 1. |
| **RSK-06** | Inconsistencias entre documentación y código implementado en semanas posteriores. | Calidad | Media | Medio | Actualizar ADRs y documentación si surge algún ajuste justificado, manteniendo la matriz de trazabilidad al día. |
| **RSK-07** | Conflictos de fusión en Git por trabajar directamente en `main` o `dev`. | Control de versiones | Baja | Medio | Cumplir estrictamente Git Flow adaptado: ramas auxiliares desde `dev`, commits pequeños e integración por Pull Requests. |
| **RSK-08** | Incorporar funcionalidades de Versión Futura (mapa, favoritos, QR real, auditoría) dentro de las 4 semanas del MVP. | Alcance | Media | Alto | Mantener separación estricta entre MVP (`RF-001`–`RF-040`) y Versión Futura (`RF-FUT-01`–`RF-FUT-06`) en Backlog y prototipo. |

---

# Matriz de Trazabilidad

Esta matriz relaciona cada **Épica**, **Historia de Usuario (`HU`)**, **Requisito Funcional (`RF`)**, **Regla de Negocio (`RN`)**, **Caso de Uso (`CU`)**, **Entidad(es)** del modelo PostgreSQL y **Caso(s) de Prueba propuesto(s) (`CP`)**.

| Épica | Historia | RF asociados | RN asociadas | Caso de Uso | Entidades | Casos de prueba propuestos |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **EP-01** | HU-001 | RF-001 | RN-014 | CU-01 | `usuarios`, `roles` | **CP-01:** Registro exitoso con rol `CLIENTE` y hash BCrypt; **CP-02:** Rechazo `409` por correo duplicado. |
| **EP-01** | HU-002 | RF-002, RF-007 | RN-014 | CU-02 | `usuarios`, `roles` | **CP-03:** Login válido retorna JWT con rol; **CP-04:** Credenciales inválidas retornan `401`. |
| **EP-01** | HU-003 | RF-003 | — | CU-02 | `usuarios` | **CP-05:** Cierre de sesión descarta token y protege rutas privadas. |
| **EP-01** | HU-004 | RF-004, RF-005 | RN-011 | CU-03 | `usuarios` | **CP-06:** Consulta y actualización de perfil sin exponer `password_hash`. |
| **EP-01** | HU-005 | RF-006, RF-007 | RN-016 | CU-10 | `usuarios`, `roles` | **CP-07:** Admin cambia rol/estado; Cliente recibe `403`. |
| **EP-02** | HU-006 | RF-008 | RN-006 | CU-11 | `hoteles` | **CP-08:** Admin registra hotel válido (`201 Created`). |
| **EP-02** | HU-007 | RF-009, RF-010 | RN-006, RN-016 | CU-11 | `hoteles` | **CP-09:** Desactivación lógica de hotel lo oculta del catálogo público. |
| **EP-02** | HU-008 | RF-011 | RN-006 | CU-04 | `hoteles`, `habitaciones` | **CP-10:** Visitante lista hoteles activos y consulta detalle. |
| **EP-03** | HU-009 | RF-012 | RN-004, RN-013 | CU-12 | `habitaciones`, `hoteles`, `tipos_habitacion` | **CP-11:** Registro de habitación válido; rechazo `409` si código se repite en mismo hotel. |
| **EP-03** | HU-010 | RF-013, RF-014 | RN-007, RN-016 | CU-12 | `habitaciones` | **CP-12:** Cambio de estado a `MANTENIMIENTO` impide nuevas reservas. |
| **EP-03** | HU-011 | RF-015 | — | CU-12 | `tipos_habitacion` | **CP-13:** Creación y listado de tipos de habitación únicos. |
| **EP-03** | HU-012 | RF-011, RF-016 | RN-007 | CU-04 | `habitaciones`, `tipos_habitacion` | **CP-14:** Cliente solo visualiza habitaciones `DISPONIBLE`. |
| **EP-04** | HU-013 | RF-017 | RN-006 | CU-04 | `hoteles` | **CP-15:** Búsqueda parcial por ciudad insensible a mayúsculas. |
| **EP-04** | HU-014 | RF-018, RF-020 | RN-001, RN-002, RN-003 | CU-04 | `habitaciones`, `reservas` | **CP-16:** Excluye habitaciones con reservas activas superpuestas; permite `check-out = check-in`. |
| **EP-04** | HU-015 | RF-019 | RN-004 | CU-04 | `habitaciones`, `hoteles` | **CP-17:** Filtrado combinado por `precioMin/Max` y `capacidad`. |
| **EP-04** | HU-016 | RF-016, RF-020 | RN-002, RN-005 | CU-04 | `habitaciones` | **CP-18:** Cálculo previo correcto de noches y total estimado. |
| **EP-05** | HU-017 | RF-021, RF-022, RF-023, RF-024, RF-034 | RN-001 a RN-008, RN-015 | CU-05 | `reservas`, `habitaciones`, `hoteles`, `notificaciones` | **CP-19:** Creación de reserva `PENDIENTE` con código único; **CP-20:** Concurrencia retorna `409` sin doble reserva. |
| **EP-05** | HU-018 | RF-025 | RN-011 | CU-06 | `reservas` | **CP-21:** Cliente consulta únicamente sus propias reservas. |
| **EP-05** | HU-019 | RF-026, RF-034 | RN-001, RN-002, RN-004, RN-005, RN-010, RN-011 | CU-07 | `reservas`, `notificaciones` | **CP-22:** Modificación válida en `PENDIENTE`; rechazo si está `CONFIRMADA` o con solapamiento. |
| **EP-05** | HU-020 | RF-027, RF-034 | RN-008, RN-009, RN-011 | CU-08 | `reservas`, `notificaciones` | **CP-23:** Cancelación válida ≥ 24 h; rechazo `409` con < 24 h. |
| **EP-06** | HU-021 | RF-028 | — | CU-13 | `reservas`, `usuarios`, `habitaciones`, `hoteles` | **CP-24:** Admin busca reserva por código único y visualiza datos del titular. |
| **EP-06** | HU-022 | RF-029 | — | CU-13 | `reservas`, `hoteles` | **CP-25:** Filtrado administrativo combinado por estado, hotel y fechas. |
| **EP-06** | HU-023 | RF-030, RF-034 | RN-008 | CU-14 | `reservas`, `notificaciones` | **CP-26:** Admin confirma reserva `PENDIENTE` → `CONFIRMADA` y genera notificación. |
| **EP-06** | HU-024 | RF-031, RF-034 | RN-008, RN-012 | CU-14 | `reservas`, `notificaciones` | **CP-27:** Admin cancela con motivo obligatorio; rechazo `400` si motivo está vacío. |
| **EP-07** | HU-025 | RF-032 | — | CU-15 | `reservas`, `habitaciones` | **CP-28:** Panel muestra conteos exactos de pendientes, confirmadas y disponibles. |
| **EP-07** | HU-026 | RF-033 | — | CU-15 | `reservas`, `hoteles`, `habitaciones` | **CP-29:** Reporte calcula ocupación e ingresos estimados sobre `CONFIRMADA` y `COMPLETADA`. |
| **EP-08** | HU-027 | RF-034, RF-035 | RN-011 | CU-09 | `notificaciones` | **CP-30:** Cliente consulta sus notificaciones y marca como leídas. |
| **EP-08** | HU-028 | RF-036 | RN-011 | CU-09 | `notificaciones`, `reservas` | **CP-31:** Recordatorio único generado para reservas `CONFIRMADA` dentro de 48 h previas al check-in. |
| **EP-04 / EP-05** | HU-029 | RF-037, RF-038 | RN-001, RN-017 | CU-04, CU-05 | `habitaciones`, `reservas` | **CP-32:** Calendario de 14 días marca ocupados correctamente y comprobante imprimible refleja datos exactos de la reserva. |
| **EP-07** | HU-030 | RF-039, RF-040 | RN-018 | CU-15 | `habitaciones`, `reservas`, `hoteles` | **CP-33:** Dashboard muestra porcentajes por estado/hotel y matriz de ocupación de 7 días sobre habitaciones `DISPONIBLE`. |

## Verificación de completitud e integridad

- **Requisitos funcionales (MVP):** 40/40 (`RF-001` a `RF-040`) trazados a historias de usuario y casos de uso (+ 6 de Versión futura `RF-FUT-01` a `RF-FUT-06`).
- **Requisitos no funcionales:** 18/18 (`RNF-001` a `RNF-018`) vinculados en `atributos_calidad.md`.
- **Reglas de negocio:** 18/18 (`RN-001` a `RN-018`) reflejadas en requisitos, modelo ER y diagramas UML.
- **Historias de usuario (MVP):** 30/30 (`HU-001` a `HU-030`) cubiertas en las 8 épicas (`EP-01` a `EP-08`) y en el Product Backlog.
