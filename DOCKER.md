# 🐳 CentLogic Restaurant - Configuración Docker

## 🚀 Inicio Rápido

```bash
# Clonar el repositorio
git clone https://github.com/Neaxture/CentLogicRestaurant.git
cd CentLogicRestaurant

# Copiar configuración de ejemplo
cp .env.example .env

# Iniciar aplicación completa
npm start
```

## 📋 Comandos Disponibles

### Comandos Principales
```bash
npm start           # Iniciar aplicación (backend + frontend)
npm run start:dev   # Iniciar con agente de impresión para desarrollo
npm stop            # Detener todos los servicios
npm restart         # Reiniciar todos los servicios
npm run status      # Ver estado de contenedores
```

### Logs y Debugging
```bash
npm run logs            # Ver logs de todos los servicios
npm run logs:backend    # Ver logs del backend
npm run logs:frontend   # Ver logs del frontend
npm run logs:printer    # Ver logs del agente de impresión
```

### Mantenimiento
```bash
npm run build       # Construir todas las imágenes
npm run clean       # Limpiar contenedores no utilizados
npm run reset       # Resetear completamente (⚠️ elimina datos)
```

### Acceso a Contenedores
```bash
npm run shell:backend   # Acceder al shell del backend
npm run shell:frontend  # Acceder al shell del frontend
npm run mongo          # Conectar a MongoDB
```

## 🏗️ Arquitectura Docker

### Servicios Principales

| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| **frontend** | 3000 | React + Vite |
| **backend** | 5000 | Node.js + Express + WebSocket |
| **mongodb** | 27017 | Base de datos MongoDB |
| **printer-agent** | - | Agente de impresión (solo en dev) |

### Volúmenes
- `mongodb_data`: Datos persistentes de MongoDB
- `./backend:/app`: Hot reload del backend
- `./centlogic-restaurant-web:/app`: Hot reload del frontend
- `./printer-agent/logs:/app/logs`: Logs del agente de impresión

### Redes
- `centlogic-network`: Red interna para comunicación entre servicios

## 🔧 Configuración

### Variables de Entorno (.env)

```bash
# Puertos
FRONTEND_PORT=3000
BACKEND_PORT=5000
MONGODB_PORT=27017

# WebSocket
VITE_WS_URL=ws://localhost:5000

# Sistema de Impresión
PRINTER_API_KEY=devprinterkey123
RESTAURANT_ID=restaurant_demo_001

# Para agente local
CENTLOGIC_SERVER_URL=ws://localhost:5000
```

### Modos de Ejecución

#### 1. Desarrollo Normal
```bash
npm start
# Solo: frontend, backend, mongodb
```

#### 2. Desarrollo con Impresión
```bash
npm run start:dev
# Incluye: printer-agent para testing local
```

#### 3. Producción
```bash
docker-compose -f docker-compose.yml up -d
# Configuración optimizada para producción
```

## 🖨️ Sistema de Impresión

### Agente Local (Desarrollo)
- Incluido automáticamente en `start:dev`
- Simula impresora para testing
- Logs disponibles en `npm run logs:printer`

### Agente Productivo
```bash
# En la computadora del restaurante
cd printer-agent
npm install
npm run setup
npm run install-service
```

## 🔍 Health Checks

### URLs de Verificación
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/health
- Swagger Docs: http://localhost:5000/api-docs
- MongoDB: `npm run mongo`

### Verificar Estado
```bash
npm run status
# Muestra estado de todos los contenedores
```

## 🐛 Troubleshooting

### Contenedor No Inicia
```bash
npm run logs:backend  # Ver logs específicos
npm run logs:frontend
docker-compose ps     # Ver estado detallado
```

### Puerto Ocupado
```bash
# Cambiar puertos en .env
FRONTEND_PORT=4000
BACKEND_PORT=6000
```

### Reset Completo
```bash
npm run reset
# ⚠️ CUIDADO: Elimina todos los datos
```

### Memoria Insuficiente
```bash
npm run clean
# Limpia imágenes y contenedores no utilizados
```

## 🚀 Deployment

### Render.com
```bash
# El proyecto está configurado para Render
# Solo necesitas:
# 1. Conectar repositorio
# 2. Variables de entorno
# 3. Deploy automático
```

### Variables de Producción
```bash
DATABASE_URL=mongodb+srv://...
JWT_SECRET=super_secret_production_key
NODE_ENV=production
```

## 📱 URLs de la Aplicación

### Desarrollo
- 🌐 **Frontend**: http://localhost:3000
- 🔧 **Backend**: http://localhost:5000
- 📊 **API Docs**: http://localhost:5000/api-docs
- 🏥 **Health**: http://localhost:5000/health
- 🗄️ **MongoDB**: mongodb://localhost:27017

### WebSocket
- 🔌 **WebSocket**: ws://localhost:5000

## ⚙️ Configuración Avanzada

### Docker Compose Personalizado
```yaml
# docker-compose.override.yml
services:
  backend:
    environment:
      - DEBUG=*
    ports:
      - "9230:9229"  # Debug adicional
```

### Extensiones de Desarrollo
```bash
# Instalar dependencias de desarrollo
npm install
# Workspace configurado para backend, frontend, printer-agent
```
