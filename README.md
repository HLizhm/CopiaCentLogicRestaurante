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
```