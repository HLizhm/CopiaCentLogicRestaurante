import WebSocket, { WebSocketServer } from 'ws';
import jwt from 'jsonwebtoken';
import url from 'url';

class WebSocketManager {
  constructor() {
    this.wss = null;
    this.clients = new Map();
    this.printerClients = new Map();
    this.heartbeatInterval = null;
  }

  init(server) {
    this.wss = new WebSocketServer({
      server,
      path: '/ws',
      verifyClient: (info) => {
        const query = url.parse(info.req.url, true).query;
        
        // Verificar si es un cliente printer con API key
        if (info.req.url.includes('/ws/printer')) {
          const key = query.key;
          const expectedKey = process.env.PRINTER_API_KEY || 'devprinterkey';
          return key === expectedKey;
        }
        
        return true;
      }
    });

    this.wss.on('connection', (ws, req) => {
      this.handleConnection(ws, req);
    });

    console.log('🔌 WebSocket Server initialized');
  }

  handleConnection(ws, req) {
    const query = url.parse(req.url, true).query;
    
    // Manejar clientes printer
    if (req.url.includes('/ws/printer')) {
      return this.handlePrinterConnection(ws, query);
    }

    // Manejar clientes regulares con autenticación JWT
    const token = query.token || req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      ws.close(1008, 'Token requerido');
      return;
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const clientId = `${decoded.id}_${Date.now()}`;
      
      const clientInfo = {
        id: clientId,
        ws,
        userId: decoded.id,
        role: decoded.role,
        restaurantId: decoded.restaurantId,
        email: decoded.email,
        connectedAt: new Date(),
        lastActivity: new Date(),
        isAlive: true
      };

      this.clients.set(clientId, clientInfo);

      ws.on('message', (data) => {
        this.handleMessage(clientId, data);
      });

      ws.on('close', () => {
        this.clients.delete(clientId);
        console.log(`🔌 Cliente WebSocket desconectado: ${decoded.email}`);
      });

      ws.on('pong', () => {
        if (this.clients.has(clientId)) {
          this.clients.get(clientId).isAlive = true;
          this.clients.get(clientId).lastActivity = new Date();
        }
      });

      ws.send(JSON.stringify({
        type: 'connection_established',
        data: {
          clientId,
          connectedAt: clientInfo.connectedAt,
          features: ['realtime_orders', 'realtime_payments', 'kitchen_printing', 'receipt_printing']
        }
      }));

      console.log(`🔌 Cliente WebSocket conectado: ${decoded.email} (${decoded.role})`);
    } catch (error) {
      console.error('❌ Error de autenticación WebSocket:', error.message);
      ws.close(1008, 'Token inválido');
    }
  }

  handlePrinterConnection(ws, query) {
    const restaurantId = query.restaurantId;
    
    if (!restaurantId) {
      ws.close(1008, 'restaurantId requerido');
      return;
    }

    const printerId = `printer_${restaurantId}_${Date.now()}`;
    
    this.printerClients.set(printerId, {
      id: printerId,
      ws,
      restaurantId,
      connectedAt: new Date(),
      isAlive: true
    });

    ws.on('message', (data) => {
      this.handlePrinterMessage(printerId, data);
    });

    ws.on('close', () => {
      this.printerClients.delete(printerId);
      console.log(`🖨️ Cliente printer desconectado: ${restaurantId}`);
    });

    ws.on('pong', () => {
      if (this.printerClients.has(printerId)) {
        this.printerClients.get(printerId).isAlive = true;
      }
    });

    ws.send(JSON.stringify({
      tipo: 'conectado',
      mensaje: 'Cliente printer conectado exitosamente'
    }));

    console.log(`🖨️ Cliente printer conectado: ${restaurantId}`);
  }

  handleMessage(clientId, data) {
    try {
      const message = JSON.parse(data.toString());
      const client = this.clients.get(clientId);
      
      if (!client) return;

      client.lastActivity = new Date();

      switch (message.type) {
        case 'ping':
          client.ws.send(JSON.stringify({ type: 'pong', timestamp: new Date().toISOString() }));
          break;
        
        case 'subscribe_channel':
          this.subscribeToChannel(clientId, message.channel);
          break;
        
        case 'unsubscribe_channel':
          this.unsubscribeFromChannel(clientId, message.channel);
          break;
        
        default:
          console.log(`📨 Mensaje WebSocket recibido de ${client.email}:`, message);
      }
    } catch (error) {
      console.error('❌ Error procesando mensaje WebSocket:', error.message);
    }
  }

  handlePrinterMessage(printerId, data) {
    try {
      const message = JSON.parse(data.toString());
      const printer = this.printerClients.get(printerId);
      
      if (!printer) return;

      if (message.tipo === 'ack' && message.jobId) {
        console.log(`✅ Trabajo de impresión confirmado: ${message.jobId}`);
        
        // Notificar a los clientes regulares que el trabajo fue completado
        this.broadcastToRestaurant(printer.restaurantId, {
          type: 'print_job_completed',
          data: {
            jobId: message.jobId,
            timestamp: new Date().toISOString()
          }
        });
      }
    } catch (error) {
      console.error('❌ Error procesando mensaje printer:', error.message);
    }
  }

  broadcastToRestaurant(restaurantId, message) {
    this.clients.forEach(client => {
      if (client.restaurantId === restaurantId && client.ws.readyState === WebSocket.OPEN) {
        try {
          client.ws.send(JSON.stringify(message));
        } catch (error) {
          console.error(`❌ Error enviando mensaje a ${client.email}:`, error.message);
        }
      }
    });
  }

  broadcastToRole(role, message, restaurantId = null) {
    this.clients.forEach(client => {
      if (client.role === role && 
          (!restaurantId || client.restaurantId === restaurantId) &&
          client.ws.readyState === WebSocket.OPEN) {
        try {
          client.ws.send(JSON.stringify(message));
        } catch (error) {
          console.error(`❌ Error enviando mensaje a rol ${role}:`, error.message);
        }
      }
    });
  }

  broadcastToChannel(channel, message, restaurantId = null) {
    // Los canales son implícitos basados en el rol y contexto
    const channelRoles = {
      'kitchen_orders': ['chef', 'cocina', 'gerente'],
      'payments': ['cajero', 'gerente', 'admin'],
      'receipts': ['cajero', 'gerente'],
      'table_service': ['mesero', 'gerente'],
      'admin': ['admin', 'gerente']
    };

    const roles = channelRoles[channel] || [];
    
    roles.forEach(role => {
      this.broadcastToRole(role, message, restaurantId);
    });
  }

  sendToPrinter(restaurantId, printJob) {
    this.printerClients.forEach(printer => {
      if (printer.restaurantId === restaurantId && printer.ws.readyState === WebSocket.OPEN) {
        try {
          printer.ws.send(JSON.stringify({
            tipo: 'imprimir',
            trabajo: printJob
          }));
          console.log(`🖨️ Trabajo enviado a printer: ${printJob.id || printJob._id}`);
        } catch (error) {
          console.error(`❌ Error enviando a printer:`, error.message);
        }
      }
    });
  }

  subscribeToChannel(clientId, channel) {
    const client = this.clients.get(clientId);
    if (!client) return;

    if (!client.channels) {
      client.channels = new Set();
    }
    
    client.channels.add(channel);
    
    client.ws.send(JSON.stringify({
      type: 'channel_subscribed',
      data: { channel }
    }));
  }

  unsubscribeFromChannel(clientId, channel) {
    const client = this.clients.get(clientId);
    if (!client) return;

    if (client.channels) {
      client.channels.delete(channel);
    }
    
    client.ws.send(JSON.stringify({
      type: 'channel_unsubscribed',
      data: { channel }
    }));
  }

  isUserConnected(userId) {
    for (const client of this.clients.values()) {
      if (client.userId === userId && client.ws.readyState === WebSocket.OPEN) {
        return true;
      }
    }
    return false;
  }

  getActiveConnections(restaurantId) {
    const connections = [];
    this.clients.forEach(client => {
      if ((!restaurantId || client.restaurantId === restaurantId) && 
          client.ws.readyState === WebSocket.OPEN) {
        connections.push({
          userId: client.userId,
          role: client.role,
          email: client.email,
          connectedAt: client.connectedAt,
          lastActivity: client.lastActivity
        });
      }
    });
    return connections;
  }

  getConnectedClients(restaurantId) {
    return this.getActiveConnections(restaurantId);
  }

  startHeartbeat() {
    this.heartbeatInterval = setInterval(() => {
      // Verificar clientes regulares
      this.clients.forEach((client, clientId) => {
        if (!client.isAlive) {
          client.ws.terminate();
          this.clients.delete(clientId);
          return;
        }
        
        client.isAlive = false;
        if (client.ws.readyState === WebSocket.OPEN) {
          client.ws.ping();
        }
      });

      // Verificar clientes printer
      this.printerClients.forEach((printer, printerId) => {
        if (!printer.isAlive) {
          printer.ws.terminate();
          this.printerClients.delete(printerId);
          return;
        }
        
        printer.isAlive = false;
        if (printer.ws.readyState === WebSocket.OPEN) {
          printer.ws.ping();
        }
      });
    }, 30000); // Cada 30 segundos
  }

  stopHeartbeat() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  shutdown() {
    this.stopHeartbeat();
    
    this.clients.forEach(client => {
      client.ws.close(1001, 'Server shutdown');
    });
    
    this.printerClients.forEach(printer => {
      printer.ws.close(1001, 'Server shutdown');
    });

    if (this.wss) {
      this.wss.close();
    }
  }
}

export const websocketManager = new WebSocketManager();
export default websocketManager;
