# 🎯 Ejemplos de Uso Completos

Este documento contiene ejemplos prácticos de uso de todos los endpoints del microservicio.

## 📝 Escenario Completo: Crear un Estacionamiento Funcional

### Paso 1: Crear un Estacionamiento

**Request:**
```bash
curl -X POST http://localhost:3000/api/v2/parking-management \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Plaza Centro Comercial",
    "address": "Av. Libertador 450, Santiago",
    "totalFloors": 3,
    "status": "ACTIVE"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Plaza Centro Comercial",
    "address": "Av. Libertador 450, Santiago",
    "totalFloors": 3,
    "status": "ACTIVE",
    "createdAt": "2025-01-20T10:00:00.000Z",
    "updatedAt": "2025-01-20T10:00:00.000Z"
  },
  "message": "Parking map created successfully"
}
```

💾 **Guarda el ID:** `a1b2c3d4-e5f6-7890-abcd-ef1234567890`

---

### Paso 2: Crear Pisos

#### Crear 3 pisos para el estacionamiento

```bash
# Subterráneo
curl -X POST http://localhost:3000/api/v2/parking-management/a1b2c3d4-e5f6-7890-abcd-ef1234567890/floors \
  -H "Content-Type: application/json" \
  -d '{
    "floorNumber": -1,
    "floorName": "Subterráneo",
    "totalSlots": 80,
    "status": "ACTIVE"
  }'

# Planta Baja
curl -X POST http://localhost:3000/api/v2/parking-management/a1b2c3d4-e5f6-7890-abcd-ef1234567890/floors \
  -H "Content-Type: application/json" \
  -d '{
    "floorNumber": 0,
    "floorName": "Planta Baja",
    "totalSlots": 60,
    "status": "ACTIVE"
  }'

# Primer Piso
curl -X POST http://localhost:3000/api/v2/parking-management/a1b2c3d4-e5f6-7890-abcd-ef1234567890/floors \
  -H "Content-Type: application/json" \
  -d '{
    "floorNumber": 1,
    "floorName": "Primer Piso",
    "totalSlots": 60,
    "status": "ACTIVE"
  }'
```

---

### Paso 3: Crear Slots en Lote (Método Eficiente)

```bash
curl -X POST http://localhost:3000/api/v2/slots-assigned/bulk \
  -H "Content-Type: application/json" \
  -d '{
    "slots": [
      {
        "floorId": "{floorId}",
        "parkingMapId": "{parkingId}",
        "slotNumber": "A-01",
        "slotName": "Espacio A-01",
        "size": "MEDIUM",
        "type": "STANDARD",
        "status": "AVAILABLE",
        "positionX": 10.0,
        "positionY": 5.0,
        "width": 2.5,
        "height": 5.0,
        "rotation": 0
      },
      {
        "floorId": "{floorId}",
        "parkingMapId": "{parkingId}",
        "slotNumber": "A-02",
        "slotName": "Espacio A-02",
        "size": "MEDIUM",
        "type": "STANDARD",
        "status": "AVAILABLE",
        "positionX": 13.0,
        "positionY": 5.0,
        "width": 2.5,
        "height": 5.0,
        "rotation": 0
      },
      {
        "floorId": "{floorId}",
        "parkingMapId": "{parkingId}",
        "slotNumber": "D-01",
        "slotName": "Discapacitados 01",
        "size": "LARGE",
        "type": "DISABLED",
        "status": "AVAILABLE",
        "positionX": 16.0,
        "positionY": 5.0,
        "width": 3.5,
        "height": 5.5,
        "rotation": 0
      },
      {
        "floorId": "{floorId}",
        "parkingMapId": "{parkingId}",
        "slotNumber": "E-01",
        "slotName": "Cargador Eléctrico 01",
        "size": "MEDIUM",
        "type": "ELECTRIC",
        "status": "AVAILABLE",
        "positionX": 20.0,
        "positionY": 5.0,
        "width": 2.5,
        "height": 5.0,
        "rotation": 0
      },
      {
        "floorId": "{floorId}",
        "parkingMapId": "{parkingId}",
        "slotNumber": "M-01",
        "slotName": "Motocicleta 01",
        "size": "SMALL",
        "type": "MOTORCYCLE",
        "status": "AVAILABLE",
        "positionX": 25.0,
        "positionY": 5.0,
        "width": 1.2,
        "height": 2.5,
        "rotation": 90
      }
    ]
  }'
```

---

## 🔍 Consultas y Lecturas

### Obtener Todos los Estacionamientos con sus Pisos

```bash
curl -X GET http://localhost:3000/api/v2/parking-management/all
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "name": "Plaza Centro Comercial",
      "address": "Av. Libertador 450, Santiago",
      "totalFloors": 3,
      "status": "ACTIVE",
      "createdAt": "2025-01-20T10:00:00.000Z",
      "updatedAt": "2025-01-20T10:00:00.000Z",
      "floors": [
        {
          "id": "floor-id-1",
          "floorNumber": -1,
          "floorName": "Subterráneo",
          "totalSlots": 80,
          "status": "ACTIVE"
        },
        {
          "id": "floor-id-2",
          "floorNumber": 0,
          "floorName": "Planta Baja",
          "totalSlots": 60,
          "status": "ACTIVE"
        }
      ]
    }
  ],
  "message": "Parking maps retrieved successfully"
}
```

### Obtener un Estacionamiento Específico con Toda su Información

```bash
curl -X GET http://localhost:3000/api/v2/parking-management/{parkingId}
```

### Obtener Todos los Slots de un Estacionamiento

```bash
curl -X GET http://localhost:3000/api/v2/slots-assigned/parking/{parkingId}
```

### Obtener Slots de un Piso Específico

```bash
curl -X GET http://localhost:3000/api/v2/parking-management/{parkingId}/floors/{floorId}/slots
```

### Obtener Estadísticas del Estacionamiento

```bash
curl -X GET http://localhost:3000/api/v2/slots-assigned/statistics/{parkingId}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "parkingMapId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "totalSlots": 200,
    "available": 150,
    "occupied": 40,
    "reserved": 8,
    "maintenance": 2,
    "outOfService": 0,
    "bySize": {
      "small": 20,
      "medium": 150,
      "large": 30
    },
    "byType": {
      "standard": 180,
      "disabled": 10,
      "electric": 8,
      "motorcycle": 2
    }
  },
  "message": "Statistics retrieved successfully"
}
```

---

## 🔄 Operaciones de Actualización

### Cambiar Estado de un Slot (Usuario Ocupa Espacio)

```bash
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "OCCUPIED"
  }'
```

### Cambiar Estado de un Slot (Usuario Libera Espacio)

```bash
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "AVAILABLE"
  }'
```

### Reservar un Espacio

```bash
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "RESERVED"
  }'
```

### Poner un Espacio en Mantenimiento

```bash
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "MAINTENANCE"
  }'
```

### Actualizar Información Completa de un Slot

```bash
curl -X PUT http://localhost:3000/api/v2/slots-assigned/{slotId} \
  -H "Content-Type: application/json" \
  -d '{
    "slotName": "Espacio VIP A-01",
    "size": "LARGE",
    "type": "ELECTRIC",
    "width": 3.0,
    "height": 6.0,
    "positionX": 12.5,
    "positionY": 8.0
  }'
```

### Actualizar un Estacionamiento

```bash
curl -X PUT http://localhost:3000/api/v2/parking-management/{parkingId} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Plaza Centro Comercial Premium",
    "address": "Av. Libertador 450, Santiago Centro",
    "status": "ACTIVE"
  }'
```

### Poner un Piso en Mantenimiento

```bash
curl -X PUT http://localhost:3000/api/v2/parking-management/{parkingId}/floors/{floorId} \
  -H "Content-Type: application/json" \
  -d '{
    "status": "MAINTENANCE"
  }'
```

---

## 🗑️ Operaciones de Eliminación

### Eliminar un Slot

```bash
curl -X DELETE http://localhost:3000/api/v2/slots-assigned/{slotId}
```

### Eliminar un Piso (y todos sus slots en cascada)

```bash
curl -X DELETE http://localhost:3000/api/v2/parking-management/{parkingId}/floors/{floorId}
```

### Eliminar un Estacionamiento Completo (y todos sus pisos y slots)

```bash
curl -X DELETE http://localhost:3000/api/v2/parking-management/{parkingId}
```

⚠️ **ADVERTENCIA:** Esta operación eliminará en cascada:
- El estacionamiento
- Todos sus pisos
- Todos los slots asociados

---

## 🎭 Casos de Uso Reales

### Caso 1: Sistema de Ocupación en Tiempo Real

**Escenario:** Un auto entra al estacionamiento y ocupa el espacio A-01

1. **Buscar espacio disponible:**
```bash
curl -X GET "http://localhost:3000/api/v2/slots-assigned/parking/{parkingId}"
```

2. **Cambiar estado a ocupado:**
```bash
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "OCCUPIED"}'
```

3. **Verificar estadísticas actualizadas:**
```bash
curl -X GET http://localhost:3000/api/v2/slots-assigned/statistics/{parkingId}
```

---

### Caso 2: Reserva Anticipada

**Escenario:** Usuario reserva un espacio antes de llegar

1. **Buscar espacios disponibles del tipo deseado:**
```bash
curl -X GET "http://localhost:3000/api/v2/slots-assigned/parking/{parkingId}"
# Filtrar en el cliente por status: "AVAILABLE" y type: "ELECTRIC"
```

2. **Reservar el espacio:**
```bash
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "RESERVED"}'
```

3. **Cuando el usuario llega, cambiar a ocupado:**
```bash
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "OCCUPIED"}'
```

4. **Cuando el usuario se va, liberar el espacio:**
```bash
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "AVAILABLE"}'
```

---

### Caso 3: Mantenimiento Programado

**Escenario:** Se requiere mantenimiento en el piso de planta baja

1. **Poner el piso en mantenimiento:**
```bash
curl -X PUT http://localhost:3000/api/v2/parking-management/{parkingId}/floors/{floorId} \
  -H "Content-Type: application/json" \
  -d '{"status": "MAINTENANCE"}'
```

2. **Poner todos los slots del piso en mantenimiento:**
```bash
# Obtener todos los slots del piso
curl -X GET http://localhost:3000/api/v2/parking-management/{parkingId}/floors/{floorId}/slots

# Para cada slot, actualizar su estado
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "MAINTENANCE"}'
```

3. **Después del mantenimiento, reactivar:**
```bash
curl -X PUT http://localhost:3000/api/v2/parking-management/{parkingId}/floors/{floorId} \
  -H "Content-Type: application/json" \
  -d '{"status": "ACTIVE"}'

# Reactivar cada slot
curl -X PATCH http://localhost:3000/api/v2/slots-assigned/{slotId}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "AVAILABLE"}'
```

---

### Caso 4: Dashboard de Administración

**Obtener toda la información para un dashboard:**

```bash
# 1. Información general del estacionamiento
curl -X GET http://localhost:3000/api/v2/parking-management/{parkingId}

# 2. Estadísticas en tiempo real
curl -X GET http://localhost:3000/api/v2/slots-assigned/statistics/{parkingId}

# 3. Todos los slots con su estado actual
curl -X GET http://localhost:3000/api/v2/slots-assigned/parking/{parkingId}
```

**Datos que podrías mostrar en el dashboard:**
- Ocupación total: 40/200 (20%)
- Espacios disponibles: 150
- Espacios ocupados: 40
- Espacios reservados: 8
- Espacios en mantenimiento: 2
- Distribución por tipo
- Distribución por tamaño
- Estado de cada piso

---

## 📊 Consultas Avanzadas

### Filtrar Slots por Estado (Lógica del Cliente)

Obtén todos los slots y filtra en tu aplicación:

```javascript
// Ejemplo en JavaScript
const response = await fetch('http://localhost:3000/api/v2/slots-assigned/all');
const data = await response.json();

// Filtrar solo disponibles
const availableSlots = data.data.filter(slot => slot.status === 'AVAILABLE');

// Filtrar slots eléctricos disponibles
const availableElectric = data.data.filter(
  slot => slot.status === 'AVAILABLE' && slot.type === 'ELECTRIC'
);

// Filtrar por piso
const floor1Slots = data.data.filter(slot => slot.floorId === 'floor-id-1');
```

---

## 🧪 Testing Completo

### Script de Testing Bash

```bash
#!/bin/bash

# Variables
BASE_URL="http://localhost:3000"
PARKING_ID=""
FLOOR_ID=""
SLOT_ID=""

echo "=== TESTING PARKING MANAGEMENT API ==="

# 1. Crear Estacionamiento
echo "\n1. Creando estacionamiento..."
RESPONSE=$(curl -s -X POST $BASE_URL/api/v2/parking-management \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Parking",
    "address": "Test Address 123",
    "totalFloors": 2,
    "status": "ACTIVE"
  }')
echo $RESPONSE
PARKING_ID=$(echo $RESPONSE | jq -r '.data.id')
echo "Parking ID: $PARKING_ID"

# 2. Crear Piso
echo "\n2. Creando piso..."
RESPONSE=$(curl -s -X POST $BASE_URL/api/v2/parking-management/$PARKING_ID/floors \
  -H "Content-Type: application/json" \
  -d '{
    "floorNumber": 1,
    "floorName": "Piso 1",
    "totalSlots": 10,
    "status": "ACTIVE"
  }')
echo $RESPONSE
FLOOR_ID=$(echo $RESPONSE | jq -r '.data.id')
echo "Floor ID: $FLOOR_ID"

# 3. Crear Slot
echo "\n3. Creando slot..."
RESPONSE=$(curl -s -X POST $BASE_URL/api/v2/slots-assigned \
  -H "Content-Type: application/json" \
  -d "{
    \"floorId\": \"$FLOOR_ID\",
    \"parkingMapId\": \"$PARKING_ID\",
    \"slotNumber\": \"A-01\",
    \"slotName\": \"Test Slot A-01\",
    \"size\": \"MEDIUM\",
    \"type\": \"STANDARD\",
    \"status\": \"AVAILABLE\",
    \"positionX\": 10.0,
    \"positionY\": 5.0,
    \"width\": 2.5,
    \"height\": 5.0,
    \"rotation\": 0
  }")
echo $RESPONSE
SLOT_ID=$(echo $RESPONSE | jq -r '.data.id')
echo "Slot ID: $SLOT_ID"

# 4. Obtener Estadísticas
echo "\n4. Obteniendo estadísticas..."
curl -s -X GET $BASE_URL/api/v2/slots-assigned/statistics/$PARKING_ID | jq '.'

# 5. Actualizar Estado del Slot
echo "\n5. Ocupando el slot..."
curl -s -X PATCH $BASE_URL/api/v2/slots-assigned/$SLOT_ID/status \
  -H "Content-Type: application/json" \
  -d '{"status": "OCCUPIED"}' | jq '.'

# 6. Ver Estadísticas Actualizadas
echo "\n6. Estadísticas después de ocupar el slot..."
curl -s -X GET $BASE_URL/api/v2/slots-assigned/statistics/$PARKING_ID | jq '.'

echo "\n=== TEST COMPLETADO ==="
```

---

## ✅ Validaciones y Errores

### Errores Comunes y Sus Soluciones

**Error 400 - Bad Request:**
```json
{
  "success": false,
  "statusCode": 400,
  "message": [
    "name should not be empty",
    "totalFloors must be a number conforming to the specified constraints"
  ],
  "timestamp": "2025-01-20T10:00:00.000Z"
}
```
**Solución:** Verifica que todos los campos requeridos estén presentes y tengan el tipo correcto.

**Error 404 - Not Found:**
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Parking map with ID xxx not found",
  "timestamp": "2025-01-20T10:00:00.000Z"
}
```
**Solución:** Verifica que el ID sea correcto y que el recurso exista.

---

## 🎉 ¡Listo para Usar!

Con estos ejemplos puedes:
- ✅ Crear un estacionamiento completo
- ✅ Gestionar pisos y slots
- ✅ Actualizar estados en tiempo real
- ✅ Obtener estadísticas
- ✅ Implementar casos de uso reales

**¡Explora y adapta estos ejemplos a tus necesidades!** 🚀
