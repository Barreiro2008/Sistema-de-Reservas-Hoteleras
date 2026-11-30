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
