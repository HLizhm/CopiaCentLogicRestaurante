#!/usr/bin/env node

import WebSocket from 'ws';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import net from 'net';
import http from 'http';

const execAsync = promisify(exec);

// ========================================
// ADAPTADORES DE COMUNICACIÓN CON IMPRESORAS
// ========================================

class PrinterAdapter {
  constructor(config) {
    this.config = config;
    this.name = config.name || 'Generic Printer';
  }

  async print(content, jobType) {
    throw new Error('print() method must be implemented by adapter');
  }

  async testConnection() {
    throw new Error('testConnection() method must be implemented by adapter');
  }
}

// Adaptador para impresoras del sistema (Windows/Linux/macOS)
class SystemPrinterAdapter extends PrinterAdapter {
  constructor(config) {
    super(config);
    this.printerName = config.printerName;
  }

  async print(content, jobType) {
    const filename = `${jobType}_${Date.now()}.txt`;
    const filepath = path.join(this.config.tempDir, filename);
    
    await fs.writeFile(filepath, content, 'utf8');

    try {
      if (process.platform === 'win32') {
        await this.printWindows(filepath);
      } else if (process.platform === 'darwin') {
        await this.printMacOS(filepath);
      } else {
        await this.printLinux(filepath);
      }
    } finally {
      try {
        await fs.unlink(filepath);
      } catch (error) {
        // Ignorar errores de limpieza
      }
    }
  }

  async printWindows(filepath) {
    if (this.printerName) {
      await execAsync(`print /D:"${this.printerName}" "${filepath}"`);
    } else {
      await execAsync(`print "${filepath}"`);
    }
  }

  async printMacOS(filepath) {
    if (this.printerName) {
      await execAsync(`lpr -P "${this.printerName}" "${filepath}"`);
    } else {
      await execAsync(`lpr "${filepath}"`);
    }
  }

  async printLinux(filepath) {
    if (this.printerName) {
      await execAsync(`lpr -P "${this.printerName}" "${filepath}"`);
    } else {
      await execAsync(`lpr "${filepath}"`);
    }
  }

  async testConnection() {
    try {
      let command;
      if (process.platform === 'win32') {
        command = this.printerName 
          ? `wmic printer where "name='${this.printerName}'" get status /format:value`
          : 'wmic printer get name,status /format:csv';
      } else {
        command = this.printerName 
          ? `lpstat -p "${this.printerName}"`
          : 'lpstat -p';
      }

      const { stdout } = await execAsync(command);
      return { success: true, status: stdout };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

// Adaptador para impresoras de red (TCP/IP)
class NetworkPrinterAdapter extends PrinterAdapter {
  constructor(config) {
    super(config);
    this.host = config.host || config.ip;
    this.port = config.port || 9100; // Puerto estándar para impresoras de red
    this.timeout = config.timeout || 5000;
  }

  async print(content, jobType) {
    return new Promise((resolve, reject) => {
      const socket = new net.Socket();
      
      socket.setTimeout(this.timeout);
      
      socket.connect(this.port, this.host, () => {
        console.log(`📡 Conectado a impresora de red ${this.host}:${this.port}`);
        
        // Convertir contenido a comandos ESC/POS básicos
        const escPosContent = this.convertToESCPOS(content);
        socket.write(escPosContent);
        socket.end();
      });

      socket.on('close', () => {
        resolve({ success: true, message: 'Trabajo enviado a impresora de red' });
      });

      socket.on('error', (error) => {
        reject(new Error(`Error de red: ${error.message}`));
      });

      socket.on('timeout', () => {
        socket.destroy();
        reject(new Error(`Timeout conectando a ${this.host}:${this.port}`));
      });
    });
  }

  convertToESCPOS(content) {
    // Comandos ESC/POS básicos
    const ESC = '\x1B';
    const INIT = ESC + '@';          // Inicializar impresora
    const BOLD_ON = ESC + 'E\x01';   // Negrita ON
    const BOLD_OFF = ESC + 'E\x00';  // Negrita OFF
    const CUT = ESC + 'd\x03' + ESC + 'i'; // Cortar papel
    const LF = '\n';

    // Convertir texto simple a ESC/POS
    let escContent = INIT;
    
    // Procesar líneas especiales
    const lines = content.split('\n');
    for (const line of lines) {
      if (line.includes('═') || line.includes('ORDEN') || line.includes('RECIBO')) {
        escContent += BOLD_ON + line + BOLD_OFF + LF;
      } else {
        escContent += line + LF;
      }
    }
    
    escContent += LF + LF + CUT;
    
    return escContent;
  }

  async testConnection() {
    return new Promise((resolve) => {
      const socket = new net.Socket();
      
      socket.setTimeout(this.timeout);
      
      socket.connect(this.port, this.host, () => {
        socket.end();
        resolve({ success: true, status: `Conexión exitosa a ${this.host}:${this.port}` });
      });

      socket.on('error', (error) => {
        resolve({ success: false, error: `No se puede conectar a ${this.host}:${this.port} - ${error.message}` });
      });

      socket.on('timeout', () => {
        socket.destroy();
        resolve({ success: false, error: `Timeout conectando a ${this.host}:${this.port}` });
      });
    });
  }
}

// Adaptador para impresoras USB/Serial
class SerialPrinterAdapter extends PrinterAdapter {
  constructor(config) {
    super(config);
    this.port = config.port || config.device; // ej: COM1, /dev/ttyUSB0
    this.baudRate = config.baudRate || 9600;
  }

  async print(content, jobType) {
    // Para implementación completa necesitaríamos 'serialport' package
    console.log(`📟 Enviando a puerto serial ${this.port}`);
    
    // Simulación - en implementación real usaríamos serialport
    const filename = `${jobType}_${Date.now()}_serial.txt`;
    const filepath = path.join(this.config.tempDir, filename);
    
    await fs.writeFile(filepath, `SERIAL PORT: ${this.port}\nBAUD: ${this.baudRate}\n\n${content}`, 'utf8');
    
    // En implementación real:
    // const SerialPort = require('serialport');
    // const port = new SerialPort(this.port, { baudRate: this.baudRate });
    // await port.write(this.convertToESCPOS(content));
    
    console.log(`📟 Trabajo enviado a ${this.port} (simulado)`);
    return { success: true, message: `Enviado a puerto serial ${this.port}` };
  }

  async testConnection() {
    // Simulación - verificar si el puerto existe
    try {
      if (process.platform === 'win32' && this.port.startsWith('COM')) {
        // En Windows, verificar puertos COM
        const { stdout } = await execAsync('mode');
        const available = stdout.includes(this.port);
        return { 
          success: available, 
          status: available ? `Puerto ${this.port} disponible` : `Puerto ${this.port} no encontrado` 
        };
      } else if (this.port.startsWith('/dev/')) {
        // En Linux/macOS, verificar dispositivos
        try {
          await fs.access(this.port);
          return { success: true, status: `Dispositivo ${this.port} disponible` };
        } catch {
          return { success: false, error: `Dispositivo ${this.port} no encontrado` };
        }
      }
      
      return { success: false, error: 'Puerto no válido' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  convertToESCPOS(content) {
    // Misma implementación que NetworkPrinterAdapter
    const ESC = '\x1B';
    const INIT = ESC + '@';
    const CUT = ESC + 'd\x03' + ESC + 'i';
    return INIT + content.replace(/\n/g, '\r\n') + '\r\n\r\n' + CUT;
  }
}

// Adaptador para impresoras Cloud/HTTP
class CloudPrinterAdapter extends PrinterAdapter {
  constructor(config) {
    super(config);
    this.endpoint = config.endpoint || config.url;
    this.apiKey = config.apiKey;
    this.method = config.method || 'POST';
  }

  async print(content, jobType) {
    const payload = {
      content: content,
      type: jobType,
      timestamp: new Date().toISOString(),
      restaurant_id: this.config.restaurantId
    };

    const response = await fetch(this.endpoint, {
      method: this.method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': this.apiKey ? `Bearer ${this.apiKey}` : undefined,
        'User-Agent': 'CentLogic-PrinterAgent/1.0'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    return { success: true, message: 'Enviado a servicio cloud', data: result };
  }

  async testConnection() {
    try {
      const response = await fetch(this.endpoint, {
        method: 'HEAD',
        headers: {
          'Authorization': this.apiKey ? `Bearer ${this.apiKey}` : undefined
        }
      });

      return { 
        success: response.ok, 
        status: `HTTP ${response.status} - ${response.statusText}` 
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

// ========================================
// FACTORÍA DE ADAPTADORES
// ========================================

class PrinterAdapterFactory {
  static create(config) {
    const type = config.type || config.protocol || 'system';

    switch (type.toLowerCase()) {
      case 'system':
      case 'local':
      case 'os':
        return new SystemPrinterAdapter(config);
        
      case 'network':
      case 'tcp':
      case 'ip':
        return new NetworkPrinterAdapter(config);
        
      case 'serial':
      case 'usb':
      case 'com':
        return new SerialPrinterAdapter(config);
        
      case 'cloud':
      case 'http':
      case 'api':
        return new CloudPrinterAdapter(config);
        
      default:
        throw new Error(`Tipo de impresora no soportado: ${type}`);
    }
  }
}

// ========================================
// AGENTE PRINCIPAL (REFACTORIZADO)
// ========================================

class PrinterAgent {
  constructor(config = {}) {
    this.config = {
      serverUrl: config.serverUrl || process.env.CENTLOGIC_SERVER_URL || 'wss://your-app.onrender.com/ws/printer',
      restaurantId: config.restaurantId || process.env.RESTAURANT_ID,
      apiKey: config.apiKey || process.env.PRINTER_API_KEY || 'devprinterkey',
      retryInterval: config.retryInterval || 5000,
      tempDir: config.tempDir || path.join(os.tmpdir(), 'centlogic-prints'),
      isProduction: process.env.NODE_ENV === 'production',
      enableSSL: config.enableSSL !== false,
      // Configuración de impresoras (puede ser array para múltiples impresoras)
      printers: config.printers || this.getDefaultPrinterConfig(),
      ...config
    };

    this.ws = null;
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 10;
    
    // Inicializar adaptadores de impresoras
    this.printerAdapters = [];
    this.initPrinterAdapters();
    
    this.initTempDir();
  }

  getDefaultPrinterConfig() {
    // Configuración por defecto basada en variables de entorno
    const defaultConfig = {
      type: process.env.PRINTER_TYPE || 'system',
      name: process.env.PRINTER_NAME || 'default'
    };

    // Configuraciones específicas según el tipo
    if (process.env.PRINTER_IP) {
      defaultConfig.type = 'network';
      defaultConfig.host = process.env.PRINTER_IP;
      defaultConfig.port = parseInt(process.env.PRINTER_PORT) || 9100;
    }

    if (process.env.PRINTER_PORT && process.env.PRINTER_PORT.includes('COM')) {
      defaultConfig.type = 'serial';
      defaultConfig.port = process.env.PRINTER_PORT;
      defaultConfig.baudRate = parseInt(process.env.PRINTER_BAUD) || 9600;
    }

    if (process.env.PRINTER_ENDPOINT) {
      defaultConfig.type = 'cloud';
      defaultConfig.endpoint = process.env.PRINTER_ENDPOINT;
      defaultConfig.apiKey = process.env.PRINTER_CLOUD_KEY;
    }

    return [defaultConfig]; // Retornar como array para consistencia
  }

  initPrinterAdapters() {
    try {
      // Asegurar que printers sea un array
      const printers = Array.isArray(this.config.printers) ? this.config.printers : [this.config.printers];
      
      for (const printerConfig of printers) {
        const adapter = PrinterAdapterFactory.create({
          ...printerConfig,
          tempDir: this.config.tempDir,
          restaurantId: this.config.restaurantId
        });
        
        this.printerAdapters.push({
          name: printerConfig.name || printerConfig.type || 'unnamed',
          type: printerConfig.type || 'system',
          adapter: adapter,
          config: printerConfig
        });
        
        console.log(`🖨️ Adaptador cargado: ${adapter.constructor.name} (${printerConfig.type || 'system'})`);
      }
      
      if (this.printerAdapters.length === 0) {
        console.warn('⚠️ No se configuraron impresoras. Usando impresora del sistema por defecto.');
        const defaultAdapter = PrinterAdapterFactory.create({
          type: 'system',
          name: 'default',
          tempDir: this.config.tempDir
        });
        
        this.printerAdapters.push({
          name: 'default',
          type: 'system',
          adapter: defaultAdapter,
          config: { type: 'system', name: 'default' }
        });
      }
      
    } catch (error) {
      console.error('❌ Error inicializando adaptadores de impresora:', error.message);
      throw error;
    }
  }

  async initTempDir() {
    try {
      await fs.mkdir(this.config.tempDir, { recursive: true });
      console.log(`📁 Directorio temporal creado: ${this.config.tempDir}`);
    } catch (error) {
      console.error('❌ Error creando directorio temporal:', error.message);
    }
  }

  async start() {
    console.log('🚀 Iniciando Agente de Impresión CentLogic...');
    
    if (!this.config.restaurantId) {
      throw new Error('RESTAURANT_ID es requerido para conexión SaaS');
    }
    
    // Iniciar servidor HTTP para health check
    this.startHealthServer();
    
    await this.detectPrinters();
    this.connect();
  }

  startHealthServer() {
    const port = process.env.PORT || 3003;
    
    const server = http.createServer((req, res) => {
      if (req.url === '/health' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          status: 'healthy',
          connected: this.isConnected,
          printers: this.printerAdapters.length,
          timestamp: new Date().toISOString(),
          version: '1.0.0'
        }));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found' }));
      }
    });

    server.listen(port, () => {
      console.log(`🩺 Health check server running on port ${port}`);
    });

    this.healthServer = server;
  }

  async detectPrinters() {
    console.log('🔍 Detectando y probando impresoras configuradas...');
    
    for (const printerInfo of this.printerAdapters) {
      try {
        console.log(`\n📡 Probando: ${printerInfo.name} (${printerInfo.type})`);
        const result = await printerInfo.adapter.testConnection();
        
        if (result.success) {
          console.log(`✅ ${printerInfo.name}: ${result.status || 'Conexión exitosa'}`);
        } else {
          console.log(`❌ ${printerInfo.name}: ${result.error || 'Error de conexión'}`);
        }
      } catch (error) {
        console.log(`❌ ${printerInfo.name}: Error - ${error.message}`);
      }
    }
    
    console.log(`\n📊 Total impresoras configuradas: ${this.printerAdapters.length}`);
  }

  connect() {
    const url = `${this.config.serverUrl}?restaurantId=${this.config.restaurantId}&key=${this.config.apiKey}`;
    
    console.log(`🔌 Conectando a servidor: ${url}`);
    
    const wsOptions = {};
    
    if (this.config.enableSSL && this.config.isProduction) {
      wsOptions.rejectUnauthorized = true;
      wsOptions.headers = {
        'User-Agent': `CentLogic-PrinterAgent/1.0 (${os.platform()}; ${os.arch()})`,
        'X-Restaurant-ID': this.config.restaurantId,
        'X-Agent-Version': '1.0.0'
      };
    }
    
    this.ws = new WebSocket(url, wsOptions);

    this.ws.on('open', () => {
      console.log('✅ Conectado al servidor CentLogic');
      this.isConnected = true;
      this.reconnectAttempts = 0;
      this.sendHeartbeat();
    });

    this.ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());
        await this.handleMessage(message);
      } catch (error) {
        console.error('❌ Error procesando mensaje:', error.message);
      }
    });

    this.ws.on('close', (code, reason) => {
      console.log(`🔌 Conexión cerrada - Código: ${code}, Razón: ${reason}`);
      this.isConnected = false;
      this.scheduleReconnect();
    });

    this.ws.on('error', (error) => {
      console.error('❌ Error de WebSocket:', error.message);
      if (error.code === 'ENOTFOUND') {
        console.error('🌐 No se puede resolver el servidor. Verifica la URL del servidor.');
      } else if (error.code === 'ECONNREFUSED') {
        console.error('🚫 Conexión rechazada. Verifica que el servidor esté ejecutándose.');
      }
      this.isConnected = false;
    });
  }

  scheduleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`🔄 Reintentando conexión en ${this.config.retryInterval/1000}s (intento ${this.reconnectAttempts})`);
      
      setTimeout(() => {
        this.connect();
      }, this.config.retryInterval);
    } else {
      console.error('❌ Máximo número de reintentos alcanzado. Deteniendo agente.');
      process.exit(1);
    }
  }

  async handleMessage(message) {
    console.log('📨 Mensaje recibido:', message.tipo);

    switch (message.tipo) {
      case 'conectado':
        console.log('✅', message.mensaje);
        break;

      case 'imprimir':
        await this.processPrintJob(message.trabajo);
        break;
        
      case 'ping':
        this.sendPong();
        break;
        
      case 'config_update':
        await this.handleConfigUpdate(message.config);
        break;

      default:
        console.log('📋 Mensaje no reconocido:', message);
    }
  }

  sendHeartbeat() {
    if (this.ws && this.isConnected) {
      const heartbeat = {
        tipo: 'heartbeat',
        data: {
          restaurantId: this.config.restaurantId,
          agentVersion: '1.0.0',
          platform: os.platform(),
          arch: os.arch(),
          timestamp: new Date().toISOString(),
          printerStatus: 'online' // En una implementación real, verificar estado de impresora
        }
      };
      
      this.ws.send(JSON.stringify(heartbeat));
    }
  }

  sendPong() {
    if (this.ws && this.isConnected) {
      this.ws.send(JSON.stringify({ tipo: 'pong', timestamp: new Date().toISOString() }));
    }
  }

  async handleConfigUpdate(config) {
    console.log('⚙️ Actualizando configuración...');
    
    if (config.printerName && config.printerName !== this.config.printerName) {
      console.log(`🖨️ Cambiando impresora a: ${config.printerName}`);
      this.config.printerName = config.printerName;
    }
    
    if (config.retryInterval) {
      this.config.retryInterval = config.retryInterval;
    }
    
    this.sendAck('config_updated');
  }

  async processPrintJob(job) {
    console.log(`🖨️ Procesando trabajo: ${job._id || job.id} (${job.type})`);

    try {
      let content;
      
      if (job.type === 'kitchen_order') {
        content = this.formatKitchenOrder(job.data);
      } else if (job.type === 'payment_receipt') {
        content = this.formatPaymentReceipt(job.data);
      } else {
        throw new Error(`Tipo de trabajo no soportado: ${job.type}`);
      }

      // Enviar a todas las impresoras configuradas
      await this.printToAllPrinters(content, job.type, job);
      this.sendAck(job._id || job.id);
      console.log(`✅ Trabajo ${job._id || job.id} completado`);

    } catch (error) {
      console.error(`❌ Error imprimiendo trabajo ${job._id || job.id}:`, error.message);
    }
  }

  async printToAllPrinters(content, jobType, job = {}) {
    const results = [];
    
    // Determinar qué impresoras usar según el tipo de trabajo
    const targetPrinters = this.getTargetPrinters(jobType, job);
    
    for (const printerInfo of targetPrinters) {
      try {
        console.log(`📤 Enviando a ${printerInfo.name} (${printerInfo.type})`);
        const result = await printerInfo.adapter.print(content, jobType);
        
        console.log(`✅ ${printerInfo.name}: ${result.message || 'Éxito'}`);
        results.push({ printer: printerInfo.name, success: true, result });
        
      } catch (error) {
        console.error(`❌ ${printerInfo.name}: ${error.message}`);
        results.push({ printer: printerInfo.name, success: false, error: error.message });
      }
    }
    
    // Verificar si al menos una impresión fue exitosa
    const successCount = results.filter(r => r.success).length;
    if (successCount === 0) {
      throw new Error('Falló la impresión en todas las impresoras configuradas');
    }
    
    console.log(`📊 Impresiones exitosas: ${successCount}/${targetPrinters.length}`);
    return results;
  }

  getTargetPrinters(jobType, job) {
    // Filtrar impresoras según el tipo de trabajo
    // Se puede extender para routing más sofisticado
    
    // Si el trabajo especifica una impresora específica
    if (job.targetPrinter) {
      const specific = this.printerAdapters.find(p => 
        p.name === job.targetPrinter || p.config.id === job.targetPrinter
      );
      if (specific) {
        return [specific];
      }
    }

    // Si hay configuración específica por tipo de trabajo
    if (jobType === 'kitchen_order') {
      const kitchenPrinters = this.printerAdapters.filter(p => 
        p.config.types?.includes('kitchen') || 
        p.config.kitchen === true ||
        !p.config.types // Si no hay restricción, usar todas
      );
      if (kitchenPrinters.length > 0) {
        return kitchenPrinters;
      }
    }

    if (jobType === 'payment_receipt') {
      const receiptPrinters = this.printerAdapters.filter(p => 
        p.config.types?.includes('receipt') || 
        p.config.receipt === true ||
        !p.config.types // Si no hay restricción, usar todas
      );
      if (receiptPrinters.length > 0) {
        return receiptPrinters;
      }
    }

    // Por defecto, usar todas las impresoras
    return this.printerAdapters;
  }

  formatKitchenOrder(data) {
    const restaurantInfo = data.restaurantInfo || {};
    const content = `
╔══════════════════════════════════╗
║           ORDEN COCINA           ║
║      ${(restaurantInfo.name || 'CentLogic Restaurant').substring(0, 26).padEnd(26)}      ║
╠══════════════════════════════════╣
║ Orden: ${data.orderNumber?.toString().padEnd(23)} ║
║ Mesa:  ${data.tableNumber?.toString().padEnd(23)} ║
║ Hora:  ${new Date().toLocaleTimeString().padEnd(23)} ║
╠══════════════════════════════════╣

ITEMS:
${data.items?.map(item => 
  `${item.quantity}x ${item.name}${item.notes ? `\n   Notas: ${item.notes}` : ''}${item.modifications?.length ? `\n   Modificaciones: ${item.modifications.join(', ')}` : ''}`
).join('\n\n') || 'Sin items'}

${data.customerNotes ? `\nNOTAS ESPECIALES:\n${data.customerNotes}` : ''}

╚══════════════════════════════════╝
TOTAL: $${data.totalAmount || 0}

${restaurantInfo.address ? `${restaurantInfo.address}\n` : ''}
${restaurantInfo.phone ? `Tel: ${restaurantInfo.phone}\n` : ''}

Hora de impresión: ${new Date().toLocaleString()}
ID: ${data.orderId || 'N/A'}
`;

    return content;
  }

  formatPaymentReceipt(data) {
    const restaurantInfo = data.restaurantInfo || {};
    const content = `
╔══════════════════════════════════╗
║             RECIBO               ║
║      ${(restaurantInfo.name || 'CentLogic Restaurant').substring(0, 26).padEnd(26)}      ║
╠══════════════════════════════════╣
║ Recibo: ${data.receiptNumber?.toString().padEnd(21)} ║
║ Orden:  ${data.orderNumber?.toString().padEnd(21)} ║
║ Mesa:   ${data.tableNumber?.toString().padEnd(21)} ║
║ Fecha:  ${new Date().toLocaleDateString().padEnd(21)} ║
║ Hora:   ${new Date().toLocaleTimeString().padEnd(21)} ║
╠══════════════════════════════════╣

ITEMS:
${data.items?.map(item => 
  `${item.quantity}x ${item.name.padEnd(20)} $${item.total?.toFixed(2) || '0.00'}`
).join('\n') || 'Sin items'}

╠══════════════════════════════════╣
Subtotal:                 $${data.subtotal?.toFixed(2) || '0.00'}
Impuestos:                $${data.tax?.toFixed(2) || '0.00'}
${data.tip > 0 ? `Propina:                  $${data.tip.toFixed(2)}` : ''}
╠══════════════════════════════════╣
TOTAL:                    $${data.totalAmount?.toFixed(2) || '0.00'}

Método de pago: ${data.paymentMethod || 'N/A'}

╚══════════════════════════════════╝
${restaurantInfo.address ? `${restaurantInfo.address}\n` : ''}
${restaurantInfo.phone ? `Tel: ${restaurantInfo.phone}\n` : ''}
${restaurantInfo.website ? `Web: ${restaurantInfo.website}\n` : ''}

¡Gracias por su visita!

Hora de impresión: ${new Date().toLocaleString()}
ID Pago: ${data.paymentId || 'N/A'}
`;

    return content;
  }

  sendAck(jobId) {
    if (this.ws && this.isConnected) {
      const ackMessage = {
        tipo: 'ack',
        jobId: jobId
      };
      
      this.ws.send(JSON.stringify(ackMessage));
      console.log(`📤 ACK enviado para trabajo: ${jobId}`);
    }
  }

  stop() {
    console.log('🛑 Deteniendo agente de impresión...');
    
    if (this.ws) {
      this.ws.close();
    }
    
    if (this.healthServer) {
      this.healthServer.close();
    }
    
    process.exit(0);
  }
}

// Configuración desde argumentos o variables de entorno
const config = {
  serverUrl: process.argv[2] || process.env.CENTLOGIC_SERVER_URL,
  restaurantId: process.argv[3] || process.env.RESTAURANT_ID,
  apiKey: process.argv[4] || process.env.PRINTER_API_KEY || 'devprinterkey',
  printerName: process.argv[5] || process.env.PRINTER_NAME
};

// Auto-detectar entorno
if (!config.serverUrl) {
  if (process.env.NODE_ENV === 'production') {
    config.serverUrl = 'wss://your-centlogic-app.onrender.com/ws/printer';
  } else {
    config.serverUrl = 'ws://localhost:5000/ws/printer';
  }
}

// Validar configuración requerida
if (!config.restaurantId) {
  console.error('❌ Error: RESTAURANT_ID es requerido');
  console.log('💡 Uso: node printer-agent.js [WSS://server] [RESTAURANT_ID] [API_KEY] [PRINTER_NAME]');
  process.exit(1);
}

// Crear e iniciar agente
const agent = new PrinterAgent(config);

process.on('SIGINT', () => {
  console.log('\n🛑 Deteniendo agente...');
  agent.stop();
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Deteniendo agente...');
  agent.stop();
});

agent.start().catch(error => {
  console.error('❌ Error iniciando agente:', error.message);
  process.exit(1);
});
