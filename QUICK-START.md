# 🚀 Guía de Inicio Rápido

## Pasos para ejecutar el proyecto

### 1️⃣ Instalar dependencias

```bash
npm install
```

### 2️⃣ Configurar PostgreSQL

Asegúrate de tener PostgreSQL instalado y ejecutándose.

**Crear la base de datos y el schema:**

```sql
-- Conectarse a PostgreSQL
psql -U postgres

-- Crear la base de datos
CREATE DATABASE parking_management;

-- Conectarse a la base de datos
\c parking_management

-- Crear el schema
CREATE SCHEMA assigned_slots;
```

O ejecuta el script SQL incluido:

```bash
psql -U postgres -d parking_management -f database-setup.sql
```

### 3️⃣ Configurar variables de entorno

Edita el archivo `.env` con tus credenciales:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=TU_PASSWORD_AQUI
DB_DATABASE=parking_management
DB_SCHEMA=assigned_slots
```

### 4️⃣ Iniciar el servidor

```bash
# Modo desarrollo (con hot reload)
npm run start:dev
```

El servidor estará disponible en: **http://localhost:3000**

### 5️⃣ Probar los endpoints

#### Opción A: Usar Postman

1. Importar el archivo `postman-collection.json` en Postman
2. Configurar las variables de entorno en Postman
3. Ejecutar las peticiones

#### Opción B: Usar cURL

**Crear un estacionamiento:**

```bash
curl -X POST http://localhost:3000/api/v2/parking-management \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Estacionamiento Principal",
    "address": "Calle Principal 123",
    "totalFloors": 3,
    "status": "ACTIVE"
  }'
```

**Obtener todos los estacionamientos:**

```bash
curl http://localhost:3000/api/v2/parking-management/all
```

## 📝 Flujo de trabajo típico

### 1. Crear un estacionamiento

```bash
POST /api/v2/parking-management
```

Guarda el `id` del estacionamiento creado.

### 2. Crear pisos para el estacionamiento

```bash
POST /api/v2/parking-management/{parkingId}/floors
```

Guarda el `id` del piso creado.

### 3. Crear slots para el piso

**Opción A - Crear slot individual:**

```bash
POST /api/v2/slots-assigned
```

**Opción B - Crear múltiples slots:**

```bash
POST /api/v2/slots-assigned/bulk
```

### 4. Consultar slots

```bash
# Por estacionamiento
GET /api/v2/slots-assigned/parking/{parkingId}

# Por piso
GET /api/v2/parking-management/{parkingId}/floors/{floorId}/slots

# Estadísticas
GET /api/v2/slots-assigned/statistics/{parkingId}
```

### 5. Actualizar estado de un slot

```bash
PATCH /api/v2/slots-assigned/{slotId}/status
{
  "status": "OCCUPIED"
}
```

## 🎯 Valores permitidos para Enums

### Status de Parking/Floor:
- `ACTIVE`
- `INACTIVE`
- `MAINTENANCE`

### Tamaño de Slot (size):
- `SMALL` - Pequeño (motos)
- `MEDIUM` - Mediano (autos estándar)
- `LARGE` - Grande (SUVs, camionetas)

### Tipo de Slot (type):
- `STANDARD` - Estándar
- `DISABLED` - Para personas con discapacidad
- `ELECTRIC` - Con cargador eléctrico
- `MOTORCYCLE` - Para motocicletas

### Estado de Slot (status):
- `AVAILABLE` - Disponible
- `OCCUPIED` - Ocupado
- `RESERVED` - Reservado
- `MAINTENANCE` - En mantenimiento
- `OUT_OF_SERVICE` - Fuera de servicio

## 🔍 Verificar que todo funciona

### Método 1: Browser
Abre tu navegador en:
```
http://localhost:3000/api/v2/parking-management/all
```

### Método 2: cURL
```bash
curl http://localhost:3000/api/v2/parking-management/all
```

### Método 3: Postman
Importa la colección y ejecuta "Get All Parkings"

## 📊 Estructura de Respuestas

### Respuesta Exitosa:
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Respuesta de Error:
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Resource not found",
  "timestamp": "2025-01-20T10:30:00.000Z"
}
```

## 🛠️ Comandos útiles

```bash
# Iniciar en modo desarrollo
npm run start:dev

# Compilar el proyecto
npm run build

# Iniciar en modo producción
npm run start:prod

# Ejecutar tests
npm run test

# Ver logs en tiempo real
npm run start:dev -- --verbose

# Formatear código
npm run format

# Ejecutar linter
npm run lint
```

## ⚠️ Solución de problemas comunes

### Error: "Cannot connect to database"
- Verifica que PostgreSQL esté ejecutándose
- Verifica las credenciales en el archivo `.env`
- Verifica que la base de datos exista

### Error: "Schema does not exist"
- Ejecuta el script `database-setup.sql`
- O crea el schema manualmente: `CREATE SCHEMA assigned_slots;`

### Error: "Port 3000 already in use"
- Cambia el puerto en el archivo `.env`: `PORT=3001`
- O detén el proceso que está usando el puerto 3000

### Error al instalar dependencias
```bash
# Limpiar caché de npm
npm cache clean --force

# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 📚 Recursos adicionales

- [Documentación de NestJS](https://docs.nestjs.com/)
- [Documentación de TypeORM](https://typeorm.io/)
- [Documentación de PostgreSQL](https://www.postgresql.org/docs/)

## 💡 Próximos pasos

Una vez que tengas el proyecto funcionando:

1. Explora los diferentes endpoints
2. Crea tu propio estacionamiento con pisos y slots
3. Prueba las estadísticas
4. Modifica los estados de los slots
5. Experimenta con la creación masiva de slots

¡Disfruta desarrollando! 🎉
