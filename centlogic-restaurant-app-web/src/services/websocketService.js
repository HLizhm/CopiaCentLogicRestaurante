class WebSocketService {
  constructor() {
    this.ws = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectInterval = 3000;
    this.eventListeners = new Map();
    this.isConnected = false;
    this.token = null;
  }

  // ===============================
  // CONEXIÓN Y AUTENTICACIÓN
  // ===============================

  connect(token) {
    this.token = token;
    
    // Configurar URL del WebSocket desde variables de entorno
    let wsUrl;
    if (import.meta.env.VITE_WS_URL) {
      // URL específica desde variables de entorno
      wsUrl = import.meta.env.VITE_WS_URL;
    } else {
      // Construir automáticamente desde la ubicación actual
      const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsHost = window.location.host;
      wsUrl = `${wsProtocol}//${wsHost}`;
    }

    console.log('🔌 Conectando WebSocket a:', wsUrl);

    try {
      this.ws = new WebSocket(wsUrl);
      this.setupEventHandlers();
    } catch (error) {
      console.error('WebSocket connection error:', error);
      this.scheduleReconnect();
    }
  }

  setupEventHandlers() {
    this.ws.onopen = () => {
      console.log('🔌 WebSocket conectado');
      this.isConnected = true;
      this.reconnectAttempts = 0;
      
      // Autenticar inmediatamente
      if (this.token) {
        this.authenticate(this.token);
      }
      
      this.emit('connected');
    };

    this.ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        this.handleMessage(message);
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    this.ws.onclose = () => {
      console.log('🔌 WebSocket desconectado');
      this.isConnected = false;
      this.emit('disconnected');
      this.scheduleReconnect();
    };

    this.ws.onerror = (error) => {
      console.error('🔌 WebSocket error:', error);
      this.emit('error', error);
    };
  }

  authenticate(token) {
    this.send({
      type: 'authenticate',
      token: token
    });
  }

  // ===============================
  // MANEJO DE MENSAJES
  // ===============================

  handleMessage(message) {
    const { type, data } = message;

    switch (type) {
      case 'auth_success':
        console.log('✅ WebSocket autenticado');
        this.emit('authenticated', data);
        break;
        
      case 'auth_error':
        console.error('❌ Error de autenticación WebSocket:', data);
        this.emit('auth_error', data);
        break;

      case 'ping':
        this.send({ type: 'pong' });
        break;

      // Eventos de impresión
      case 'printer_status':
      case 'print_job_completed':
      case 'print_job_failed':
      case 'print_queue_updated':
        this.emit(type, data);
        break;

      // Eventos de órdenes
      case 'order_created':
      case 'order_updated':
      case 'order_confirmed':
      case 'order_completed':
      case 'order_cancelled':
        this.emit(type, data);
        break;

      // Eventos de pagos
      case 'payment_processed':
      case 'payment_failed':
      case 'receipt_printed':
        this.emit(type, data);
        break;

      // Eventos de menú
      case 'menu_updated':
      case 'ingredient_updated':
        this.emit(type, data);
        break;

      // Eventos de sistema
      case 'system_notification':
        this.emit(type, data);
        break;

      default:
        console.warn('Tipo de mensaje WebSocket no reconocido:', type);
    }
  }

  // ===============================
  // ENVÍO DE MENSAJES
  // ===============================

  send(message) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket no está conectado. Mensaje no enviado:', message);
    }
  }

  // ===============================
  // SISTEMA DE EVENTOS
  // ===============================

  on(event, callback) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, []);
    }
    this.eventListeners.get(event).push(callback);
  }

  off(event, callback) {
    if (this.eventListeners.has(event)) {
      const listeners = this.eventListeners.get(event);
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  emit(event, data) {
    if (this.eventListeners.has(event)) {
      this.eventListeners.get(event).forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error en listener de evento ${event}:`, error);
        }
      });
    }
  }

  // ===============================
  // RECONEXIÓN
  // ===============================

  scheduleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`🔄 Reintentando conexión WebSocket (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      setTimeout(() => {
        if (this.token) {
          this.connect(this.token);
        }
      }, this.reconnectInterval);
    } else {
      console.error('❌ Máximo número de reintentos de conexión WebSocket alcanzado');
      this.emit('max_reconnect_attempts_reached');
    }
  }

  // ===============================
  // CONTROL DE CONEXIÓN
  // ===============================

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.isConnected = false;
    this.reconnectAttempts = this.maxReconnectAttempts; // Evitar reconexión automática
  }

  getConnectionStatus() {
    return {
      connected: this.isConnected,
      readyState: this.ws ? this.ws.readyState : WebSocket.CLOSED
    };
  }
}

// Instancia singleton
export const websocketService = new WebSocketService();
export default websocketService;
