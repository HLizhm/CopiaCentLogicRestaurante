import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import connectDB from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import restaurantRoutes from './routes/restaurantRoutes.js';
import tableRoutes from './routes/tableRoutes.js';
import menuRoutes from './routes/menuRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import staffRoutes from './routes/staffRoutes.js';
import ingredientRoutes from './routes/ingredientRoutes.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import printRoutes from './routes/printRoutes.js';
import realtimeRoutes from './routes/realtimeRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import { setupSwagger } from './docs/swagger.js';

dotenv.config();

const app = express();

connectDB();

if (process.env.NODE_ENV === 'development') {
  const seedDatabase = async () => {
    try {
      console.log('🌱 Running database seeder...');
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      const { default: runSeeder } = await import('./seeder.js');
      await runSeeder();
      
      console.log('✅ Database seeding completed');
    } catch (error) {
      console.error('❌ Database seeding failed:', error);
    }
  };

  setTimeout(seedDatabase, 3000);
}

app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'CentLogic Restaurant API is running',
    timestamp: new Date().toISOString(),
    version: process.env.API_VERSION || 'v1',
    features: {
      websockets: true,
      printing: true,
      realtime: true
    }
  });
});

const apiVersion = process.env.API_VERSION || 'v1';
const apiBase = `/api/${apiVersion}`;

app.use(`${apiBase}/auth`, authRoutes);
app.use(`${apiBase}/restaurant`, restaurantRoutes);
app.use(`${apiBase}/subscriptions`, subscriptionRoutes);
app.use(`${apiBase}/tables`, tableRoutes);
app.use(`${apiBase}/menu`, menuRoutes);
app.use(`${apiBase}/orders`, orderRoutes);
app.use(`${apiBase}/payments`, paymentRoutes);
app.use(`${apiBase}/staff`, staffRoutes);
app.use(`${apiBase}/restaurants/:restaurantId/ingredients`, ingredientRoutes);
app.use(`${apiBase}/print`, printRoutes);
app.use(`${apiBase}/realtime`, realtimeRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV === 'development' || process.env.ENABLE_SWAGGER === 'true') {
  setupSwagger(app, PORT);
}

app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`
  });
});

app.use(errorHandler);

// HTTP server for WebSocket support
const server = http.createServer(app);
import('./realtime/printManager.js').then(mod => {
  mod.initPrintManager(server);
}).catch(err => console.error('Print manager init error', err.message));

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🏥 Health check at http://localhost:${PORT}/health`);
  console.log(`🔌 WebSocket endpoint: ws://localhost:${PORT}/ws`);
  console.log(`🖨️ Print management available at ${apiBase}/print`);
  console.log(`📡 Realtime features available at ${apiBase}/realtime`);
});

export default app;
