# 🐳 Guía Docker

## Ejecutar PostgreSQL con Docker

Este proyecto incluye un archivo `docker-compose.yml` que facilita la configuración de PostgreSQL y PgAdmin.

### Servicios incluidos:

- **PostgreSQL 15** - Base de datos
- **PgAdmin 4** - Interfaz web para administrar PostgreSQL

## 🚀 Inicio Rápido

### 1. Iniciar los servicios

```bash
docker-compose up -d
```

Esto iniciará:
- PostgreSQL en `localhost:5432`
- PgAdmin en `localhost:5050`

### 2. Acceder a PgAdmin

1. Abre tu navegador en: `http://localhost:5050`
2. Credenciales:
   - Email: `admin@admin.com`
   - Password: `admin`

### 3. Conectar PgAdmin a PostgreSQL

En PgAdmin:

1. Click derecho en "Servers" → "Register" → "Server"
2. Pestaña "General":
   - Name: `Parking Management`
3. Pestaña "Connection":
   - Host: `postgres` (nombre del servicio en docker-compose)
   - Port: `5432`
   - Database: `parking_management`
   - Username: `postgres`
   - Password: `postgres`
4. Click en "Save"

### 4. Verificar el schema

En PgAdmin, navega a:
```
Servers → Parking Management → Databases → parking_management → Schemas → assigned_slots
```

Deberías ver las tablas:
- `parking_maps`
- `floors`
- `slots`

## 📋 Comandos útiles

```bash
# Iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Ver logs de PostgreSQL solamente
docker-compose logs -f postgres

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (¡CUIDADO! Elimina todos los datos)
docker-compose down -v

# Reiniciar servicios
docker-compose restart

# Ver estado de los servicios
docker-compose ps

# Ejecutar comandos en el contenedor de PostgreSQL
docker-compose exec postgres psql -U postgres -d parking_management
```

## 🗄️ Acceso directo a PostgreSQL

### Desde la línea de comandos:

```bash
# Conectarse a PostgreSQL dentro del contenedor
docker-compose exec postgres psql -U postgres -d parking_management

# Una vez dentro, cambiar al schema
\c parking_management
SET search_path TO assigned_slots;

# Ver las tablas
\dt

# Salir
\q
```

### Ejecutar queries directamente:

```bash
docker-compose exec postgres psql -U postgres -d parking_management -c "SELECT * FROM assigned_slots.parking_maps;"
```

## 🔄 Reiniciar la base de datos

Si necesitas reiniciar desde cero:

```bash
# Detener y eliminar todo (incluidos los datos)
docker-compose down -v

# Iniciar de nuevo
docker-compose up -d

# Esperar unos segundos para que PostgreSQL inicie
sleep 5

# El script de inicialización se ejecutará automáticamente
```

## 📊 Backup y Restore

### Crear un backup:

```bash
docker-compose exec postgres pg_dump -U postgres parking_management > backup.sql
```

### Restaurar desde un backup:

```bash
docker-compose exec -T postgres psql -U postgres parking_management < backup.sql
```

## 🔍 Troubleshooting

### El contenedor no inicia:

```bash
# Ver logs detallados
docker-compose logs postgres

# Verificar que el puerto 5432 no esté en uso
netstat -an | grep 5432

# En Windows PowerShell
Get-NetTCPConnection -LocalPort 5432
```

### Limpiar todo y empezar de nuevo:

```bash
# Detener contenedores
docker-compose down

# Eliminar volúmenes
docker volume rm parking-management-service_postgres_data

# Eliminar imágenes (opcional)
docker-compose down --rmi all

# Iniciar de nuevo
docker-compose up -d
```

### El schema no se crea automáticamente:

```bash
# Ejecutar manualmente el script de inicialización
docker-compose exec postgres psql -U postgres -d parking_management -f /docker-entrypoint-initdb.d/init.sql
```

## 🌐 Variables de Entorno

Puedes personalizar las credenciales editando el archivo `docker-compose.yml`:

```yaml
environment:
  POSTGRES_USER: tu_usuario
  POSTGRES_PASSWORD: tu_password
  POSTGRES_DB: tu_base_de_datos
```

No olvides actualizar también el archivo `.env` del proyecto NestJS.

## 💾 Persistencia de Datos

Los datos de PostgreSQL se guardan en un volumen Docker llamado `postgres_data`. Esto significa que los datos persisten incluso si detienes o reinicias los contenedores.

Para eliminar permanentemente los datos:
```bash
docker-compose down -v
```

## 🔐 Seguridad

**⚠️ IMPORTANTE:** Las credenciales por defecto son solo para desarrollo local. En producción, cambia:

- Las contraseñas de PostgreSQL
- Las credenciales de PgAdmin
- Usa variables de entorno seguras
- No expongas los puertos innecesariamente

## 📝 Notas Adicionales

- El script `database-setup.sql` se ejecuta automáticamente cuando se crea el contenedor por primera vez
- PgAdmin guarda su configuración en un volumen, por lo que tus servidores registrados persisten entre reinicios
- Para desarrollo local, puedes usar tanto la conexión desde el host (`localhost:5432`) como desde otros contenedores (`postgres:5432`)

## 🚀 Workflow Recomendado

1. **Primera vez:**
   ```bash
   docker-compose up -d
   # Esperar a que PostgreSQL esté listo
   npm run start:dev
   ```

2. **Desarrollo diario:**
   ```bash
   # Los contenedores ya están corriendo
   npm run start:dev
   ```

3. **Al terminar el día:**
   ```bash
   # Opción 1: Dejar corriendo (recomendado)
   # No hacer nada
   
   # Opción 2: Detener (libera recursos)
   docker-compose stop
   
   # Opción 3: Detener y limpiar (mantiene los datos)
   docker-compose down
   ```

## 🎯 Próximos Pasos

Con Docker configurado:

1. ✅ PostgreSQL corriendo en `localhost:5432`
2. ✅ PgAdmin disponible en `localhost:5050`
3. ✅ Base de datos y schema creados automáticamente
4. ✅ Listo para ejecutar `npm run start:dev`

¡Disfruta desarrollando sin preocuparte por instalar PostgreSQL! 🎉
