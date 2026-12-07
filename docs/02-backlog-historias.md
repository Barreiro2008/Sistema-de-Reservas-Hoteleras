# Product Backlog e Historias de Usuario — Sistema de Reservas Hoteleras

---



---

**Aprendiz:** Juan Manuel Barreiro Polo · **Metodología:** Scrum simplificado (4 semanas)

---



---

---

---

# Product Goal

## Objetivo del Producto (Product Goal)

Entregar en un plazo de **4 semanas** un Producto Mínimo Viable (MVP) web funcional, seguro y mantenible de **Sistema de Reservas Hoteleras** sobre **Java (LTS), Spring Boot y PostgreSQL**, que permita:

1. A los **visitantes y clientes**, consultar hoteles activos y habitaciones disponibles por ubicación, fechas, capacidad y precio, y gestionar sus reservas sin riesgo de solapamiento de fechas.
2. A los **administradores**, gestionar el inventario de hoteles y habitaciones, supervisar y confirmar/cancelar reservas, administrar usuarios y visualizar indicadores operativos y reportes de ocupación.

## Criterio de éxito del Product Goal

- Cero reservas activas superpuestas para una misma habitación en la base de datos PostgreSQL.
- Separación estricta de permisos entre `CLIENTE` y `ADMIN`.
- Documentación completa de análisis, diseño, arquitectura, base de datos, UML, UX/UI y trazabilidad lista para sustentación académica en el SENA.

---

# Product Backlog

El Product Backlog consolida las **30 historias de usuario del MVP** (`HU-001` a `HU-030`) priorizadas bajo MoSCoW, estimadas en Story Points (escala Fibonacci simplificada) y distribuidas entre los Sprints 2, 3 y 4 (ya que la Semana 1 / Sprint 1 está dedicada exclusivamente al análisis y diseño).

**Total Story Points del MVP:** 81 puntos.

| ID | Épica | Nombre de la historia | Prioridad | Story Points | Dependencias | Sprint propuesto | Estado |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| **HU-001** | EP-01 | Registro de nuevo cliente | Must | 3 | Ninguna | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-002** | EP-01 | Inicio de sesión en la plataforma | Must | 3 | HU-001 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-003** | EP-01 | Cierre de sesión seguro | Must | 1 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-004** | EP-01 | Consulta y edición de perfil personal | Should | 2 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-005** | EP-01 | Administración de usuarios y roles | Must | 3 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-006** | EP-02 | Registro de nuevo hotel | Must | 3 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-007** | EP-02 | Edición y activación/desactivación de hoteles | Must | 3 | HU-006 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-008** | EP-02 | Consulta de listado y detalle de hoteles | Must | 2 | HU-006 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-009** | EP-03 | Registro de habitación en un hotel | Must | 3 | HU-006, HU-011 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-010** | EP-03 | Edición y cambio de estado operativo de habitación | Must | 2 | HU-009 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-011** | EP-03 | Gestión de tipos de habitación | Should | 2 | HU-002 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-012** | EP-03 | Consulta de habitaciones asociadas a un hotel | Must | 2 | HU-008, HU-009 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-013** | EP-04 | Búsqueda de hoteles por ubicación | Must | 2 | HU-008 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-014** | EP-04 | Búsqueda de disponibilidad por rango de fechas | Must | 5 | HU-009, HU-017 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-015** | EP-04 | Filtrado de habitaciones por precio y capacidad | Must | 3 | HU-012, HU-014 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-016** | EP-04 | Consulta de detalle de habitación y cálculo previo | Should | 2 | HU-012, HU-014 | Sprint 3 (Frontend + Integración) | Refinado |
| **HU-017** | EP-05 | Creación de una reserva hotelera | Must | 5 | HU-002, HU-009, HU-014 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-018** | EP-05 | Consulta de historial de reservas propias | Must | 2 | HU-017 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-019** | EP-05 | Modificación de reserva pendiente por el cliente | Should | 3 | HU-017, HU-018 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-020** | EP-05 | Cancelación de reserva por el cliente | Must | 3 | HU-017, HU-018 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-021** | EP-06 | Consulta global y búsqueda por código de reserva | Must | 2 | HU-005, HU-017 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-022** | EP-06 | Filtrado de reservas por estado, hotel y fechas | Must | 3 | HU-021 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-023** | EP-06 | Confirmación administrativa de reserva | Must | 2 | HU-021, HU-027 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-024** | EP-06 | Cancelación autorizada de reserva por administrador | Must | 2 | HU-021, HU-027 | Sprint 2 (Backend) / Sprint 3 (UI) | Refinado |
| **HU-025** | EP-07 | Visualización del panel de resumen operativo | Must | 3 | HU-006, HU-009, HU-017 | Sprint 3 (Backend/UI) / Sprint 4 (Ajustes) | Refinado |
| **HU-026** | EP-07 | Generación de reportes de ocupación por periodo y hotel | Should | 5 | HU-025 | Sprint 3 (Backend/UI) / Sprint 4 (Ajustes) | Refinado |
| **HU-027** | EP-08 | Consulta y lectura de notificaciones internas | Should | 3 | HU-017 | Sprint 3 (Backend/UI) | Refinado |
| **HU-028** | EP-08 | Recordatorios internos de próximas reservas | Could | 2 | HU-023, HU-027 | Sprint 4 (Pulido y pruebas) | Refinado |
| **HU-029** | EP-04 / EP-05 | Visualización de calendario de disponibilidad y comprobante de reserva | Must | 3 | HU-014, HU-017 | Sprint 3 (Backend/UI) | Refinado |
| **HU-030** | EP-07 | Calendario básico de ocupación e indicadores en panel administrativo | Should | 2 | HU-025 | Sprint 3 (Backend/UI) / Sprint 4 | Refinado |

## Elementos de Versión Futura (Post-MVP — No asignados a Sprints 1–4)

- `HU-FUT-01`: Mapa interactivo de hoteles (Leaflet/OpenStreetMap)
- `HU-FUT-02`: Lista de hoteles favoritos
- `HU-FUT-03`: Comparador de hasta 3 hoteles
- `HU-FUT-04`: Código QR de validación en recepción
- `HU-FUT-05`: Centro avanzado de alertas administrativas
- `HU-FUT-06`: Historial detallado de auditoría administrativa

---

# Sprint Backlogs (Semanas 1 a 4)

## Sprint 1 (Semana 1) — Análisis y Diseño

**Sprint Goal:** Completar la especificación funcional, requisitos, historias de usuario, arquitectura, modelo de datos PostgreSQL, diagramas UML, prototipos UX/UI, gestión de riesgos y matriz de trazabilidad en GitHub, dejando el proyecto listo para implementar el backend.

| Tarea técnica | Entregable | Estado |
| :--- | :--- | :--- |
| Análisis del problema, objetivos, alcance y actores | `docs/01_analisis/*` | En ejecución |
| Requisitos funcionales, no funcionales y reglas de negocio | `docs/02_requisitos/*` | En ejecución |
| 28 Historias de usuario y Product Backlog | `docs/02_requisitos/historias_usuario.md`, `docs/03_planificacion/*` | En ejecución |
| Arquitectura de software y ADRs | `docs/04_arquitectura/*` | En ejecución |
| Modelo Entidad-Relación y diccionario de datos | `docs/05_base_datos/*` | En ejecución |
| Diagramas UML (casos de uso, clases, actividades, secuencia) | `docs/06_uml/*` | En ejecución |
| Especificación de interfaces UX/UI | `docs/07_prototipos/especificacion_interfaces.md` | En ejecución |
| Atributos de calidad, riesgos y matriz de trazabilidad | `docs/08_calidad/*` | En ejecución |

---

## Sprint 2 (Semana 2) — Desarrollo del Backend y Base de Datos

**Sprint Goal:** Construir la API REST en Java y Spring Boot conectada a PostgreSQL, cubriendo autenticación JWT, catálogo de hoteles/habitaciones, motor transaccional de reservas sin solapamiento, notificaciones internas y documentación OpenAPI.

- **Alcance técnico:** Configuración de proyecto Maven/Spring Boot, esquema PostgreSQL, entidades JPA, repositorios, servicios, DTOs, validaciones, `GlobalExceptionHandler`, Spring Security + JWT, pruebas unitarias JUnit/Mockito y Swagger UI.
- **Historias cubiertas (capa API):** `HU-001` a `HU-015`, `HU-017` a `HU-024`, `HU-027`.

---

## Sprint 3 (Semana 3) — Desarrollo del Frontend e Integración

**Sprint Goal:** Implementar las 15 interfaces web responsivas e integrarlas con la API REST para completar los flujos de cliente y administrador de extremo a extremo.

- **Alcance técnico:** Páginas públicas (inicio, catálogo, detalle, búsqueda por fechas), autenticación, flujo de reserva y mis reservas, notificaciones, panel administrativo (hoteles, habitaciones, reservas, usuarios y reportes).
- **Historias cubiertas (capa UI + integración):** `HU-001` a `HU-027`.

---

## Sprint 4 (Semana 4) — Pruebas, Seguridad, Despliegue y Sustentación

**Sprint Goal:** Validar funcionalmente y en seguridad todo el MVP, corregir hallazgos, completar `HU-028`, desplegar el entorno demostrable y preparar la sustentación SENA.

- **Alcance técnico:** Pruebas funcionales E2E manuales/automatizadas, pruebas de integración, verificación de seguridad (roles, BCrypt, SQLi, validación), integración a `QA` y `main` mediante PRs revisados, documentación final y guion de sustentación.
- **Historias cubiertas:** `HU-028` + estabilización integral de `HU-001` a `HU-027`.

---

# Cronograma General (4 Semanas)

| Semana | Sprint | Fase principal | Actividades clave | Entregable principal |
| :--- | :--- | :--- | :--- | :--- |
| **Semana 1** | Sprint 1 | Análisis y Diseño | Planteamiento del problema, requisitos (RF/RNF/RN), 28 historias de usuario, Scrum Backlog, arquitectura y ADRs, modelo ER y diccionario PostgreSQL, 4 diagramas UML, prototipos UX/UI, riesgos y trazabilidad. | Documentación completa en `docs/` + Issues y PRs en `dev`. |
| **Semana 2** | Sprint 2 | Desarrollo Backend | Inicialización Spring Boot + Maven + PostgreSQL, entidades JPA, repositorios, servicios transaccionales, controladores REST, DTOs, Bean Validation, Spring Security + JWT, manejo de excepciones y OpenAPI. | Backend REST funcional, base de datos PostgreSQL y pruebas unitarias. |
| **Semana 3** | Sprint 3 | Desarrollo Frontend | Construcción de interfaces responsivas (cliente y administrador), consumo de API REST, manejo de sesión JWT, formularios, validaciones y estados de carga/error/vacío. | Aplicación web integrada (Frontend + Backend). |
| **Semana 4** | Sprint 4 | Pruebas y Despliegue | Pruebas funcionales, de integración, usabilidad y seguridad básica; corrección de errores; promoción `dev → QA → main`; despliegue local/contenedor y preparación de sustentación SENA. | MVP funcionando y listo para sustentación. |

---

# Criterios Scrum (DoR, DoD y Entregables)

## 1. Definition of Ready (DoR)

Una historia de usuario o tarea está lista para ingresar a un Sprint cuando cumple:

- Tiene identificador único, descripción (`Como / quiero / para`) y prioridad MoSCoW.
- Sus criterios de aceptación están redactados de forma verificable (`Given / When / Then`).
- Sus dependencias técnicas o funcionales están identificadas.
- Tiene estimación en Story Points acordada.
- Cuenta con un Issue asociado en GitHub.

## 2. Definition of Done (DoD)

### Para entregables documentales (Semana 1)
- Documento redactado en Markdown sin secciones vacías ni texto de relleno.
- Coherente con los identificadores (`RF`, `RNF`, `RN`, `HU`) y diagramas del proyecto.
- Revisado antes del commit y publicado mediante rama `docs/*` + Pull Request hacia `dev` referenciando su Issue.

### Para entregables de software (Semanas 2 a 4)
- Código implementado respetando arquitectura por capas, principios SOLID/DRY/KISS y validaciones.
- Sin errores de compilación ni advertencias críticas.
- Pruebas unitarias/integración ejecutadas y pasando en los casos cubiertos.
- Endpoints documentados en OpenAPI (cuando aplique al backend).
- Cambios integrados mediante rama `feature/*` o `fix/*` y Pull Request hacia `dev` sin secretos ni archivos `.env` versionados.

## 3. Entregables por Sprint

- **Sprint 1:** Carpeta `docs/` completa (01 a 08 + `docs/README.md`), Issues y PRs hacia `dev`.
- **Sprint 2:** Código fuente backend en Spring Boot, esquema PostgreSQL, colección/documentación OpenAPI y suite de pruebas unitarias.
- **Sprint 3:** Aplicación frontend conectada al backend cubriendo los flujos de cliente y administrador.
- **Sprint 4:** MVP probado en rama `QA`, Pull Request final hacia `main`, guía de despliegue y material de sustentación SENA.

---

# Historias de Usuario

Este documento recoge las **28 historias de usuario** (`HU-001` a `HU-028`) del Sistema de Reservas Hoteleras, distribuidas en las **8 épicas obligatorias** (`EP-01` a `EP-08`).

## Resumen de Épicas

| Código | Épica | Historias asociadas |
| :--- | :--- | :--- |
| **EP-01** | Autenticación y usuarios | HU-001 a HU-005 |
| **EP-02** | Gestión de hoteles | HU-006 a HU-008 |
| **EP-03** | Gestión de habitaciones | HU-009 a HU-012 |
| **EP-04** | Búsqueda y consulta | HU-013 a HU-016 |
| **EP-05** | Gestión de reservas | HU-017 a HU-020 |
| **EP-06** | Administración de reservas | HU-021 a HU-024 |
| **EP-07** | Panel administrativo y reportes | HU-025 a HU-026 |
| **EP-08** | Notificaciones | HU-027 a HU-028 |

---

## EP-01: Autenticación y usuarios

### HU-001: Registro de nuevo cliente
- **ID:** HU-001
- **Nombre:** Registro de nuevo cliente
- **Épica:** EP-01: Autenticación y usuarios
- **Actor:** Visitante
- **Descripción:** Como visitante, quiero registrarme en la plataforma con mis datos personales y contraseña, para poder realizar y gestionar reservas hoteleras.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** El visitante no tiene una cuenta activa con el correo ingresado.
- **Flujo principal:**
  1. El visitante accede al formulario de registro.
  2. Ingresa nombre completo, correo electrónico, teléfono, documento de identidad y contraseña.
  3. El sistema valida los campos, cifra la contraseña con BCrypt y crea el usuario con rol `CLIENTE`.
  4. El sistema confirma el registro exitoso.
- **Flujos alternativos:**
  - *4a. Correo ya registrado:* El sistema rechaza la solicitud con mensaje claro (`409 Conflict`).
  - *4b. Campos inválidos:* El sistema indica los errores de validación por campo (`400 Bad Request`).
- **Criterios de aceptación:**
  - **Given** un visitante con un correo no registrado y datos válidos, **When** envía el formulario de registro, **Then** el sistema crea la cuenta con rol `CLIENTE` y contraseña cifrada y retorna estado `201 Created`.
  - **Given** un correo ya existente, **When** intenta registrarse, **Then** el sistema impide el registro e informa que el correo ya está en uso.
- **Dependencias:** Ninguna.
- **Requisitos funcionales relacionados:** RF-001.

### HU-002: Inicio de sesión en la plataforma
- **ID:** HU-002
- **Nombre:** Inicio de sesión en la plataforma
- **Épica:** EP-01: Autenticación y usuarios
- **Actor:** Visitante / Cliente / Administrador
- **Descripción:** Como usuario registrado, quiero iniciar sesión con mi correo y contraseña, para acceder a las funcionalidades correspondientes a mi rol.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** El usuario posee una cuenta registrada y activa.
- **Flujo principal:**
  1. El usuario ingresa su correo electrónico y contraseña.
  2. El sistema verifica las credenciales contra el hash BCrypt almacenado.
  3. El sistema genera y devuelve un token JWT con el identificador y rol del usuario.
  4. La interfaz redirige según el rol (`CLIENTE` o `ADMIN`).
- **Flujos alternativos:**
  - *2a. Credenciales incorrectas o usuario inactivo:* El sistema retorna `401 Unauthorized` con mensaje genérico de error.
- **Criterios de aceptación:**
  - **Given** un usuario activo con credenciales válidas, **When** inicia sesión, **Then** recibe un token JWT válido y accede a su vista principal.
  - **Given** una contraseña incorrecta, **When** intenta iniciar sesión, **Then** el sistema rechaza el acceso sin revelar qué dato falló.
- **Dependencias:** HU-001.
- **Requisitos funcionales relacionados:** RF-002, RF-007.

### HU-003: Cierre de sesión seguro
- **ID:** HU-003
- **Nombre:** Cierre de sesión seguro
- **Épica:** EP-01: Autenticación y usuarios
- **Actor:** Cliente / Administrador
- **Descripción:** Como usuario autenticado, quiero cerrar mi sesión de forma segura, para proteger mi cuenta cuando termine de usar la plataforma.
- **Prioridad MoSCoW:** Must
- **Story Points:** 1
- **Precondiciones:** El usuario tiene una sesión activa con token JWT.
- **Flujo principal:**
  1. El usuario selecciona la opción "Cerrar sesión".
  2. El sistema ejecuta el cierre de sesión y limpia el token almacenado en el cliente.
  3. El sistema redirige a la página de inicio o login.
- **Flujos alternativos:**
  - *2a. Token expirado:* El cliente igualmente limpia la sesión local y solicita nuevo inicio de sesión.
- **Criterios de aceptación:**
  - **Given** un usuario autenticado, **When** hace clic en cerrar sesión, **Then** el token se descarta y cualquier acceso posterior a rutas privadas exige autenticarse nuevamente.
- **Dependencias:** HU-002.
- **Requisitos funcionales relacionados:** RF-003.

### HU-004: Consulta y edición de perfil personal
- **ID:** HU-004
- **Nombre:** Consulta y edición de perfil personal
- **Épica:** EP-01: Autenticación y usuarios
- **Actor:** Cliente / Administrador
- **Descripción:** Como usuario autenticado, quiero consultar y actualizar mis datos de perfil y contraseña, para mantener mi información de contacto al día.
- **Prioridad MoSCoW:** Should
- **Story Points:** 2
- **Precondiciones:** El usuario ha iniciado sesión.
- **Flujo principal:**
  1. El usuario abre la sección "Mi perfil".
  2. El sistema muestra nombre, correo, teléfono, documento y rol.
  3. El usuario modifica su nombre o teléfono (y opcionalmente su contraseña validando la actual) y guarda.
  4. El sistema valida y actualiza los datos.
- **Flujos alternativos:**
  - *3a. Contraseña actual incorrecta al cambiar clave:* El sistema rechaza la actualización con `400 Bad Request`.
- **Criterios de aceptación:**
  - **Given** un usuario autenticado, **When** actualiza su teléfono con formato válido, **Then** el sistema guarda el cambio y muestra confirmación sin exponer el hash de contraseña.
- **Dependencias:** HU-002.
- **Requisitos funcionales relacionados:** RF-004, RF-005.

### HU-005: Administración de usuarios y roles
- **ID:** HU-005
- **Nombre:** Administración de usuarios y roles
- **Épica:** EP-01: Autenticación y usuarios
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero consultar los usuarios registrados, activar o desactivar cuentas y asignar roles, para controlar los accesos del sistema.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** El usuario está autenticado con rol `ADMIN`.
- **Flujo principal:**
  1. El administrador accede al módulo de usuarios.
  2. Visualiza la lista paginada de usuarios con su rol y estado.
  3. Selecciona un usuario para cambiar su estado (activo/inactivo) o rol (`CLIENTE`/`ADMIN`).
  4. El sistema guarda el cambio y confirma.
- **Flujos alternativos:**
  - *3a. Usuario sin rol `ADMIN` intenta acceder:* El sistema bloquea con `403 Forbidden`.
- **Criterios de aceptación:**
  - **Given** un administrador autenticado, **When** desactiva la cuenta de un usuario, **Then** ese usuario no puede iniciar sesión ni realizar reservas.
- **Dependencias:** HU-002.
- **Requisitos funcionales relacionados:** RF-006, RF-007.

---

## EP-02: Gestión de hoteles

### HU-006: Registro de nuevo hotel
- **ID:** HU-006
- **Nombre:** Registro de nuevo hotel
- **Épica:** EP-02: Gestión de hoteles
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero registrar nuevos hoteles con su información completa, para incorporarlos al catálogo disponible para reservas.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** El usuario tiene rol `ADMIN`.
- **Flujo principal:**
  1. El administrador abre el formulario de creación de hotel.
  2. Ingresa nombre, descripción, dirección, ciudad, país, teléfono, correo, URL de imagen y servicios.
  3. El sistema valida los campos y registra el hotel como activo.
- **Flujos alternativos:**
  - *3a. Campos obligatorios vacíos o correo inválido:* El sistema retorna errores de validación por campo.
- **Criterios de aceptación:**
  - **Given** un administrador con datos válidos de hotel, **When** envía el formulario, **Then** el hotel se crea activo (`201 Created`) y aparece en el catálogo.
- **Dependencias:** HU-002.
- **Requisitos funcionales relacionados:** RF-008.

### HU-007: Edición y activación/desactivación de hoteles
- **ID:** HU-007
- **Nombre:** Edición y activación/desactivación de hoteles
- **Épica:** EP-02: Gestión de hoteles
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero editar los datos de un hotel y cambiar su estado entre activo e inactivo, para mantener la información actualizada sin perder su historial.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** El hotel existe en la base de datos y el usuario es `ADMIN`.
- **Flujo principal:**
  1. El administrador selecciona un hotel existente.
  2. Actualiza descripción, contacto, servicios o estado (`activo = true/false`).
  3. El sistema persiste los cambios y confirma la operación.
- **Flujos alternativos:**
  - *1a. Hotel inexistente:* El sistema retorna `404 Not Found`.
- **Criterios de aceptación:**
  - **Given** un hotel activo, **When** el administrador lo desactiva, **Then** el hotel deja de aparecer en las búsquedas públicas de clientes y no admite nuevas reservas.
- **Dependencias:** HU-006.
- **Requisitos funcionales relacionados:** RF-009, RF-010.

### HU-008: Consulta de listado y detalle de hoteles
- **ID:** HU-008
- **Nombre:** Consulta de listado y detalle de hoteles
- **Épica:** EP-02: Gestión de hoteles
- **Actor:** Visitante / Cliente / Administrador
- **Descripción:** Como visitante o cliente, quiero ver el listado de hoteles activos y el detalle de cada hotel, para conocer sus servicios, ubicación y contacto antes de reservar.
- **Prioridad MoSCoW:** Must
- **Story Points:** 2
- **Precondiciones:** Existen hoteles activos registrados.
- **Flujo principal:**
  1. El usuario accede al catálogo de hoteles.
  2. El sistema muestra tarjetas paginadas con nombre, ciudad, imagen y tarifa mínima referencial.
  3. Al seleccionar un hotel, se muestra su descripción completa, servicios, contacto y habitaciones disponibles.
- **Flujos alternativos:**
  - *2a. Sin hoteles activos:* El sistema muestra un estado vacío informativo.
- **Criterios de aceptación:**
  - **Given** hoteles activos en el sistema, **When** un visitante consulta el catálogo, **Then** visualiza únicamente hoteles activos con paginación y puede abrir su detalle.
- **Dependencias:** HU-006.
- **Requisitos funcionales relacionados:** RF-011.

---

## EP-03: Gestión de habitaciones

### HU-009: Registro de habitación en un hotel
- **ID:** HU-009
- **Nombre:** Registro de habitación en un hotel
- **Épica:** EP-03: Gestión de habitaciones
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero registrar habitaciones asociadas a un hotel especificando tipo, capacidad, camas y precio, para habilitar el inventario reservable.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** El hotel y el tipo de habitación existen; el usuario es `ADMIN`.
- **Flujo principal:**
  1. El administrador selecciona el hotel y abre "Nueva habitación".
  2. Ingresa código/número de habitación, tipo, capacidad máxima, número de camas, precio por noche, descripción y servicios.
  3. El sistema valida unicidad del código en ese hotel y guarda la habitación en estado `DISPONIBLE`.
- **Flujos alternativos:**
  - *3a. Código de habitación duplicado en el mismo hotel:* El sistema retorna `409 Conflict`.
- **Criterios de aceptación:**
  - **Given** un hotel válido y un código de habitación único, **When** el administrador registra la habitación con precio > 0 y capacidad >= 1, **Then** se guarda asociada al hotel y queda lista para reservar.
- **Dependencias:** HU-006, HU-011.
- **Requisitos funcionales relacionados:** RF-012.

### HU-010: Edición y cambio de estado operativo de habitación
- **ID:** HU-010
- **Nombre:** Edición y cambio de estado operativo de habitación
- **Épica:** EP-03: Gestión de habitaciones
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero editar los datos de una habitación y cambiar su estado operativo (`DISPONIBLE`, `MANTENIMIENTO`, `INACTIVA`), para reflejar tarifas actualizadas o mantenimientos.
- **Prioridad MoSCoW:** Must
- **Story Points:** 2
- **Precondiciones:** La habitación existe y el usuario es `ADMIN`.
- **Flujo principal:**
  1. El administrador selecciona la habitación.
  2. Modifica precio, capacidad, características o estado operativo.
  3. El sistema actualiza la habitación sin afectar reservas históricas existentes.
- **Flujos alternativos:**
  - *2a. Precio menor o igual a 0:* El sistema rechaza el cambio con error de validación.
- **Criterios de aceptación:**
  - **Given** una habitación en estado `DISPONIBLE`, **When** se cambia a `MANTENIMIENTO`, **Then** los clientes no pueden seleccionarla para nuevas reservas.
- **Dependencias:** HU-009.
- **Requisitos funcionales relacionados:** RF-013, RF-014.

### HU-011: Gestión de tipos de habitación
- **ID:** HU-011
- **Nombre:** Gestión de tipos de habitación
- **Épica:** EP-03: Gestión de habitaciones
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero gestionar los tipos de habitación (Estándar, Doble, Suite, Familiar), para categorizar de manera uniforme el inventario de los hoteles.
- **Prioridad MoSCoW:** Should
- **Story Points:** 2
- **Precondiciones:** El usuario tiene rol `ADMIN`.
- **Flujo principal:**
  1. El administrador accede al catálogo de tipos de habitación.
  2. Crea o edita un tipo indicando nombre único y descripción.
  3. El sistema guarda el registro para usarlo al crear habitaciones.
- **Flujos alternativos:**
  - *2a. Nombre de tipo duplicado:* El sistema muestra error `409 Conflict`.
- **Criterios de aceptación:**
  - **Given** un administrador autenticado, **When** registra un tipo de habitación válido y único, **Then** queda disponible en el selector al crear habitaciones.
- **Dependencias:** HU-002.
- **Requisitos funcionales relacionados:** RF-015.

### HU-012: Consulta de habitaciones asociadas a un hotel
- **ID:** HU-012
- **Nombre:** Consulta de habitaciones asociadas a un hotel
- **Épica:** EP-03: Gestión de habitaciones
- **Actor:** Visitante / Cliente / Administrador
- **Descripción:** Como usuario, quiero consultar las habitaciones de un hotel con sus características, camas, capacidad y precio por noche, para comparar opciones de alojamiento.
- **Prioridad MoSCoW:** Must
- **Story Points:** 2
- **Precondiciones:** El hotel existe en el sistema.
- **Flujo principal:**
  1. El usuario ingresa al detalle de un hotel o consulta su lista de habitaciones.
  2. El sistema lista las habitaciones con tipo, capacidad, número de camas, precio y servicios.
  3. Si es visitante/cliente solo ve habitaciones en estado `DISPONIBLE`; si es `ADMIN` ve todos los estados.
- **Flujos alternativos:**
  - *2a. Hotel sin habitaciones disponibles:* Muestra mensaje indicando que no hay habitaciones habilitadas actualmente.
- **Criterios de aceptación:**
  - **Given** un hotel con habitaciones `DISPONIBLE` e `INACTIVA`, **When** un cliente consulta el hotel, **Then** solo visualiza las habitaciones `DISPONIBLE`.
- **Dependencias:** HU-008, HU-009.
- **Requisitos funcionales relacionados:** RF-011, RF-016.

---

## EP-04: Búsqueda y consulta

### HU-013: Búsqueda de hoteles por ubicación
- **ID:** HU-013
- **Nombre:** Búsqueda de hoteles por ubicación
- **Épica:** EP-04: Búsqueda y consulta
- **Actor:** Visitante / Cliente
- **Descripción:** Como usuario, quiero buscar hoteles por ciudad o país, para encontrar opciones en el destino de mi viaje.
- **Prioridad MoSCoW:** Must
- **Story Points:** 2
- **Precondiciones:** Existen hoteles activos registrados.
- **Flujo principal:**
  1. El usuario escribe una ciudad o país en el buscador.
  2. El sistema consulta hoteles activos con coincidencia parcial insensible a mayúsculas.
  3. Muestra los resultados paginados.
- **Flujos alternativos:**
  - *2a. Sin coincidencias:* Muestra estado vacío con sugerencia de ampliar la búsqueda.
- **Criterios de aceptación:**
  - **Given** hoteles en "Cartagena" y "Medellín", **When** el usuario busca "carta", **Then** el sistema retorna los hoteles activos ubicados en Cartagena.
- **Dependencias:** HU-008.
- **Requisitos funcionales relacionados:** RF-017.

### HU-014: Búsqueda de disponibilidad por rango de fechas
- **ID:** HU-014
- **Nombre:** Búsqueda de disponibilidad por rango de fechas
- **Épica:** EP-04: Búsqueda y consulta
- **Actor:** Visitante / Cliente
- **Descripción:** Como usuario, quiero filtrar hoteles y habitaciones ingresando fecha de entrada y fecha de salida, para ver únicamente las opciones realmente libres en mis fechas.
- **Prioridad MoSCoW:** Must
- **Story Points:** 5
- **Precondiciones:** El usuario ingresa un rango de fechas válido (`fechaSalida > fechaEntrada` y `fechaEntrada >= hoy`).
- **Flujo principal:**
  1. El usuario selecciona fecha de entrada y fecha de salida.
  2. El sistema consulta las habitaciones `DISPONIBLE` de hoteles activos que no tengan reservas `PENDIENTE` o `CONFIRMADA` superpuestas.
  3. Presenta las habitaciones disponibles junto con el cálculo estimado de noches.
- **Flujos alternativos:**
  - *1a. Fecha de salida igual o anterior a la de entrada:* El sistema muestra error de validación antes de consultar.
- **Criterios de aceptación:**
  - **Given** una habitación reservada del 10 al 15 de diciembre, **When** un usuario busca disponibilidad del 12 al 14 de diciembre, **Then** esa habitación no aparece en los resultados.
  - **Given** la misma habitación, **When** busca del 15 al 18 de diciembre, **Then** sí aparece disponible (check-out = check-in).
- **Dependencias:** HU-009, HU-017.
- **Requisitos funcionales relacionados:** RF-018, RF-020.

### HU-015: Filtrado de habitaciones por precio y capacidad
- **ID:** HU-015
- **Nombre:** Filtrado de habitaciones por precio y capacidad
- **Épica:** EP-04: Búsqueda y consulta
- **Actor:** Visitante / Cliente
- **Descripción:** Como usuario, quiero filtrar las habitaciones por precio mínimo/máximo por noche y por número mínimo de huéspedes, para ajustar la búsqueda a mi presupuesto y grupo.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** Existen habitaciones registradas.
- **Flujo principal:**
  1. El usuario establece rango de precio (`precioMin`, `precioMax`) y capacidad mínima de huéspedes.
  2. El sistema combina estos criterios con los filtros de ubicación y fechas.
  3. Muestra únicamente las habitaciones que cumplen todas las condiciones.
- **Flujos alternativos:**
  - *1a. `precioMin > precioMax`:* El sistema solicita corregir el rango.
- **Criterios de aceptación:**
  - **Given** habitaciones de \$100.000 a \$500.000 por noche, **When** el usuario filtra máximo \$250.000 y capacidad >= 2, **Then** todas las habitaciones retornadas cumplen ambos criterios.
- **Dependencias:** HU-012, HU-014.
- **Requisitos funcionales relacionados:** RF-019.

### HU-016: Consulta de detalle de habitación y cálculo previo
- **ID:** HU-016
- **Nombre:** Consulta de detalle de habitación y cálculo previo
- **Épica:** EP-04: Búsqueda y consulta
- **Actor:** Visitante / Cliente
- **Descripción:** Como usuario, quiero ver el detalle completo de una habitación con su disponibilidad y total estimado para mis fechas, para decidir si procedo a reservar.
- **Prioridad MoSCoW:** Should
- **Story Points:** 2
- **Precondiciones:** La habitación existe y está activa.
- **Flujo principal:**
  1. El usuario selecciona una habitación desde el detalle del hotel o resultados.
  2. El sistema muestra descripción, servicios, camas, capacidad, precio por noche y estado de disponibilidad para las fechas elegidas.
  3. Muestra el desglose: número de noches × precio por noche = total estimado.
- **Flujos alternativos:**
  - *2a. Sin fechas seleccionadas:* Solicita elegir entrada y salida para verificar disponibilidad exacta.
- **Criterios de aceptación:**
  - **Given** una habitación a \$200.000/noche y un rango de 3 noches, **When** el usuario consulta el detalle con fechas, **Then** visualiza 3 noches y un total estimado de \$600.000.
- **Dependencias:** HU-012, HU-014.
- **Requisitos funcionales relacionados:** RF-016, RF-020.

---

## EP-05: Gestión de reservas

### HU-017: Creación de una reserva hotelera
- **ID:** HU-017
- **Nombre:** Creación de una reserva hotelera
- **Épica:** EP-05: Gestión de reservas
- **Actor:** Cliente
- **Descripción:** Como cliente autenticado, quiero reservar una habitación disponible para unas fechas y número de huéspedes determinados, para asegurar mi alojamiento.
- **Prioridad MoSCoW:** Must
- **Story Points:** 5
- **Precondiciones:** El cliente ha iniciado sesión; el hotel está activo y la habitación en estado `DISPONIBLE`.
- **Flujo principal:**
  1. El cliente selecciona habitación, fecha de entrada, fecha de salida, cantidad de huéspedes y observaciones.
  2. El backend valida fechas, capacidad, estado de hotel/habitación y ausencia de solapamiento dentro de una transacción.
  3. El sistema calcula noches y precio total, genera un código único (`RES-YYYYMMDD-XXXX`), guarda la reserva en estado `PENDIENTE` y crea una notificación interna.
- **Flujos alternativos:**
  - *2a. Fechas ocupadas por concurrencia:* Retorna `409 Conflict` indicando que la habitación ya no está disponible.
  - *2b. Huéspedes exceden capacidad:* Retorna `400 Bad Request`.
- **Criterios de aceptación:**
  - **Given** un cliente autenticado y una habitación libre, **When** crea una reserva válida para 2 noches, **Then** se guarda con estado `PENDIENTE`, código único y total calculado en servidor (`201 Created`).
  - **Given** dos peticiones simultáneas para la misma habitación y fechas, **When** se procesan, **Then** solo una se crea y la segunda recibe `409 Conflict`.
- **Dependencias:** HU-002, HU-009, HU-014.
- **Requisitos funcionales relacionados:** RF-021, RF-022, RF-023, RF-024, RF-034.

### HU-018: Consulta de historial de reservas propias
- **ID:** HU-018
- **Nombre:** Consulta de historial de reservas propias
- **Épica:** EP-05: Gestión de reservas
- **Actor:** Cliente
- **Descripción:** Como cliente, quiero consultar el listado e historial de mis reservas con su estado y código, para hacer seguimiento a mis solicitudes.
- **Prioridad MoSCoW:** Must
- **Story Points:** 2
- **Precondiciones:** El cliente está autenticado.
- **Flujo principal:**
  1. El cliente accede a "Mis reservas".
  2. El sistema consulta únicamente las reservas asociadas al ID del usuario autenticado, con filtro opcional por estado.
  3. Muestra código, hotel, habitación, fechas, noches, total y estado.
- **Flujos alternativos:**
  - *2a. Cliente sin reservas:* Muestra estado vacío con enlace al catálogo de hoteles.
- **Criterios de aceptación:**
  - **Given** un cliente con 2 reservas propias y otros clientes con reservas en el sistema, **When** consulta "Mis reservas", **Then** solo ve sus 2 reservas.
- **Dependencias:** HU-017.
- **Requisitos funcionales relacionados:** RF-025.

### HU-019: Modificación de reserva pendiente por el cliente
- **ID:** HU-019
- **Nombre:** Modificación de reserva pendiente por el cliente
- **Épica:** EP-05: Gestión de reservas
- **Actor:** Cliente
- **Descripción:** Como cliente, quiero modificar las fechas o cantidad de huéspedes de mi reserva mientras esté pendiente, para ajustar mi viaje sin cancelarla.
- **Prioridad MoSCoW:** Should
- **Story Points:** 3
- **Precondiciones:** La reserva pertenece al cliente, está en estado `PENDIENTE` y faltan ≥ 24 horas para el check-in.
- **Flujo principal:**
  1. El cliente selecciona "Modificar" sobre una reserva `PENDIENTE`.
  2. Cambia fechas o número de huéspedes.
  3. El sistema revalida capacidad y disponibilidad (excluyendo la propia reserva), recalcula noches/total y guarda.
- **Flujos alternativos:**
  - *3a. Reserva en estado `CONFIRMADA`, `CANCELADA` o `COMPLETADA`:* Rechaza la modificación (`409 Conflict`).
  - *3b. Nuevas fechas ocupadas:* Rechaza la modificación sin alterar la reserva original.
- **Criterios de aceptación:**
  - **Given** una reserva `PENDIENTE` del cliente con más de 24 h de antelación, **When** cambia las fechas a un rango libre, **Then** se actualizan las fechas, el total y se genera una notificación.
- **Dependencias:** HU-017, HU-018.
- **Requisitos funcionales relacionados:** RF-026, RF-034.

### HU-020: Cancelación de reserva por el cliente
- **ID:** HU-020
- **Nombre:** Cancelación de reserva por el cliente
- **Épica:** EP-05: Gestión de reservas
- **Actor:** Cliente
- **Descripción:** Como cliente, quiero cancelar una reserva mía que aún no ha iniciado, para liberar la habitación si mis planes cambian.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** La reserva pertenece al cliente, está en estado `PENDIENTE` o `CONFIRMADA` y faltan ≥ 24 horas para la fecha de entrada.
- **Flujo principal:**
  1. El cliente selecciona "Cancelar reserva" e ingresa un motivo opcional.
  2. El sistema valida propiedad, estado y regla de 24 horas.
  3. Cambia el estado a `CANCELADA`, registra fecha de cancelación y genera notificación interna.
- **Flujos alternativos:**
  - *2a. Faltan menos de 24 horas para la entrada:* El sistema informa que debe contactar al administrador para cancelación autorizada (`409 Conflict`).
- **Criterios de aceptación:**
  - **Given** una reserva `PENDIENTE` o `CONFIRMADA` con > 24 h de anticipación, **When** el cliente la cancela, **Then** pasa a `CANCELADA` y sus fechas quedan libres para otros clientes.
- **Dependencias:** HU-017, HU-018.
- **Requisitos funcionales relacionados:** RF-027, RF-034.

---

## EP-06: Administración de reservas

### HU-021: Consulta global y búsqueda por código de reserva
- **ID:** HU-021
- **Nombre:** Consulta global y búsqueda por código de reserva
- **Épica:** EP-06: Administración de reservas
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero consultar todas las reservas y buscar rápidamente por código único, para atender solicitudes y verificar datos de clientes.
- **Prioridad MoSCoW:** Must
- **Story Points:** 2
- **Precondiciones:** El usuario tiene rol `ADMIN`.
- **Flujo principal:**
  1. El administrador abre el módulo de gestión de reservas.
  2. Visualiza la tabla paginada de reservas con datos del cliente, hotel y habitación.
  3. Ingresa un código (ej. `RES-20261201-A1B2`) para ubicar una reserva específica.
- **Flujos alternativos:**
  - *3a. Código no encontrado:* Muestra mensaje indicando que no existen coincidencias.
- **Criterios de aceptación:**
  - **Given** un administrador autenticado, **When** busca un código de reserva válido, **Then** el sistema muestra la reserva junto con los datos del cliente titular.
- **Dependencias:** HU-005, HU-017.
- **Requisitos funcionales relacionados:** RF-028.

### HU-022: Filtrado de reservas por estado, hotel y fechas
- **ID:** HU-022
- **Nombre:** Filtrado de reservas por estado, hotel y fechas
- **Épica:** EP-06: Administración de reservas
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero filtrar las reservas por estado, hotel y rango de fechas, para organizar la operación diaria de cada sede.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** El usuario tiene rol `ADMIN`.
- **Flujo principal:**
  1. El administrador selecciona uno o más filtros (estado, hotel, fecha desde/hasta).
  2. El sistema consulta y retorna la lista paginada coincidente.
- **Flujos alternativos:**
  - *2a. Sin resultados para la combinación:* Muestra tabla vacía con botón para limpiar filtros.
- **Criterios de aceptación:**
  - **Given** reservas en distintos hoteles y estados, **When** el administrador filtra por estado `PENDIENTE` y un hotel específico, **Then** solo se listan las reservas que cumplen ambos filtros.
- **Dependencias:** HU-021.
- **Requisitos funcionales relacionados:** RF-029.

### HU-023: Confirmación administrativa de reserva
- **ID:** HU-023
- **Nombre:** Confirmación administrativa de reserva
- **Épica:** EP-06: Administración de reservas
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero confirmar una reserva pendiente, para formalizar la estadía del cliente y notificarle el cambio de estado.
- **Prioridad MoSCoW:** Must
- **Story Points:** 2
- **Precondiciones:** La reserva está en estado `PENDIENTE` y el usuario es `ADMIN`.
- **Flujo principal:**
  1. El administrador revisa una reserva `PENDIENTE`.
  2. Hace clic en "Confirmar reserva".
  3. El sistema cambia el estado a `CONFIRMADA`, registra la auditoría y crea una notificación interna para el cliente.
- **Flujos alternativos:**
  - *2a. Reserva ya cancelada o completada:* El sistema rechaza la transición (`409 Conflict`).
- **Criterios de aceptación:**
  - **Given** una reserva en estado `PENDIENTE`, **When** el administrador la confirma, **Then** su estado pasa a `CONFIRMADA` y el cliente recibe una notificación interna.
- **Dependencias:** HU-021, HU-027.
- **Requisitos funcionales relacionados:** RF-030, RF-034.

### HU-024: Cancelación autorizada de reserva por administrador
- **ID:** HU-024
- **Nombre:** Cancelación autorizada de reserva por administrador
- **Épica:** EP-06: Administración de reservas
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero cancelar una reserva activa registrando un motivo obligatorio, para gestionar excepciones operativas o solicitudes de último minuto.
- **Prioridad MoSCoW:** Must
- **Story Points:** 2
- **Precondiciones:** La reserva está en `PENDIENTE` o `CONFIRMADA` y el usuario es `ADMIN`.
- **Flujo principal:**
  1. El administrador selecciona "Cancelar" sobre una reserva activa.
  2. Ingresa obligatoriamente el motivo de cancelación.
  3. El sistema cambia el estado a `CANCELADA`, guarda el motivo, libera la habitación y notifica internamente al cliente.
- **Flujos alternativos:**
  - *2a. Motivo vacío:* El sistema impide confirmar la cancelación (`400 Bad Request`).
- **Criterios de aceptación:**
  - **Given** una reserva `CONFIRMADA`, **When** el administrador la cancela con motivo válido, **Then** pasa a `CANCELADA`, guarda el motivo y libera las fechas.
- **Dependencias:** HU-021, HU-027.
- **Requisitos funcionales relacionados:** RF-031, RF-034.

---

## EP-07: Panel administrativo y reportes

### HU-025: Visualización del panel de resumen operativo
- **ID:** HU-025
- **Nombre:** Visualización del panel de resumen operativo
- **Épica:** EP-07: Panel administrativo y reportes
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero ver un panel con indicadores generales (reservas totales, pendientes, confirmadas, habitaciones disponibles), para monitorear el estado del sistema en tiempo real.
- **Prioridad MoSCoW:** Must
- **Story Points:** 3
- **Precondiciones:** El usuario está autenticado como `ADMIN`.
- **Flujo principal:**
  1. El administrador ingresa al Dashboard administrativo.
  2. El sistema consulta los agregados actualizados en PostgreSQL.
  3. Presenta tarjetas de métricas y resumen rápido de reservas pendientes por atender.
- **Flujos alternativos:**
  - *2a. Base de datos sin reservas:* Las métricas muestran `0` de forma clara sin errores.
- **Criterios de aceptación:**
  - **Given** 5 reservas pendientes y 10 confirmadas en BD, **When** el administrador abre el panel, **Then** los contadores reflejan exactamente 5 pendientes y 10 confirmadas.
- **Dependencias:** HU-006, HU-009, HU-017.
- **Requisitos funcionales relacionados:** RF-032.

### HU-026: Generación de reportes de ocupación por periodo y hotel
- **ID:** HU-026
- **Nombre:** Generación de reportes de ocupación por periodo y hotel
- **Épica:** EP-07: Panel administrativo y reportes
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero generar reportes de ocupación e ingresos estimados por rango de fechas y por hotel, para analizar el desempeño de cada sede.
- **Prioridad MoSCoW:** Should
- **Story Points:** 5
- **Precondiciones:** El usuario es `ADMIN` y selecciona un rango de fechas válido.
- **Flujo principal:**
  1. El administrador abre la vista de Reportes.
  2. Selecciona fecha inicio, fecha fin y opcionalmente un hotel.
  3. El sistema calcula total de reservas confirmadas/completadas, noches reservadas, porcentaje de ocupación e ingresos estimados.
- **Flujos alternativos:**
  - *2a. Fecha fin anterior a fecha inicio:* Muestra mensaje de validación.
- **Criterios de aceptación:**
  - **Given** un periodo válido y un hotel seleccionado, **When** el administrador genera el reporte, **Then** visualiza los indicadores calculados únicamente sobre reservas `CONFIRMADA` y `COMPLETADA` de ese hotel en el periodo.
- **Dependencias:** HU-025.
- **Requisitos funcionales relacionados:** RF-033.

---

## EP-08: Notificaciones

### HU-027: Consulta y lectura de notificaciones internas
- **ID:** HU-027
- **Nombre:** Consulta y lectura de notificaciones internas
- **Épica:** EP-08: Notificaciones
- **Actor:** Cliente
- **Descripción:** Como cliente, quiero ver mis notificaciones internas cuando mis reservas se crean, confirman, modifican o cancelan, y marcarlas como leídas, para estar informado en todo momento.
- **Prioridad MoSCoW:** Should
- **Story Points:** 3
- **Precondiciones:** El cliente está autenticado y existen eventos de reserva asociados a su cuenta.
- **Flujo principal:**
  1. El cliente abre la campana o sección de notificaciones.
  2. El sistema lista sus notificaciones ordenadas de más reciente a más antigua, diferenciando leídas y no leídas.
  3. El cliente marca una notificación como leída.
- **Flujos alternativos:**
  - *2a. Sin notificaciones:* Muestra mensaje "No tienes notificaciones pendientes".
- **Criterios de aceptación:**
  - **Given** una notificación generada al confirmar una reserva, **When** el cliente la marca como leída, **Then** su estado cambia a leída y disminuye el contador de pendientes.
- **Dependencias:** HU-017.
- **Requisitos funcionales relacionados:** RF-034, RF-035.

### HU-028: Recordatorios internos de próximas reservas
- **ID:** HU-028
- **Nombre:** Recordatorios internos de próximas reservas
- **Épica:** EP-08: Notificaciones
- **Actor:** Cliente / Sistema
- **Descripción:** Como cliente con una reserva confirmada próxima a iniciar, quiero recibir un recordatorio interno antes de mi check-in, para no olvidar la fecha y detalles de mi llegada.
- **Prioridad MoSCoW:** Could
- **Story Points:** 2
- **Precondiciones:** Existe una reserva `CONFIRMADA` cuya fecha de entrada está dentro de las próximas 48 horas.
- **Flujo principal:**
  1. Al consultar el cliente sus notificaciones o panel de reservas, el sistema verifica si tiene reservas `CONFIRMADA` próximas (≤ 48 h).
  2. Si no se ha generado recordatorio para esa reserva, registra una notificación interna de tipo `RECORDATORIO`.
  3. La muestra destacada en la bandeja del cliente.
- **Flujos alternativos:**
  - *2a. Ya existe recordatorio previo para esa reserva:* No se duplica el mensaje.
- **Criterios de aceptación:**
  - **Given** una reserva `CONFIRMADA` con entrada dentro de 24 horas, **When** el cliente consulta sus notificaciones, **Then** visualiza un único recordatorio con el código de reserva y hotel.
- **Dependencias:** HU-023, HU-027.
- **Requisitos funcionales relacionados:** RF-036.

### HU-029: Visualización de calendario de disponibilidad y comprobante de reserva
- **ID:** HU-029
- **Nombre:** Visualización de calendario de disponibilidad y comprobante de reserva
- **Épica:** EP-04: Búsqueda y consulta / EP-05: Gestión de reservas
- **Actor:** Visitante / Cliente
- **Descripción:** Como cliente, quiero visualizar un calendario de días disponibles/ocupados por habitación y obtener un comprobante claro e imprimible al confirmar mi reserva, para elegir fechas sin errores y conservar respaldo de mi solicitud.
- **Prioridad MoSCoW:** Must (MVP)
- **Story Points:** 3
- **Precondiciones:** La habitación existe y está en estado `DISPONIBLE`.
- **Flujo principal:**
  1. El usuario consulta el detalle de un hotel o el formulario de reserva.
  2. El sistema muestra un calendario visual de los próximos 14 días marcando días libres y ocupados.
  3. Al crear la reserva, el sistema genera el comprobante con código único, hotel, habitación, fechas, huéspedes y total, con opción de impresión.
- **Flujos alternativos:**
  - *2a. Todos los días ocupados:* El calendario muestra todos los bloques marcados como ocupados.
- **Criterios de aceptación:**
  - **Given** una habitación con una reserva `CONFIRMADA` del día 3 al 5, **When** el cliente consulta el calendario, **Then** los días 3 y 4 aparecen marcados como ocupados y los demás como libres.
  - **Given** una reserva recién creada, **When** el sistema muestra la confirmación, **Then** presenta el comprobante completo e imprimible sin requerir QR de validación real.
- **Dependencias:** HU-014, HU-017.
- **Requisitos funcionales relacionados:** RF-037, RF-038.

### HU-030: Calendario básico de ocupación e indicadores en panel administrativo
- **ID:** HU-030
- **Nombre:** Calendario básico de ocupación e indicadores en panel administrativo
- **Épica:** EP-07: Panel administrativo y reportes
- **Actor:** Administrador
- **Descripción:** Como administrador, quiero visualizar un calendario básico de ocupación de 7 días por habitación e indicadores estadísticos por estado y hotel, para supervisar rápidamente la demanda operativa.
- **Prioridad MoSCoW:** Should (MVP)
- **Story Points:** 2
- **Precondiciones:** El usuario está autenticado con rol `ADMIN`.
- **Flujo principal:**
  1. El administrador ingresa al panel administrativo.
  2. El sistema muestra la distribución de reservas por estado, por hotel y el porcentaje de ocupación próximo.
  3. Muestra la matriz de habitaciones vs. los próximos 7 días (`Libre` / `Ocup.`).
- **Flujos alternativos:**
  - *2a. Sin reservas registradas:* Los indicadores muestran `0` y todas las habitaciones disponibles aparecen como `Libre`.
- **Criterios de aceptación:**
  - **Given** habitaciones activas y reservas vigentes, **When** el administrador abre el dashboard, **Then** visualiza los porcentajes y el calendario de 7 días coherentes con la base de datos.
- **Dependencias:** HU-025.
- **Requisitos funcionales relacionados:** RF-039, RF-040.

---

## Backlog de Versión Futura (Fuera del MVP — Sprints posteriores)

| ID | Funcionalidad | Actor | Versión objetivo | Motivo de exclusión del MVP |
| :--- | :--- | :--- | :--- | :--- |
| **HU-FUT-01** | Mapa interactivo de hoteles | Visitante / Cliente | Versión 2.0 | Requiere coordenadas geográficas y dependencia externa de mapas. |
| **HU-FUT-02** | Lista de hoteles favoritos | Cliente | Versión 2.0 | Requiere tabla `favoritos` y endpoints adicionales no esenciales para reservar. |
| **HU-FUT-03** | Comparador de hasta 3 hoteles | Visitante / Cliente | Versión 2.0 | Mejora secundaria de exploración. |
| **HU-FUT-04** | Código QR de validación en recepción | Cliente / Admin | Versión 2.0 | Requiere validación criptográfica y endpoint de escaneo. |
| **HU-FUT-05** | Centro avanzado de alertas administrativas | Administrador | Versión 2.0 | El MVP ya cubre conteo de pendientes y notificaciones internas al cliente. |
| **HU-FUT-06** | Historial detallado de auditoría administrativa | Administrador | Versión 2.0 | Exige tabla de auditoría e interceptores transversales. |
