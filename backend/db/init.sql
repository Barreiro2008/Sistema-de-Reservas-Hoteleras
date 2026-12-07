-- Esquema inicial PostgreSQL — Sistema de Reservas Hoteleras (Sprint 2)
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE IF NOT EXISTS roles (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE CHECK (nombre IN ('CLIENTE', 'ADMIN')),
    descripcion TEXT
);

CREATE TABLE IF NOT EXISTS usuarios (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    rol_id BIGINT NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
    nombre_completo TEXT NOT NULL CHECK (length(nombre_completo) >= 3),
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    telefono TEXT NOT NULL,
    documento_identidad TEXT NOT NULL UNIQUE,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS hoteles (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre TEXT NOT NULL,
    descripcion TEXT NOT NULL,
    direccion TEXT NOT NULL,
    ciudad TEXT NOT NULL,
    pais TEXT NOT NULL,
    telefono TEXT NOT NULL,
    email_contacto TEXT NOT NULL,
    imagen_url TEXT,
    servicios TEXT,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tipos_habitacion (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE,
    descripcion TEXT
);

CREATE TABLE IF NOT EXISTS habitaciones (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    hotel_id BIGINT NOT NULL REFERENCES hoteles(id) ON DELETE RESTRICT,
    tipo_habitacion_id BIGINT NOT NULL REFERENCES tipos_habitacion(id) ON DELETE RESTRICT,
    codigo TEXT NOT NULL,
    capacidad_maxima INTEGER NOT NULL CHECK (capacidad_maxima >= 1),
    numero_camas INTEGER NOT NULL CHECK (numero_camas >= 1),
    precio_por_noche NUMERIC(12,2) NOT NULL CHECK (precio_por_noche > 0),
    descripcion TEXT,
    servicios TEXT,
    estado TEXT NOT NULL CHECK (estado IN ('DISPONIBLE', 'MANTENIMIENTO', 'INACTIVA')),
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_habitacion_hotel_codigo UNIQUE (hotel_id, codigo)
);

CREATE TABLE IF NOT EXISTS reservas (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    codigo_reserva TEXT NOT NULL UNIQUE,
    usuario_id BIGINT NOT NULL REFERENCES usuarios(id) ON DELETE RESTRICT,
    habitacion_id BIGINT NOT NULL REFERENCES habitaciones(id) ON DELETE RESTRICT,
    fecha_entrada DATE NOT NULL,
    fecha_salida DATE NOT NULL CHECK (fecha_salida > fecha_entrada),
    numero_huespedes INTEGER NOT NULL CHECK (numero_huespedes >= 1),
    cantidad_noches INTEGER NOT NULL CHECK (cantidad_noches >= 1),
    precio_noche_aplicado NUMERIC(12,2) NOT NULL CHECK (precio_noche_aplicado > 0),
    precio_total NUMERIC(12,2) NOT NULL CHECK (precio_total > 0),
    estado TEXT NOT NULL CHECK (estado IN ('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'COMPLETADA')),
    observaciones TEXT,
    motivo_cancelacion TEXT,
    cancelada_en TIMESTAMPTZ,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT ex_reservas_sin_solapamiento EXCLUDE USING gist (
        habitacion_id WITH =,
        daterange(fecha_entrada, fecha_salida, '[)') WITH &&
    ) WHERE (estado IN ('PENDIENTE', 'CONFIRMADA'))
);

CREATE TABLE IF NOT EXISTS notificaciones (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    usuario_id BIGINT NOT NULL REFERENCES usuarios(id) ON DELETE RESTRICT,
    reserva_id BIGINT REFERENCES reservas(id) ON DELETE RESTRICT,
    tipo TEXT NOT NULL CHECK (tipo IN ('CREACION', 'CONFIRMACION', 'MODIFICACION', 'CANCELACION', 'RECORDATORIO')),
    titulo TEXT NOT NULL,
    mensaje TEXT NOT NULL,
    leida BOOLEAN NOT NULL DEFAULT FALSE,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_hoteles_ciudad_activo ON hoteles (ciudad, activo);
CREATE INDEX IF NOT EXISTS idx_habitaciones_hotel_estado ON habitaciones (hotel_id, estado);
CREATE INDEX IF NOT EXISTS idx_reservas_usuario_estado ON reservas (usuario_id, estado);

-- Datos semilla iniciales
INSERT INTO roles (nombre, descripcion) VALUES
('CLIENTE', 'Usuario cliente con permisos para buscar y gestionar sus reservas'),
('ADMIN', 'Administrador con acceso completo de gestión operativa')
ON CONFLICT (nombre) DO NOTHING;

INSERT INTO tipos_habitacion (nombre, descripcion) VALUES
('Estándar', 'Habitación confortable para 1 o 2 personas'),
('Doble', 'Habitación amplia con dos camas'),
('Suite', 'Habitación superior con sala de estar'),
('Familiar', 'Habitación con capacidad para grupos familiares')
ON CONFLICT (nombre) DO NOTHING;

INSERT INTO hoteles (nombre, descripcion, direccion, ciudad, pais, telefono, email_contacto, imagen_url, servicios, activo) VALUES
('Hotel Muralla Real', 'Alojamiento colonial renovado en el centro amurallado.', 'Calle del Arsenal #8-45', 'Cartagena', 'Colombia', '+57 605 664 1200', 'contacto@murallareal.demo', 'assets/images/hotel-cartagena.jpg', 'Wi-Fi, Piscina, Desayuno incluido', TRUE),
('Ecohotel Senderos del Magdalena', 'Punto de partida ideal para explorar el Desierto de la Tatacoa y Rivera.', 'Km 4 vía Rivera', 'Neiva', 'Colombia', '+57 608 871 3340', 'reservas@senderosdelhuila.demo', 'assets/images/hero-hotel.jpg', 'Wi-Fi, Piscina, Parqueadero', TRUE);

INSERT INTO habitaciones (hotel_id, tipo_habitacion_id, codigo, capacidad_maxima, numero_camas, precio_por_noche, descripcion, servicios, estado) VALUES
(1, 1, '101', 2, 1, 240000.00, 'Habitación estándar luminosa con baño privado', 'Wi-Fi, Aire acondicionado, TV', 'DISPONIBLE'),
(1, 3, '204', 4, 2, 420000.00, 'Suite amplia con balcón al patio central', 'Wi-Fi, Balcón, Minibar', 'DISPONIBLE'),
(2, 3, 'C-01', 3, 2, 290000.00, 'Cabaña privada rodeada de naturaleza en el Huila', 'Wi-Fi, Terraza, Aire acondicionado', 'DISPONIBLE');
