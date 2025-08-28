import { WebSocketServer } from 'ws';
import url from 'url';
import PrintJobRepository from '../repositories/PrintJobRepository.js';
import PrintJobService from '../services/PrintJobService.js';

let wss = null;
const restaurantClients = new Map(); // restaurantId -> Set(ws)

function initPrintManager(server) {
  if (wss) return wss;
  const path = process.env.PRINTER_WS_PATH || '/ws/printer';
  wss = new WebSocketServer({ server, path });

  wss.on('connection', async (ws, req) => {
    try {
      const { query } = url.parse(req.url, true);
      const { restaurantId, key } = query;

      if (!restaurantId) {
        ws.close(1008, 'restaurantId requerido');
        return;
      }

      if (process.env.PRINTER_API_KEY && key !== process.env.PRINTER_API_KEY) {
        ws.close(1008, 'API key inválida');
        return;
      }

      if (!restaurantClients.has(restaurantId)) {
        restaurantClients.set(restaurantId, new Set());
      }
      restaurantClients.get(restaurantId).add(ws);

  ws.send(JSON.stringify({ tipo: 'bienvenida', mensaje: 'Conectado al servicio de impresión', restaurante: restaurantId }));

      // Enviar trabajos pendientes
  const pending = await PrintJobRepository.findPendingByRestaurant(restaurantId, 25);
      for (const job of pending) {
        _sendJobToClient(ws, job);
      }

      ws.on('message', async (raw) => {
        try {
          const msg = JSON.parse(raw.toString());
          if (msg.tipo === 'ack' && msg.jobId) {
            await PrintJobService.ackJob(msg.jobId);
          }
        } catch (e) {
          console.error('WS message error', e.message);
        }
      });

      ws.on('close', () => {
        const set = restaurantClients.get(restaurantId);
        if (set) {
          set.delete(ws);
          if (!set.size) restaurantClients.delete(restaurantId);
        }
      });
    } catch (err) {
      console.error('WS connection error', err.message);
      ws.close(1011, 'Error en conexión');
    }
  });

  console.log(`🖨️  Print WS manager initialized at path ${path}`);
  return wss;
}

function _sendJobToClient(ws, jobDoc) {
  const job = jobDoc.toObject ? jobDoc.toObject() : jobDoc;
  ws.send(JSON.stringify({ tipo: 'imprimir', trabajo: job }));
  PrintJobService.markJobSent(job._id).catch(e => console.error('Mark sent error', e.message));
}

export function broadcastJob(jobDoc) {
  if (!wss) return; // Not initialized yet
  const job = jobDoc.toObject ? jobDoc.toObject() : jobDoc;
  const set = restaurantClients.get(String(job.restaurantId));
  if (!set || !set.size) return; // No active printer clients
  for (const ws of set) {
    if (ws.readyState === ws.OPEN) {
      _sendJobToClient(ws, job);
    }
  }
}

export { initPrintManager };
