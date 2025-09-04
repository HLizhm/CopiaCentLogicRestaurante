import React, { createContext, useContext, useEffect, useState } from 'react';
import { websocketService } from '../services/websocketService';
import { printService } from '../services/printService';

const WebSocketContext = createContext();

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket debe ser usado dentro de WebSocketProvider');
  }
  return context;
};

export const WebSocketProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [printerStatus, setPrinterStatus] = useState({
    connected: false,
    status: 'disconnected'
  });
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Configurar listeners de WebSocket
    websocketService.on('connected', handleWebSocketConnected);
    websocketService.on('disconnected', handleWebSocketDisconnected);
    websocketService.on('authenticated', handleWebSocketAuthenticated);
    
    // Listeners de impresión
    websocketService.on('printer_status', handlePrinterStatus);
    websocketService.on('print_job_completed', handlePrintJobCompleted);
    websocketService.on('print_job_failed', handlePrintJobFailed);
    
    // Listeners de órdenes
    websocketService.on('order_created', handleOrderCreated);
    websocketService.on('order_updated', handleOrderUpdated);
    websocketService.on('order_confirmed', handleOrderConfirmed);
    
    // Listeners de pagos
    websocketService.on('payment_processed', handlePaymentProcessed);
    websocketService.on('receipt_printed', handleReceiptPrinted);
    
    // Listeners de sistema
    websocketService.on('system_notification', handleSystemNotification);

    // Cleanup al desmontar
    return () => {
      websocketService.off('connected', handleWebSocketConnected);
      websocketService.off('disconnected', handleWebSocketDisconnected);
      websocketService.off('authenticated', handleWebSocketAuthenticated);
      websocketService.off('printer_status', handlePrinterStatus);
      websocketService.off('print_job_completed', handlePrintJobCompleted);
      websocketService.off('print_job_failed', handlePrintJobFailed);
      websocketService.off('order_created', handleOrderCreated);
      websocketService.off('order_updated', handleOrderUpdated);
      websocketService.off('order_confirmed', handleOrderConfirmed);
      websocketService.off('payment_processed', handlePaymentProcessed);
      websocketService.off('receipt_printed', handleReceiptPrinted);
      websocketService.off('system_notification', handleSystemNotification);
    };
  }, []);

  // ===============================
  // HANDLERS DE WEBSOCKET
  // ===============================

  const handleWebSocketConnected = () => {
    setIsConnected(true);
    console.log('✅ WebSocket conectado');
  };

  const handleWebSocketDisconnected = () => {
    setIsConnected(false);
    console.log('❌ WebSocket desconectado');
  };

  const handleWebSocketAuthenticated = (data) => {
    console.log('✅ WebSocket autenticado:', data);
  };

  // ===============================
  // HANDLERS DE IMPRESIÓN
  // ===============================

  const handlePrinterStatus = (data) => {
    setPrinterStatus(data);
    
    // Notificar cambio de estado
    addNotification({
      type: 'printer',
      message: `Impresora: ${data.connected ? 'Conectada' : 'Desconectada'}`,
      status: data.connected ? 'success' : 'warning'
    });
  };

  const handlePrintJobCompleted = (data) => {
    console.log('🖨️ Trabajo de impresión completado:', data);
    
    addNotification({
      type: 'print',
      message: `Impresión completada: ${data.type}`,
      status: 'success'
    });
  };

  const handlePrintJobFailed = (data) => {
    console.error('❌ Trabajo de impresión falló:', data);
    
    addNotification({
      type: 'print',
      message: `Error de impresión: ${data.error || 'Error desconocido'}`,
      status: 'error'
    });
  };

  // ===============================
  // HANDLERS DE ÓRDENES
  // ===============================

  const handleOrderCreated = (data) => {
    console.log('📦 Nueva orden creada:', data);
    
    addNotification({
      type: 'order',
      message: `Nueva orden #${data.orderNumber || data._id}`,
      status: 'info',
      data
    });
  };

  const handleOrderUpdated = (data) => {
    console.log('📦 Orden actualizada:', data);
  };

  const handleOrderConfirmed = (data) => {
    console.log('✅ Orden confirmada - enviando a cocina:', data);
    
    addNotification({
      type: 'order',
      message: `Orden #${data.orderNumber || data._id} confirmada - Enviada a cocina`,
      status: 'success',
      data
    });
  };

  // ===============================
  // HANDLERS DE PAGOS
  // ===============================

  const handlePaymentProcessed = (data) => {
    console.log('💳 Pago procesado:', data);
    
    addNotification({
      type: 'payment',
      message: `Pago procesado: $${data.amount}`,
      status: 'success',
      data
    });
  };

  const handleReceiptPrinted = (data) => {
    console.log('🧾 Recibo impreso:', data);
    
    addNotification({
      type: 'receipt',
      message: 'Recibo impreso exitosamente',
      status: 'success'
    });
  };

  // ===============================
  // HANDLERS DE SISTEMA
  // ===============================

  const handleSystemNotification = (data) => {
    console.log('⚙️ Notificación del sistema:', data);
    
    addNotification({
      type: 'system',
      message: data.message || 'Notificación del sistema',
      status: data.level || 'info',
      data
    });
  };

  // ===============================
  // GESTIÓN DE NOTIFICACIONES
  // ===============================

  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      ...notification
    };

    setNotifications(prev => [newNotification, ...prev.slice(0, 49)]); // Mantener últimas 50

    // Auto-remover después de 5 segundos (excepto errores)
    if (notification.status !== 'error') {
      setTimeout(() => {
        removeNotification(newNotification.id);
      }, 5000);
    }
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // ===============================
  // MÉTODOS PÚBLICOS
  // ===============================

  const connectWebSocket = (token) => {
    websocketService.connect(token);
  };

  const disconnectWebSocket = () => {
    websocketService.disconnect();
  };

  const sendMessage = (message) => {
    websocketService.send(message);
  };

  // ===============================
  // CONTEXT VALUE
  // ===============================

  const value = {
    // Estado
    isConnected,
    printerStatus,
    notifications,
    
    // Métodos de WebSocket
    connectWebSocket,
    disconnectWebSocket,
    sendMessage,
    
    // Métodos de notificaciones
    addNotification,
    removeNotification,
    clearNotifications,
    
    // Servicios
    websocketService,
    printService
  };

  return (
    <WebSocketContext.Provider value={value}>
      {children}
    </WebSocketContext.Provider>
  );
};

export default WebSocketProvider;
