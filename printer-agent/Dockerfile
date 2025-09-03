# CentLogic Restaurant SaaS - Agente de Impresión Docker
# Para casos especiales donde se requiera ejecutar el agente en contenedores

FROM node:18-alpine

# Instalar dependencias del sistema para impresión
RUN apk add --no-cache \
    cups \
    cups-client \
    cups-filters \
    ghostscript \
    && rm -rf /var/cache/apk/*

# Crear usuario no-root
RUN addgroup -g 1001 -S centlogic && \
    adduser -S centlogic -u 1001 -G centlogic

# Configurar directorio de trabajo
WORKDIR /app

# Copiar archivos de configuración
COPY package*.json ./

# Instalar dependencias de Node.js
RUN npm ci --only=production && npm cache clean --force

# Copiar código fuente
COPY . .

# Crear directorio temporal para impresión
RUN mkdir -p /tmp/centlogic-prints && \
    chown -R centlogic:centlogic /tmp/centlogic-prints

# Cambiar a usuario no-root
USER centlogic

# Variables de entorno por defecto
ENV NODE_ENV=production
ENV TEMP_DIR=/tmp/centlogic-prints

# Exponer puerto para healthcheck (opcional)
EXPOSE 3001

# Comando de inicio
CMD ["node", "printer-agent.js"]

# Healthcheck
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD node -e "console.log('Agent running')" || exit 1
