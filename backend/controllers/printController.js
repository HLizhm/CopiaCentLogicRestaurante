import { 
  getPrintQueue as getQueue,
  getPrintHistory as getHistory,
  retryPrintJob as retryJob,
  cancelPrintJob as cancelJob,
  sendKitchenPrint,
  sendReceiptPrint
} from '../realtime/printManager.js';

export const getPrintQueue = async (req, res) => {
  try {
    const { restaurantId } = req.user;
    const queue = getQueue(restaurantId);
    
    res.json({
      status: 'success',
      data: queue
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener cola de impresión',
      error: error.message
    });
  }
};

export const getPrintHistory = async (req, res) => {
  try {
    const { restaurantId } = req.user;
    const { limit = 50 } = req.query;
    
    const history = getHistory(restaurantId, parseInt(limit));
    
    res.json({
      status: 'success',
      data: history
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener historial de impresión',
      error: error.message
    });
  }
};

export const retryPrintJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const success = retryJob(jobId);
    
    if (success) {
      res.json({
        status: 'success',
        message: 'Trabajo de impresión reintentado'
      });
    } else {
      res.status(404).json({
        status: 'error',
        message: 'Trabajo de impresión no encontrado o no puede ser reintentado'
      });
    }
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al reintentar impresión',
      error: error.message
    });
  }
};

export const cancelPrintJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const success = cancelJob(jobId);
    
    if (success) {
      res.json({
        status: 'success',
        message: 'Trabajo de impresión cancelado'
      });
    } else {
      res.status(404).json({
        status: 'error',
        message: 'Trabajo de impresión no encontrado o no puede ser cancelado'
      });
    }
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al cancelar impresión',
      error: error.message
    });
  }
};

export const testKitchenPrint = async (req, res) => {
  try {
    const { restaurantId } = req.user;
    
    const testOrderData = {
      _id: `test_${Date.now()}`,
      restaurantId,
      orderNumber: 'TEST-001',
      tableNumber: 1,
      items: [
        {
          menuItem: { name: 'Hamburguesa Clásica' },
          quantity: 2,
          notes: 'Sin cebolla',
          modifications: ['Extra queso']
        },
        {
          menuItem: { name: 'Papas Fritas' },
          quantity: 1,
          notes: '',
          modifications: []
        }
      ],
      totalAmount: 25.99,
      notes: 'Prueba de impresión de cocina',
      priority: 'normal'
    };

    const printJob = await sendKitchenPrint(testOrderData);
    
    res.json({
      status: 'success',
      message: 'Impresión de prueba enviada a cocina',
      data: printJob
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error en impresión de prueba de cocina',
      error: error.message
    });
  }
};

export const testReceiptPrint = async (req, res) => {
  try {
    const { restaurantId } = req.user;
    
    const testPaymentData = {
      _id: `test_payment_${Date.now()}`,
      restaurantId,
      receiptNumber: `TEST-REC-${Date.now()}`,
      order: {
        orderNumber: 'TEST-001',
        tableNumber: 1,
        items: [
          {
            menuItem: { name: 'Hamburguesa Clásica' },
            quantity: 2,
            unitPrice: 12.99
          },
          {
            menuItem: { name: 'Papas Fritas' },
            quantity: 1,
            unitPrice: 4.99
          }
        ]
      },
      subtotal: 30.97,
      tax: 2.48,
      tip: 5.00,
      totalAmount: 38.45,
      paymentMethod: 'tarjeta_credito',
      restaurantInfo: {
        name: 'Restaurante de Prueba',
        address: 'Calle Test 123',
        phone: '555-0123'
      }
    };

    const printJob = await sendReceiptPrint(testPaymentData);
    
    res.json({
      status: 'success',
      message: 'Impresión de prueba de recibo enviada',
      data: printJob
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error en impresión de prueba de recibo',
      error: error.message
    });
  }
};