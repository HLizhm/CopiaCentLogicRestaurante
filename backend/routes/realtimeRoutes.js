import express from 'express';
import { protect } from '../middleware/auth.js';
import { 
  getConnectedClients,
  sendSystemNotification,
  getRealtimeStats,
  updateKitchenDisplay,
  notifyTableStatusChange,
  notifyIngredientAlert,
  testWebSocketConnection
} from '../controllers/realtimeController.js';

const router = express.Router();

router.use(protect);

// Obtener clientes conectados
router.get('/clients', getConnectedClients);

// Enviar notificación del sistema
router.post('/system-notification', sendSystemNotification);

// Obtener estadísticas en tiempo real
router.get('/stats', getRealtimeStats);

// Actualizar display de cocina
router.post('/kitchen-display', updateKitchenDisplay);

// Notificar cambio de estado de mesa
router.post('/table-status', notifyTableStatusChange);

// Notificar alerta de ingredientes
router.post('/ingredient-alert', notifyIngredientAlert);

// Test de conexión WebSocket
router.post('/test-connection', testWebSocketConnection);

export default router;