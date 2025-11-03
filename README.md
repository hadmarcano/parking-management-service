# 🅿️ Parking Management Service

Microservicio de gestión de estacionamientos desarrollado con NestJS, TypeScript y PostgreSQL usando Arquitectura Hexagonal.

## 🏗️ Arquitectura

Este proyecto implementa **Arquitectura Hexagonal** (Ports & Adapters) para mantener el código limpio, desacoplado y fácilmente testeable.

```
src/
├── config/                    # Configuraciones de la aplicación
├── modules/
│   ├── parking/
│   │   ├── domain/           # Capa de Dominio (Entidades, Interfaces)
│   │   ├── application/      # Capa de Aplicación (Casos de Uso, DTOs)
│   │   └── infrastructure/   # Capa de Infraestructura (Repos, Controllers)
│   ├── floor/
│   └── slot/
├── shared/                   # Código compartido entre módulos
├── app.module.ts
└── main.ts
```

## 📋 Prerrequisitos

- Node.js >= 18.x
- PostgreSQL >= 14.x
- npm o yarn

## 🚀 Instalación

### 1. Clonar o descargar el proyecto

```bash
cd parking-management-service
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copiar el archivo `.env.example` a `.env` y configurar las credenciales de tu base de datos PostgreSQL:

```bash
cp .env.example .env
```

Editar `.env`:

```env
NODE_ENV=development
PORT=3000
API_VERSION=v2

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_DATABASE=parking_management
DB_SCHEMA=assigned_slots
DB_SYNCHRONIZE=false
DB_LOGGING=true
```

### 4. Crear el schema en PostgreSQL

Conectarse a PostgreSQL y ejecutar:

```sql
CREATE DATABASE parking_management;

\c parking_management

CREATE SCHEMA assigned_slots;
```

### 5. Ejecutar el proyecto

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

El servidor estará disponible en: `http://localhost:3000`

## 📊 Modelo de Datos

```
PARKING_MAPS (1) ──┬── (N) FLOORS (1) ──── (N) SLOTS
                   │
                   └────────── (N) SLOTS
```

### Entidades:

- **PARKING_MAPS**: Mapas de estacionamiento
- **FLOORS**: Pisos dentro de un estacionamiento
- **SLOTS**: Espacios de estacionamiento individuales

## 📘 API Endpoints

### 🅿️ Parking Management

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET    | `/api/v2/parking-management/all` | Obtener todos los estacionamientos con sus pisos |
| GET    | `/api/v2/parking-management/:id` | Obtener un estacionamiento por ID |
| POST   | `/api/v2/parking-management` | Crear un nuevo estacionamiento |
| PUT    | `/api/v2/parking-management/:id` | Actualizar un estacionamiento |
| DELETE | `/api/v2/parking-management/:id` | Eliminar un estacionamiento |

### 🧱 Floor Management

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET    | `/api/v2/parking-management/:parkingId/floors/:floorId` | Obtener un piso por ID |
| POST   | `/api/v2/parking-management/:parkingId/floors` | Crear un piso |
| PUT    | `/api/v2/parking-management/:parkingId/floors/:floorId` | Actualizar un piso |
| DELETE | `/api/v2/parking-management/:parkingId/floors/:floorId` | Eliminar un piso |

### 🟩 Slot Management

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET    | `/api/v2/slots-assigned/all` | Obtener todos los slots |
| GET    | `/api/v2/slots-assigned/parking/:parkingId` | Obtener slots por estacionamiento |
| GET    | `/api/v2/slots-assigned/:id` | Obtener un slot por ID |
| POST   | `/api/v2/slots-assigned` | Crear un slot |
| POST   | `/api/v2/slots-assigned/bulk` | Crear slots en lote |
| PUT    | `/api/v2/slots-assigned/:id` | Actualizar un slot |
| PATCH  | `/api/v2/slots-assigned/:id/status` | Actualizar estado de slot |
| DELETE | `/api/v2/slots-assigned/:id` | Eliminar un slot |
| GET    | `/api/v2/slots-assigned/statistics/:parkingId` | Obtener estadísticas |

### 🧩 Slot Management por Piso

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET    | `/api/v2/parking-management/:parkingId/floors/:floorId/slots` | Obtener slots de un piso |
| GET    | `/api/v2/parking-management/:parkingId/floors/:floorId/slots/:slotId` | Obtener slot específico |
| POST   | `/api/v2/parking-management/:parkingId/floors/:floorId/slots` | Crear slot en piso |
| PUT    | `/api/v2/parking-management/:parkingId/floors/:floorId/slots/:slotId` | Actualizar slot |
| DELETE | `/api/v2/parking-management/:parkingId/floors/:floorId/slots/:slotId` | Eliminar slot |

## 📝 Ejemplos de Uso

### Crear un Estacionamiento

```bash
curl -X POST http://localhost:3000/api/v2/parking-management \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Estacionamiento Central",
    "address": "Av. Principal 123",
    "totalFloors": 3,
    "status": "ACTIVE"
  }'
```

### Crear un Piso

```bash
curl -X POST http://localhost:3000/api/v2/parking-management/{parkingId}/floors \
  -H "Content-Type: application/json" \
  -d '{
    "floorNumber": 1,
    "floorName": "Piso 1",
    "totalSlots": 50,
    "status": "ACTIVE"
  }'
```

### Crear un Slot

```bash
curl -X POST http://localhost:3000/api/v2/slots-assigned \
  -H "Content-Type: application/json" \
  -d '{
    "floorId": "uuid-del-piso",
    "parkingMapId": "uuid-del-parking",
    "slotNumber": "A-01",
    "slotName": "Espacio A-01",
    "size": "MEDIUM",
    "type": "STANDARD",
    "status": "AVAILABLE",
    "positionX": 10.5,
    "positionY": 20.3,
    "width": 2.5,
    "height": 5.0,
    "rotation": 0
  }'
```

### Obtener Estadísticas

```bash
curl -X GET http://localhost:3000/api/v2/slots-assigned/statistics/{parkingId}
```

Respuesta:
```json
{
  "success": true,
  "data": {
    "parkingMapId": "uuid",
    "totalSlots": 150,
    "available": 120,
    "occupied": 25,
    "reserved": 5,
    "maintenance": 0,
    "outOfService": 0,
    "bySize": {
      "small": 30,
      "medium": 100,
      "large": 20
    },
    "byType": {
      "standard": 140,
      "disabled": 5,
      "electric": 3,
      "motorcycle": 2
    }
  }
}
```

## 🎯 Enums

### ParkingMapStatus
- `ACTIVE`
- `INACTIVE`
- `MAINTENANCE`

### FloorStatus
- `ACTIVE`
- `INACTIVE`
- `MAINTENANCE`

### SlotSize
- `SMALL`
- `MEDIUM`
- `LARGE`

### SlotType
- `STANDARD`
- `DISABLED`
- `ELECTRIC`
- `MOTORCYCLE`

### SlotStatus
- `AVAILABLE`
- `OCCUPIED`
- `RESERVED`
- `MAINTENANCE`
- `OUT_OF_SERVICE`

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Cobertura
npm run test:cov
```

## 🛠️ Tecnologías

- **NestJS** - Framework de Node.js
- **TypeScript** - Lenguaje de programación
- **TypeORM** - ORM para TypeScript
- **PostgreSQL** - Base de datos
- **Class Validator** - Validación de DTOs
- **Class Transformer** - Transformación de objetos

## 📦 Scripts Disponibles

```bash
npm run start          # Iniciar aplicación
npm run start:dev      # Modo desarrollo con watch
npm run start:debug    # Modo debug
npm run start:prod     # Modo producción
npm run build          # Compilar proyecto
npm run lint           # Ejecutar linter
npm run format         # Formatear código
```

## 🏛️ Principios de Arquitectura Hexagonal

### Capas:

1. **Dominio** (domain/)
   - Entidades: Modelos de negocio
   - Repositorios: Interfaces (contratos)
   - Value Objects: Objetos de valor

2. **Aplicación** (application/)
   - Use Cases: Lógica de aplicación
   - DTOs: Objetos de transferencia de datos

3. **Infraestructura** (infrastructure/)
   - Repositorios: Implementaciones concretas
   - Controllers: Puntos de entrada HTTP
   - Adaptadores externos

### Beneficios:

✅ **Independencia de frameworks**: El dominio no depende de NestJS
✅ **Testeable**: Fácil de crear tests unitarios
✅ **Flexible**: Fácil cambiar implementaciones
✅ **Mantenible**: Código organizado y limpio

## 🔐 Validaciones

El proyecto utiliza `class-validator` para validar todos los DTOs de entrada:

- Validación de tipos de datos
- Validación de formatos (UUID, emails, etc.)
- Validación de longitudes máximas
- Validación de valores mínimos
- Validación de enums

## 🚨 Manejo de Errores

Todas las respuestas siguen el mismo formato:

**Éxito:**
```json
{
  "success": true,
  "data": {...},
  "message": "Operation successful"
}
```

**Error:**
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Resource not found",
  "errors": null,
  "timestamp": "2025-01-20T10:30:00.000Z"
}
```

## 📄 Licencia

MIT

## 👨‍💻 Autor

Desarrollador Fullstack Senior

---

## 🚀 Próximos Pasos

1. Ejecutar `npm install` para instalar las dependencias
2. Configurar el archivo `.env` con tus credenciales de PostgreSQL
3. Crear la base de datos y el schema en PostgreSQL
4. Ejecutar `npm run start:dev` para iniciar el servidor
5. Probar los endpoints usando Postman o curl

¡Listo para usar! 🎉
