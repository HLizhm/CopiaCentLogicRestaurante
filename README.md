# CentLogic Restaurant

Sistema de gestión de restaurantes con React y Node.js.

## 🚀 Inicio Rápido

```bash
docker-compose up -d
```

**URLs:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API Docs: http://localhost:5000/api-docs

## 📁 Estructura

```
├── frontend/          # React + Vite
├── backend/           # Node.js + Express + MongoDB
└── docker-compose.yml
```

## 🛠️ Stack

- **Frontend:** React, Vite, CSS3
- **Backend:** Node.js, Express, MongoDB, JWT
- **Documentación:** Swagger UI

## 👤 Usuarios de Prueba

- **Gerente:** `manager@centlogic.com` / `password123`
- **Mesero:** `waiter@centlogic.com` / `password123`
- **Cajero:** `cashier@centlogic.com` / `password123`

## 📋 Funcionalidades

✅ Gestión de mesas y órdenes  
✅ Menús personalizados con ingredientes  
✅ Procesamiento de pagos  
✅ Control de staff con roles  
✅ API REST completa  

## 🔧 Comandos

```bash
# Iniciar/detener
docker-compose up -d
docker-compose down

# Logs
docker-compose logs -f backend

# Datos de prueba
npm run seed
```

## ⚙️ Configuración

Edita `.env` para personalizar puertos:

```bash
BACKEND_PORT=5000
FRONTEND_PORT=3000
MONGODB_PORT=27017
PRINTER_API_KEY=devprinterkey
PRINTER_WS_PATH=/ws/printer

## 🖨️ Impresión en Tiempo Real

La API expone un WebSocket para trabajos de impresión (recibos, etc.).

- Endpoint WS (por defecto): `ws://localhost:5000/ws/printer?restaurantId=<ID>&key=<PRINTER_API_KEY>`
- Variables relevantes:
	- `PRINTER_WS_PATH` ruta del WebSocket (default `/ws/printer`).
	- `PRINTER_API_KEY` clave simple para autorizar el agente impresor.

### Flujo Básico
1. Se procesa un pago (`/api/v1/payments/process`).
2. Se crea un `PrintJob` con estado `pendiente`.
3. Si hay un cliente WS conectado para ese `restaurantId`, el trabajo se envía inmediatamente (`tipo: "imprimir"`).
4. El agente impresor imprime y responde `{ "tipo": "ack", "jobId": "..." }` para marcarlo como `impreso`.

### Ejemplo de Cliente (Node.js)
```js
import WebSocket from 'ws';
const restaurantId = 'RESTAURANT_ID';
const key = process.env.PRINTER_API_KEY || 'devprinterkey';
const ws = new WebSocket(`ws://localhost:5000/ws/printer?restaurantId=${restaurantId}&key=${key}`);

ws.on('message', raw => {
	const msg = JSON.parse(raw.toString());
	if (msg.tipo === 'imprimir') {
		console.log('Trabajo recibido:', msg.trabajo);
		// Aquí lógica ESC/POS / impresión real...
		ws.send(JSON.stringify({ tipo: 'ack', jobId: msg.trabajo._id }));
	}
});
```

### Escalamiento / Producción
- Asegura que el balanceador soporte WebSockets.
- Mantén `PRINTER_API_KEY` diferente por entorno.
- MongoDB centralizado permite a múltiples réplicas del backend compartir trabajos.
```