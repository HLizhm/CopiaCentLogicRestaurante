# CentLogic Restaurant Management

Sistema de gestión de restaurantes con React y Node.js.

## Configuración de Puertos

Puedes personalizar los puertos editando el archivo `.env`:

```bash
# Puertos configurables
BACKEND_PORT=5000      # Puerto del API
FRONTEND_PORT=3000     # Puerto del frontend
MONGODB_PORT=27017     # Puerto de MongoDB
```

## Inicio Rápido

```bash
# Iniciar todo con Docker
docker-compose up -d

# Verificar que todo esté funcionando
docker-compose ps
```

**URLs (configurables via .env):**
- Frontend: http://localhost:${FRONTEND_PORT}
- Backend: http://localhost:${BACKEND_PORT}
- Estado de salud: http://localhost:${BACKEND_PORT}/health
- **API Docs**: http://localhost:${BACKEND_PORT}/api-docs (solo en desarrollo)

## Estructura del Proyecto

```
├── frontend/          # Aplicación React
├── backend/           # API Node.js
│   ├── controllers/   # Controladores HTTP
│   ├── services/      # Lógica de negocio
│   ├── repositories/  # Acceso a datos
│   ├── models/        # Esquemas MongoDB
│   └── routes/        # Rutas de la API
└── docker-compose.yml # Configuración Docker
```

## Stack Tecnológico

**Frontend:** React, Vite, CSS3  
**Backend:** Node.js, Express, MongoDB  
**Autenticación:** JWT, bcrypt  
**Seguridad:** Helmet, CORS, Rate Limiting  
**Documentación:** Swagger (aislado, solo desarrollo)

## Comandos Útiles

```bash
# Desarrollo
docker-compose up -d              # Iniciar servicios
docker-compose down               # Detener servicios
docker-compose logs -f backend    # Ver logs del backend
docker-compose exec backend sh    # Acceder al contenedor

# Base de datos
npm run seed                      # Cargar datos de prueba
npm run seed:destroy             # Limpiar base de datos

# Swagger en producción (opcional)
ENABLE_SWAGGER=true npm start    # Habilitar docs en producción
```

## Cuentas de Prueba

- **Gerente**: `manager@centlogic.com` / `password123`
- **Mesero**: `waiter@centlogic.com` / `password123`  
- **Cajero**: `cashier@centlogic.com` / `password123`

## Funcionalidades

- Gestión de mesas y reservas
- Manejo de órdenes en tiempo real
- Administración de menú
- Procesamiento de pagos
- Control de staff con roles
- Autenticación JWT
- **API REST documentada** (Swagger disponible en desarrollo)

## Desarrollo Local (sin Docker)

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend  
cd frontend
npm install
npm run dev
```

**Requisitos:** Node.js 18+, MongoDB 6.0+