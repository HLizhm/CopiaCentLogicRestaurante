import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

import connectDB from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import restaurantRoutes from './routes/restaurantRoutes.js';
import tableRoutes from './routes/tableRoutes.js';
import menuRoutes from './routes/menuRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import staffRoutes from './routes/staffRoutes.js';
import ingredientRoutes from './routes/ingredientRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import { setupSwagger } from './docs/swagger.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Auto-seed database in development
if (process.env.NODE_ENV === 'development') {
  const seedDatabase = async () => {
    const seedFlagPath = path.join(process.cwd(), '.seeded');
    
    // Check if already seeded
    if (fs.existsSync(seedFlagPath)) {
      console.log('📊 Database already seeded, skipping...');
      return;
    }

    try {
      console.log('🌱 Running database seeder...');
      
      // Wait a bit for MongoDB to be fully ready
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Import and run seeder
      const { default: runSeeder } = await import('./seeder.js');
      await runSeeder();
      
      // Create seed flag file
      fs.writeFileSync(seedFlagPath, new Date().toISOString());
      console.log('✅ Database seeding completed');
    } catch (error) {
      console.error('❌ Database seeding failed:', error);
    }
  };

  // Run seeder after a delay to ensure MongoDB is ready
  setTimeout(seedDatabase, 3000);
}
connectDB();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'CentLogic Restaurant API is running',
    timestamp: new Date().toISOString(),
    version: process.env.API_VERSION || 'v1'
  });
});

// API routes
const apiVersion = process.env.API_VERSION || 'v1';
app.use(`/api/${apiVersion}/auth`, authRoutes);
app.use(`/api/${apiVersion}/restaurant`, restaurantRoutes);
app.use(`/api/${apiVersion}/tables`, tableRoutes);
app.use(`/api/${apiVersion}/menu`, menuRoutes);
app.use(`/api/${apiVersion}/orders`, orderRoutes);
app.use(`/api/${apiVersion}/payments`, paymentRoutes);
app.use(`/api/${apiVersion}/staff`, staffRoutes);
app.use(`/api/${apiVersion}/restaurants/:restaurantId/ingredients`, ingredientRoutes);

// Define PORT before using it
const PORT = process.env.PORT || 5000;

// Configurar Swagger - Solo en desarrollo o si está explícitamente habilitado
if (process.env.NODE_ENV === 'development' || process.env.ENABLE_SWAGGER === 'true') {
  setupSwagger(app, PORT);
}

// Handle undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`
  });
});

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🏥 Health check at http://localhost:${PORT}/health`);
});

export default app;
