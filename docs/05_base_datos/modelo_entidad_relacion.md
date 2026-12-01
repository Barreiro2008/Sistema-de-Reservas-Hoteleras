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
