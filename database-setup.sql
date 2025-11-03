-- Script SQL para crear las tablas en PostgreSQL
-- Schema: assigned_slots

-- Conectarse a la base de datos
-- \c parking_management

-- Crear el schema si no existe
CREATE SCHEMA IF NOT EXISTS assigned_slots;

-- Establecer el schema por defecto
SET search_path TO assigned_slots;

-- Tabla: parking_maps
CREATE TABLE IF NOT EXISTS parking_maps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    total_floors INTEGER NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE', 'MAINTENANCE')),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: floors
CREATE TABLE IF NOT EXISTS floors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parking_map_id UUID NOT NULL,
    floor_number INTEGER NOT NULL,
    floor_name VARCHAR(255) NOT NULL,
    total_slots INTEGER NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'INACTIVE', 'MAINTENANCE')),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parking_map_id) REFERENCES parking_maps(id) ON DELETE CASCADE
);

-- Tabla: slots
CREATE TABLE IF NOT EXISTS slots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    floor_id UUID NOT NULL,
    parking_map_id UUID NOT NULL,
    slot_number VARCHAR(50) NOT NULL,
    slot_name VARCHAR(255) NOT NULL,
    size VARCHAR(50) NOT NULL DEFAULT 'MEDIUM' CHECK (size IN ('SMALL', 'MEDIUM', 'LARGE')),
    type VARCHAR(50) NOT NULL DEFAULT 'STANDARD' CHECK (type IN ('STANDARD', 'DISABLED', 'ELECTRIC', 'MOTORCYCLE')),
    status VARCHAR(50) NOT NULL DEFAULT 'AVAILABLE' CHECK (status IN ('AVAILABLE', 'OCCUPIED', 'RESERVED', 'MAINTENANCE', 'OUT_OF_SERVICE')),
    position_x DECIMAL(10, 2) NOT NULL,
    position_y DECIMAL(10, 2) NOT NULL,
    width DECIMAL(10, 2) NOT NULL,
    height DECIMAL(10, 2) NOT NULL,
    rotation DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (floor_id) REFERENCES floors(id) ON DELETE CASCADE,
    FOREIGN KEY (parking_map_id) REFERENCES parking_maps(id) ON DELETE CASCADE
);

-- Índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_floors_parking_map_id ON floors(parking_map_id);
CREATE INDEX IF NOT EXISTS idx_slots_floor_id ON slots(floor_id);
CREATE INDEX IF NOT EXISTS idx_slots_parking_map_id ON slots(parking_map_id);
CREATE INDEX IF NOT EXISTS idx_slots_status ON slots(status);

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_parking_maps_updated_at BEFORE UPDATE ON parking_maps
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_floors_updated_at BEFORE UPDATE ON floors
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_slots_updated_at BEFORE UPDATE ON slots
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Datos de ejemplo (opcional)
-- Insertar un estacionamiento de prueba
INSERT INTO parking_maps (name, address, total_floors, status) 
VALUES ('Estacionamiento Central', 'Av. Principal 123', 3, 'ACTIVE');

-- Obtener el ID del estacionamiento recién creado
DO $$
DECLARE
    parking_id UUID;
    floor_1_id UUID;
    floor_2_id UUID;
BEGIN
    -- Obtener el ID del parking
    SELECT id INTO parking_id FROM parking_maps WHERE name = 'Estacionamiento Central' LIMIT 1;
    
    -- Insertar pisos
    INSERT INTO floors (parking_map_id, floor_number, floor_name, total_slots, status)
    VALUES (parking_id, 1, 'Piso 1', 50, 'ACTIVE')
    RETURNING id INTO floor_1_id;
    
    INSERT INTO floors (parking_map_id, floor_number, floor_name, total_slots, status)
    VALUES (parking_id, 2, 'Piso 2', 50, 'ACTIVE')
    RETURNING id INTO floor_2_id;
    
    -- Insertar algunos slots de ejemplo en el piso 1
    INSERT INTO slots (floor_id, parking_map_id, slot_number, slot_name, size, type, status, position_x, position_y, width, height, rotation)
    VALUES 
        (floor_1_id, parking_id, 'A-01', 'Espacio A-01', 'MEDIUM', 'STANDARD', 'AVAILABLE', 10.0, 20.0, 2.5, 5.0, 0),
        (floor_1_id, parking_id, 'A-02', 'Espacio A-02', 'MEDIUM', 'STANDARD', 'AVAILABLE', 13.0, 20.0, 2.5, 5.0, 0),
        (floor_1_id, parking_id, 'A-03', 'Espacio A-03', 'LARGE', 'DISABLED', 'AVAILABLE', 16.0, 20.0, 3.5, 5.0, 0),
        (floor_1_id, parking_id, 'B-01', 'Espacio B-01', 'SMALL', 'MOTORCYCLE', 'AVAILABLE', 10.0, 26.0, 1.5, 3.0, 0),
        (floor_1_id, parking_id, 'C-01', 'Espacio C-01', 'MEDIUM', 'ELECTRIC', 'AVAILABLE', 10.0, 30.0, 2.5, 5.0, 0);
END $$;

-- Consultas útiles
-- Ver todos los parkings con sus pisos
-- SELECT p.*, COUNT(f.id) as total_floors_created 
-- FROM parking_maps p 
-- LEFT JOIN floors f ON p.id = f.parking_map_id 
-- GROUP BY p.id;

-- Ver estadísticas de slots por parking
-- SELECT 
--     p.name,
--     COUNT(s.id) as total_slots,
--     SUM(CASE WHEN s.status = 'AVAILABLE' THEN 1 ELSE 0 END) as available,
--     SUM(CASE WHEN s.status = 'OCCUPIED' THEN 1 ELSE 0 END) as occupied,
--     SUM(CASE WHEN s.status = 'RESERVED' THEN 1 ELSE 0 END) as reserved
-- FROM parking_maps p
-- LEFT JOIN slots s ON p.id = s.parking_map_id
-- GROUP BY p.id, p.name;
