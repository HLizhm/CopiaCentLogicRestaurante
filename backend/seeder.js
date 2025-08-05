/**
 * @fileoverview Seeder para poblar la base de datos con datos de prueba
 * @description Genera datos de ejemplo para restaurantes, usuarios, ingredientes, elementos del menú, órdenes y pagos
 * @author CentLogic Team
 * @version 2.0.0
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from './models/Restaurant.js';
import User from './models/User.js';
import MenuItem from './models/MenuItem.js';
import Ingredient from './models/Ingredient.js';
import Order from './models/Order.js';
import Payment from './models/Payment.js';
import Table from './models/Table.js';
import Subscription from './models/Subscription.js';

// Cargar variables de entorno
dotenv.config();

// Conectar a la base de datos
mongoose.connect(process.env.MONGODB_URI);

/**
 * Datos de restaurantes de ejemplo
 * @type {Array<Object>}
 */
const restaurants = [
  {
    name: 'CentLogic Bistro',
    address: '123 Calle Principal, Centro, NY 10001, USA',
    phone: '+1-555-0123',
    email: 'info@centlogicbistro.com',
    tables: [
      { number: 1, capacity: 2, status: 'disponible', location: 'interior' },
      { number: 2, capacity: 4, status: 'disponible', location: 'interior' },
      { number: 3, capacity: 6, status: 'disponible', location: 'interior' },
      { number: 4, capacity: 2, status: 'disponible', location: 'exterior' },
      { number: 5, capacity: 4, status: 'disponible', location: 'exterior' },
      { number: 6, capacity: 8, status: 'disponible', location: 'privado' },
      { number: 7, capacity: 4, status: 'ocupada', location: 'interior' },
      { number: 8, capacity: 2, status: 'reservada', location: 'interior' }
    ],
    settings: {
      currency: 'USD',
      timezone: 'America/New_York',
      taxRate: 0.1
    }
  }
];

/**
 * Planes de suscripción disponibles
 * @type {Array<Object>}
 */
const subscriptions = [
  {
    name: 'tier1',
    displayName: 'Plan Básico',
    description: 'Plan ideal para restaurantes pequeños que están empezando su negocio',
    price: {
      monthly: 299,
      yearly: 2990 // ~10 meses de precio
    },
    limits: {
      waiters: { max: 1 },
      devices: { pos: 1, tablets: 1, unlimited: false },
      menuItems: { total: 200, perCategory: 50 },
      inventory: { enabled: false, basic: false, advanced: false, suppliers: false },
      reports: { daily: true, weekly: false, monthly: false, advanced: false, unlimited: false },
      support: { type: 'email', responseTime: '24-48 horas' },
      backup: { type: 'manual' },
      digitalPayments: false,
      branches: { max: 1 },
      reservations: { enabled: false },
      orderCustomization: { level: 'notes' },
      training: { included: true, personalized: false }
    },
    features: [
      { name: 'POS básico', description: '1 terminal de punto de venta incluido', enabled: true },
      { name: 'Tablet para meseros', description: '1 tablet para tomar órdenes', enabled: true },
      { name: 'Menú digital', description: 'Hasta 200 elementos (50 por categoría)', enabled: true },
      { name: 'Reportes diarios', description: 'Reportes básicos de ventas diarias', enabled: true },
      { name: 'Soporte por email', description: 'Atención al cliente por correo electrónico', enabled: true },
      { name: 'Capacitación básica', description: 'Entrenamiento inicial para el sistema', enabled: true }
    ],
    isActive: true,
    isPopular: false,
    order: 1
  },
  {
    name: 'tier2',
    displayName: 'Plan Profesional',
    description: 'Plan profesional para restaurantes en crecimiento y expansión',
    price: {
      monthly: 599,
      yearly: 5990
    },
    limits: {
      waiters: { max: 3 },
      devices: { pos: 1, tablets: 2, unlimited: false },
      menuItems: { total: 200, perCategory: -1 },
      inventory: { enabled: true, basic: true, advanced: false, suppliers: false },
      reports: { daily: true, weekly: true, monthly: true, advanced: false, unlimited: false },
      support: { type: 'chat', responseTime: '2-4 horas' },
      backup: { type: 'semanal' },
      digitalPayments: true,
      branches: { max: 1 },
      reservations: { enabled: false },
      orderCustomization: { level: 'básico' },
      training: { included: false, personalized: false }
    },
    features: [
      { name: 'POS avanzado', description: '1 terminal con funciones profesionales', enabled: true },
      { name: 'Tablets para meseros', description: '2 tablets para optimizar el servicio', enabled: true },
      { name: 'Menú ilimitado por categoría', description: 'Hasta 200 elementos totales', enabled: true },
      { name: 'Inventario básico', description: 'Control de stock y productos básico', enabled: true },
      { name: 'Reportes avanzados', description: 'Análisis semanales y mensuales', enabled: true },
      { name: 'Pagos digitales', description: 'Integración con métodos de pago modernos', enabled: true },
      { name: 'Soporte por chat', description: 'Atención en tiempo real por chat', enabled: true },
      { name: 'Backup automático', description: 'Respaldo semanal de información', enabled: true }
    ],
    isActive: true,
    isPopular: true,
    order: 2
  },
  {
    name: 'tier3',
    displayName: 'Plan Avanzado',
    description: 'Plan completo para restaurantes establecidos con múltiples operaciones',
    price: {
      monthly: 999,
      yearly: 9990
    },
    limits: {
      waiters: { max: 7 },
      devices: { pos: -1, tablets: -1, unlimited: true },
      menuItems: { total: -1, perCategory: -1 },
      inventory: { enabled: true, basic: true, advanced: true, suppliers: true },
      reports: { daily: true, weekly: true, monthly: true, advanced: true, unlimited: false },
      support: { type: 'telefono', responseTime: '1-2 horas' },
      backup: { type: 'diario' },
      digitalPayments: true,
      branches: { max: 2 },
      reservations: { enabled: true },
      orderCustomization: { level: 'avanzado' },
      training: { included: false, personalized: false }
    },
    features: [
      { name: 'POS ilimitados', description: 'Dispositivos punto de venta sin límite', enabled: true },
      { name: 'Tablets ilimitadas', description: 'Tablets para meseros sin restricciones', enabled: true },
      { name: 'Menú completamente ilimitado', description: 'Sin límites en elementos o categorías', enabled: true },
      { name: 'Inventario avanzado', description: 'Control total con gestión de proveedores', enabled: true },
      { name: 'Analytics avanzados', description: 'Métricas y análisis detallados del negocio', enabled: true },
      { name: 'Hasta 2 sucursales', description: 'Gestión de múltiples ubicaciones', enabled: true },
      { name: 'Sistema de reservaciones', description: 'Gestión completa de reservas de mesas', enabled: true },
      { name: 'Soporte telefónico', description: 'Atención prioritaria por teléfono', enabled: true },
      { name: 'Backup diario', description: 'Respaldo automático todos los días', enabled: true }
    ],
    isActive: true,
    isPopular: false,
    order: 3
  },
  {
    name: 'enterprise',
    displayName: 'Plan Empresa',
    description: 'Solución empresarial para cadenas de restaurantes y franquicias',
    price: {
      monthly: 1999,
      yearly: 19990
    },
    limits: {
      waiters: { max: -1 },
      devices: { pos: -1, tablets: -1, unlimited: true },
      menuItems: { total: -1, perCategory: -1 },
      inventory: { enabled: true, basic: true, advanced: true, suppliers: true },
      reports: { daily: true, weekly: true, monthly: true, advanced: true, unlimited: true },
      support: { type: 'dedicado', responseTime: '24/7' },
      backup: { type: 'continuo' },
      digitalPayments: true,
      branches: { max: -1 },
      reservations: { enabled: true },
      orderCustomization: { level: 'completo' },
      training: { included: true, personalized: true }
    },
    features: [
      { name: 'Todo ilimitado', description: 'Sin límites en dispositivos, meseros o elementos', enabled: true },
      { name: 'Sucursales ilimitadas', description: 'Gestión sin límites de ubicaciones', enabled: true },
      { name: 'Inventario empresarial', description: 'Control avanzado e ilimitado de inventario', enabled: true },
      { name: 'Analytics completos', description: 'Reportes y análisis sin restricciones', enabled: true },
      { name: 'Soporte dedicado', description: 'Equipo de soporte exclusivo 24/7', enabled: true },
      { name: 'Backup continuo', description: 'Sincronización continua en la nube', enabled: true },
      { name: 'Personalización completa', description: 'Customización total del sistema', enabled: true },
      { name: 'Capacitación personalizada', description: 'Entrenamiento especializado incluido', enabled: true },
      { name: 'API empresarial', description: 'Integraciones personalizadas disponibles', enabled: true }
    ],
    isActive: true,
    isPopular: false,
    order: 4
  }
];

/**
 * Usuarios de prueba del sistema
 * @type {Array<Object>}
 */
const users = [
  {
    name: 'Juan Gerente',
    email: 'gerente@centlogic.com',
    password: 'password123',
    role: 'gerente',
    isActive: true,
    profile: {
      firstName: 'Juan',
      lastName: 'Gerente',
      phone: '+1-555-0001',
      hireDate: new Date('2023-01-15')
    }
  },
  {
    name: 'Sarah Cajera',
    email: 'cajera@centlogic.com',
    password: 'password123',
    role: 'cajero',
    isActive: true,
    profile: {
      firstName: 'Sarah',
      lastName: 'Cajera',
      phone: '+1-555-0002',
      hireDate: new Date('2023-03-10')
    }
  },
  {
    name: 'Miguel Mesero',
    email: 'mesero@centlogic.com',
    password: 'password123',
    role: 'mesero',
    isActive: true,
    profile: {
      firstName: 'Miguel',
      lastName: 'Mesero',
      phone: '+1-555-0003',
      hireDate: new Date('2023-05-20')
    },
    schedule: {
      workDays: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'],
      shifts: [
        { day: 'lunes', startTime: '09:00', endTime: '17:00' },
        { day: 'martes', startTime: '09:00', endTime: '17:00' },
        { day: 'miercoles', startTime: '09:00', endTime: '17:00' },
        { day: 'jueves', startTime: '09:00', endTime: '17:00' },
        { day: 'viernes', startTime: '09:00', endTime: '17:00' }
      ]
    }
  },
  {
    name: 'Lisa Mesera',
    email: 'mesera@centlogic.com',
    password: 'password123',
    role: 'mesero',
    isActive: true,
    profile: {
      firstName: 'Lisa',
      lastName: 'Mesera',
      phone: '+1-555-0004',
      hireDate: new Date('2023-07-12')
    },
    schedule: {
      workDays: ['miercoles', 'jueves', 'viernes', 'sabado', 'domingo'],
      shifts: [
        { day: 'miercoles', startTime: '17:00', endTime: '23:00' },
        { day: 'jueves', startTime: '17:00', endTime: '23:00' },
        { day: 'viernes', startTime: '17:00', endTime: '23:00' },
        { day: 'sabado', startTime: '10:00', endTime: '23:00' },
        { day: 'domingo', startTime: '10:00', endTime: '21:00' }
      ]
    }
  }
];

/**
 * Elementos del menú de ejemplo
 * @type {Array<Object>}
 */
const menuItems = [
  // Entradas
  {
    name: 'Ensalada César',
    description: 'Lechuga romana fresca con aderezo césar, crutones y queso parmesano',
    price: 12.99,
    category: 'entrada',
    ingredients: ['lechuga romana', 'aderezo césar', 'crutones', 'queso parmesano'],
    preparationTime: 10,
    isAvailable: true
  },
  {
    name: 'Alitas Búfalo',
    description: 'Alitas de pollo picantes servidas con apio y salsa de queso azul',
    price: 14.99,
    category: 'entrada',
    ingredients: ['alitas de pollo', 'salsa búfalo', 'apio', 'queso azul'],
    preparationTime: 15,
    isAvailable: true
  },
  // Platos principales
  {
    name: 'Salmón a la Parrilla',
    description: 'Salmón del Atlántico fresco asado a la perfección con hierbas de limón',
    price: 28.99,
    category: 'principal',
    ingredients: ['salmón', 'limón', 'hierbas', 'aceite de oliva'],
    preparationTime: 20,
    isAvailable: true
  },
  {
    name: 'Hamburguesa de Res',
    description: 'Jugosa hamburguesa de res con lechuga, tomate, cebolla y papas fritas',
    price: 18.99,
    category: 'principal',
    ingredients: ['carne de res', 'lechuga', 'tomate', 'cebolla', 'papas fritas'],
    preparationTime: 15,
    isAvailable: true
  },
  {
    name: 'Pizza Margarita',
    description: 'Pizza tradicional con salsa de tomate, mozzarella y albahaca fresca',
    price: 16.99,
    category: 'principal',
    ingredients: ['masa de pizza', 'salsa de tomate', 'mozzarella', 'albahaca'],
    preparationTime: 18,
    isAvailable: true
  },
  // Postres
  {
    name: 'Pastel de Chocolate',
    description: 'Rico pastel de chocolate con glaseado de chocolate',
    price: 8.99,
    category: 'postre',
    ingredients: ['chocolate', 'harina', 'huevos', 'azúcar'],
    preparationTime: 5,
    isAvailable: true
  },
  {
    name: 'Tiramisú',
    description: 'Postre italiano clásico con café y mascarpone',
    price: 9.99,
    category: 'postre',
    ingredients: ['mascarpone', 'café', 'bizcochos', 'cacao'],
    preparationTime: 5,
    isAvailable: true
  },
  // Bebidas
  {
    name: 'Jugo de Naranja Natural',
    description: 'Jugo de naranja recién exprimido',
    price: 4.99,
    category: 'bebida',
    ingredients: ['naranjas frescas'],
    preparationTime: 2,
    isAvailable: true
  },
  {
    name: 'Cappuccino',
    description: 'Espresso con leche vaporizada y espuma',
    price: 5.99,
    category: 'bebida',
    ingredients: ['espresso', 'leche'],
    preparationTime: 3,
    isAvailable: true
  },
  {
    name: 'Vino de la Casa',
    description: 'Nuestro vino tinto especial de la casa',
    price: 8.99,
    category: 'bebida',
    ingredients: ['vino tinto'],
    preparationTime: 1,
    isAvailable: true
  }
];

/**
 * Función principal para importar datos de prueba a la base de datos
 * @async
 * @function importData
 * @description Puebla la base de datos con datos de ejemplo para desarrollo y testing
 * @throws {Error} Si ocurre un error durante el proceso de seeding
 * @returns {Promise<void>}
 */
const importData = async () => {
  try {
    // Verificar flag de forzar seeding en el entorno
    const forceSeeding = process.env.FORCE_SEEDING === 'true';
    
    if (!forceSeeding) {
      // Verificar si ya existen datos en la base de datos
      const existingRestaurants = await Restaurant.countDocuments();
      const existingUsers = await User.countDocuments();
      const existingSubscriptions = await Subscription.countDocuments();
      const existingMenuItems = await MenuItem.countDocuments();
      const existingOrders = await Order.countDocuments();
      
      const hasAnyData = existingRestaurants > 0 || existingUsers > 0 || existingSubscriptions > 0 || existingMenuItems > 0 || existingOrders > 0;
      
      if (hasAnyData) {
        console.log('📊 Los datos ya existen, omitiendo el seeding...');
        console.log(`   - Restaurantes: ${existingRestaurants}`);
        console.log(`   - Usuarios: ${existingUsers}`);
        console.log(`   - Suscripciones: ${existingSubscriptions}`);
        console.log(`   - Elementos del menú: ${existingMenuItems}`);
        console.log(`   - Órdenes: ${existingOrders}`);
        console.log('💡 Para forzar el seeding, establece FORCE_SEEDING=true en el entorno');
        return;
      }
    } else {
      console.log('🔄 Seeding forzado habilitado, limpiando todos los datos...');
    }

    // Solo limpiar datos si realmente vamos a hacer seeding (sin datos existentes o flag de forzar)
    console.log('🗑️  Limpiando colecciones para el seeding...');
    await Restaurant.deleteMany();
    await User.deleteMany();
    await MenuItem.deleteMany();
    await Order.deleteMany();
    await Payment.deleteMany();
    await Table.deleteMany();
    await Subscription.deleteMany();

    console.log('🗑️  Datos existentes eliminados exitosamente');

    // Primero crear los planes de suscripción
    console.log('🌱 Creando planes de suscripción...');
    const createdSubscriptions = await Subscription.insertMany(subscriptions);
    console.log(`✅ Se crearon ${createdSubscriptions.length} planes de suscripción`);
    
    // Registrar planes creados
    createdSubscriptions.forEach(sub => {
      console.log(`   - ${sub.displayName} (${sub.name}): $${sub.price.monthly}/mes`);
    });

    // Crear propietario primero
    console.log('👤 Creando propietario del restaurante...');
    const owner = await User.create({
      name: 'Propietario Restaurante',
      email: 'propietario@centlogic.com',
      password: 'password123',
      role: 'owner',
      isActive: true
    });
    console.log('✅ Propietario creado exitosamente');

    // Crear restaurante con referencia al propietario
    const restaurantWithOwner = {
      ...restaurants[0],
      ownerId: owner._id
    };
    const createdRestaurant = await Restaurant.create(restaurantWithOwner);
    console.log('🏢 Restaurante creado exitosamente');

    // Crear usuarios del staff con referencia al restaurante
    const usersWithRestaurant = users.map(user => ({
      ...user,
      restaurantId: createdRestaurant._id
    }));
    
    const createdUsers = await User.create(usersWithRestaurant);
    console.log('👥 Usuarios del staff creados exitosamente');

    // Encontrar usuarios específicos para las órdenes
    const manager = createdUsers.find(u => u.role === 'gerente');
    const waiter = createdUsers.find(u => u.role === 'mesero');
    const cashier = createdUsers.find(u => u.role === 'cajero');

    // Crear ingredientes con referencia al restaurante
    const ingredients = [
      // Proteínas
      { name: 'Pechuga de Pollo', category: 'proteina', basePrice: 0.05, unit: 'gramo', stockQuantity: 5000, minStockLevel: 500, allergens: [], nutritionalInfo: { calories: 1.65, protein: 0.31, carbs: 0, fat: 0.036 } },
      { name: 'Filete de Salmón', category: 'mariscos', basePrice: 0.12, unit: 'gramo', stockQuantity: 2000, minStockLevel: 200, allergens: ['pescado'], nutritionalInfo: { calories: 2.08, protein: 0.25, carbs: 0, fat: 0.12 } },
      { name: 'Carne Molida de Res', category: 'carne', basePrice: 0.08, unit: 'gramo', stockQuantity: 3000, minStockLevel: 300, allergens: [], nutritionalInfo: { calories: 2.5, protein: 0.26, carbs: 0, fat: 0.17 } },
      { name: 'Camarones', category: 'mariscos', basePrice: 0.15, unit: 'gramo', stockQuantity: 1000, minStockLevel: 100, allergens: ['mariscos'], nutritionalInfo: { calories: 0.85, protein: 0.20, carbs: 0, fat: 0.01 } },
      { name: 'Pechuga de Pavo', category: 'proteina', basePrice: 0.06, unit: 'gramo', stockQuantity: 2500, minStockLevel: 250, allergens: [], nutritionalInfo: { calories: 1.35, protein: 0.29, carbs: 0, fat: 0.02 } },
      
      // Verduras
      { name: 'Lechuga Romana', category: 'verdura', basePrice: 0.008, unit: 'gramo', stockQuantity: 3000, minStockLevel: 300, allergens: [], nutritionalInfo: { calories: 0.17, protein: 0.013, carbs: 0.033, fat: 0.003 } },
      { name: 'Tomates', category: 'verdura', basePrice: 0.01, unit: 'gramo', stockQuantity: 4000, minStockLevel: 400, allergens: [], nutritionalInfo: { calories: 0.18, protein: 0.009, carbs: 0.039, fat: 0.002 } },
      { name: 'Cebollas Rojas', category: 'verdura', basePrice: 0.006, unit: 'gramo', stockQuantity: 2500, minStockLevel: 250, allergens: [], nutritionalInfo: { calories: 0.4, protein: 0.011, carbs: 0.093, fat: 0.001 } },
      { name: 'Pimientos', category: 'verdura', basePrice: 0.015, unit: 'gramo', stockQuantity: 2000, minStockLevel: 200, allergens: [], nutritionalInfo: { calories: 0.31, protein: 0.01, carbs: 0.07, fat: 0.003 } },
      { name: 'Champiñones', category: 'verdura', basePrice: 0.025, unit: 'gramo', stockQuantity: 1500, minStockLevel: 150, allergens: [], nutritionalInfo: { calories: 0.22, protein: 0.031, carbs: 0.033, fat: 0.003 } },
      { name: 'Aguacate', category: 'fruta', basePrice: 0.035, unit: 'gramo', stockQuantity: 1000, minStockLevel: 100, allergens: [], nutritionalInfo: { calories: 1.6, protein: 0.02, carbs: 0.085, fat: 0.147 } },
      { name: 'Espinacas', category: 'verdura', basePrice: 0.012, unit: 'gramo', stockQuantity: 2000, minStockLevel: 200, allergens: [], nutritionalInfo: { calories: 0.23, protein: 0.029, carbs: 0.036, fat: 0.004 } },
      
      // Lácteos
      { name: 'Queso Mozzarella', category: 'lacteo', basePrice: 0.055, unit: 'gramo', stockQuantity: 1500, minStockLevel: 150, allergens: ['lacteo'], nutritionalInfo: { calories: 2.8, protein: 0.25, carbs: 0.02, fat: 0.22 } },
      { name: 'Queso Parmesano', category: 'lacteo', basePrice: 0.08, unit: 'gramo', stockQuantity: 800, minStockLevel: 80, allergens: ['lacteo'], nutritionalInfo: { calories: 4.31, protein: 0.38, carbs: 0.04, fat: 0.29 } },
      { name: 'Queso Cheddar', category: 'lacteo', basePrice: 0.06, unit: 'gramo', stockQuantity: 1200, minStockLevel: 120, allergens: ['lacteo'], nutritionalInfo: { calories: 4.03, protein: 0.25, carbs: 0.013, fat: 0.33 } },
      { name: 'Crema Espesa', category: 'lacteo', basePrice: 0.01, unit: 'ml', stockQuantity: 2000, minStockLevel: 300, allergens: ['lacteo'], nutritionalInfo: { calories: 3.45, protein: 0.024, carbs: 0.028, fat: 0.37 } },
      { name: 'Mantequilla', category: 'lacteo', basePrice: 0.03, unit: 'gramo', stockQuantity: 1000, minStockLevel: 150, allergens: ['lacteo'], nutritionalInfo: { calories: 7.17, protein: 0.009, carbs: 0.006, fat: 0.81 } },
      
      // Granos y Carbohidratos
      { name: 'Pasta', category: 'grano', basePrice: 0.004, unit: 'gramo', stockQuantity: 4500, minStockLevel: 450, allergens: ['gluten'], nutritionalInfo: { calories: 1.31, protein: 0.05, carbs: 0.25, fat: 0.009 } },
      { name: 'Arroz', category: 'grano', basePrice: 0.003, unit: 'gramo', stockQuantity: 6000, minStockLevel: 600, allergens: [], nutritionalInfo: { calories: 1.3, protein: 0.027, carbs: 0.28, fat: 0.003 } },
      { name: 'Quinoa', category: 'grano', basePrice: 0.008, unit: 'gramo', stockQuantity: 2000, minStockLevel: 200, allergens: [], nutritionalInfo: { calories: 1.2, protein: 0.044, carbs: 0.22, fat: 0.019 } },
      { name: 'Pan Rallado', category: 'grano', basePrice: 0.03, unit: 'gramo', stockQuantity: 800, minStockLevel: 100, allergens: ['gluten'], nutritionalInfo: { calories: 3.95, protein: 0.13, carbs: 0.72, fat: 0.053 } },
      
      // Hierbas y Especias
      { name: 'Albahaca', category: 'hierba', basePrice: 0.10, unit: 'gramo', stockQuantity: 200, minStockLevel: 20, allergens: [], nutritionalInfo: { calories: 0.22, protein: 0.031, carbs: 0.026, fat: 0.006 } },
      { name: 'Orégano', category: 'hierba', basePrice: 0.08, unit: 'gramo', stockQuantity: 150, minStockLevel: 15, allergens: [], nutritionalInfo: { calories: 2.65, protein: 0.09, carbs: 0.69, fat: 0.043 } },
      { name: 'Ajo', category: 'especia', basePrice: 0.02, unit: 'gramo', stockQuantity: 800, minStockLevel: 80, allergens: [], nutritionalInfo: { calories: 1.49, protein: 0.064, carbs: 0.33, fat: 0.005 } },
      { name: 'Pimienta Negra', category: 'especia', basePrice: 0.20, unit: 'gramo', stockQuantity: 100, minStockLevel: 10, allergens: [], nutritionalInfo: { calories: 2.51, protein: 0.104, carbs: 0.641, fat: 0.033 } },
      { name: 'Sal', category: 'especia', basePrice: 0.01, unit: 'gramo', stockQuantity: 1000, minStockLevel: 100, allergens: [], nutritionalInfo: { calories: 0, protein: 0, carbs: 0, fat: 0 } },
      { name: 'Cilantro', category: 'hierba', basePrice: 0.12, unit: 'gramo', stockQuantity: 300, minStockLevel: 30, allergens: [], nutritionalInfo: { calories: 0.23, protein: 0.021, carbs: 0.037, fat: 0.005 } },
      
      // Salsas y Aceites
      { name: 'Aceite de Oliva', category: 'aceite', basePrice: 0.02, unit: 'ml', stockQuantity: 2000, minStockLevel: 200, allergens: [], nutritionalInfo: { calories: 8.84, protein: 0, carbs: 0, fat: 1 } },
      { name: 'Vinagre Balsámico', category: 'salsa', basePrice: 0.08, unit: 'ml', stockQuantity: 500, minStockLevel: 50, allergens: [], nutritionalInfo: { calories: 0.88, protein: 0.049, carbs: 0.17, fat: 0 } },
      { name: 'Aderezo César', category: 'salsa', basePrice: 0.06, unit: 'ml', stockQuantity: 800, minStockLevel: 100, allergens: ['lacteo', 'huevos'], nutritionalInfo: { calories: 1.68, protein: 0.04, carbs: 0.05, fat: 0.18 } },
      { name: 'Salsa Marinara', category: 'salsa', basePrice: 0.012, unit: 'ml', stockQuantity: 3000, minStockLevel: 300, allergens: [], nutritionalInfo: { calories: 0.29, protein: 0.016, carbs: 0.07, fat: 0.002 } },
      { name: 'Salsa Picante', category: 'salsa', basePrice: 0.05, unit: 'ml', stockQuantity: 600, minStockLevel: 60, allergens: [], nutritionalInfo: { calories: 0.05, protein: 0.002, carbs: 0.009, fat: 0.001 } },
      
      // Frutos Secos y Otros
      { name: 'Piñones', category: 'frutos_secos', basePrice: 0.25, unit: 'gramo', stockQuantity: 300, minStockLevel: 30, allergens: ['frutos_secos'], nutritionalInfo: { calories: 6.73, protein: 0.137, carbs: 0.134, fat: 0.684 } },
      { name: 'Nueces', category: 'frutos_secos', basePrice: 0.18, unit: 'gramo', stockQuantity: 400, minStockLevel: 40, allergens: ['frutos_secos'], nutritionalInfo: { calories: 6.54, protein: 0.154, carbs: 0.137, fat: 0.654 } },
      { name: 'Crutones', category: 'guarnicion', basePrice: 0.05, unit: 'gramo', stockQuantity: 600, minStockLevel: 60, allergens: ['gluten'], nutritionalInfo: { calories: 4.07, protein: 0.127, carbs: 0.653, fat: 0.135 } },
      { name: 'Limón', category: 'fruta', basePrice: 0.015, unit: 'gramo', stockQuantity: 1500, minStockLevel: 150, allergens: [], nutritionalInfo: { calories: 0.29, protein: 0.011, carbs: 0.092, fat: 0.003 } },
      { name: 'Lima', category: 'fruta', basePrice: 0.012, unit: 'gramo', stockQuantity: 1200, minStockLevel: 120, allergens: [], nutritionalInfo: { calories: 0.3, protein: 0.007, carbs: 0.106, fat: 0.002 } }
    ];

    const ingredientsWithRestaurant = ingredients.map(ingredient => ({
      ...ingredient,
      restaurantId: createdRestaurant._id,
      isAvailable: true,
      isActive: true
    }));
    
    const createdIngredients = await Ingredient.create(ingredientsWithRestaurant);
    console.log('🥕 Ingredientes creados exitosamente');

    // Crear elementos del menú con composición de ingredientes
    const enhancedMenuItems = [
      {
        name: 'Ensalada César',
        description: 'Lechuga romana fresca con parmesano, crutones y aderezo césar',
        basePrice: 5.00,
        category: 'entrada',
        preparationTime: 10,
        customizationOptions: {
          allowExtraIngredients: true,
          allowIngredientRemoval: true,
          allowIngredientSubstitution: false,
          maxExtraIngredients: 3,
          availableToppings: [
            { 
              ingredient: createdIngredients.find(i => i.name === 'Pechuga de Pollo')._id, 
              defaultPrice: 5.00, 
              isPopular: true 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Aguacate')._id, 
              defaultPrice: 2.50, 
              isPopular: true 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Camarones')._id, 
              defaultPrice: 4.00, 
              isPopular: false 
            }
          ]
        },
        ingredients: [
          { ingredient: createdIngredients.find(i => i.name === 'Lechuga Romana')._id, quantity: 150, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Queso Parmesano')._id, quantity: 30, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Crutones')._id, quantity: 25, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Aderezo César')._id, quantity: 40, isOptional: false }
        ]
      },
      {
        name: 'Salmón a la Parrilla',
        description: 'Salmón del Atlántico fresco asado a la perfección con hierbas',
        basePrice: 12.00,
        category: 'principal',
        preparationTime: 20,
        customizationOptions: {
          allowExtraIngredients: true,
          allowIngredientRemoval: true,
          allowIngredientSubstitution: true,
          maxExtraIngredients: 5
        },
        ingredients: [
          { ingredient: createdIngredients.find(i => i.name === 'Filete de Salmón')._id, quantity: 1, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Aceite de Oliva')._id, quantity: 15, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Ajo')._id, quantity: 5, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Limón')._id, quantity: 0.5, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Sal')._id, quantity: 2, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Pimienta Negra')._id, quantity: 1, isOptional: false }
        ]
      },
      {
        name: 'Pizza Margarita',
        description: 'Pizza clásica con salsa de tomate, mozzarella y albahaca fresca',
        basePrice: 8.00,
        category: 'principal',
        preparationTime: 15,
        customizationOptions: {
          allowExtraIngredients: true,
          allowIngredientRemoval: true,
          allowIngredientSubstitution: false,
          maxExtraIngredients: 4,
          availableToppings: [
            { 
              ingredient: createdIngredients.find(i => i.name === 'Champiñones')._id, 
              defaultPrice: 1.50, 
              isPopular: true 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Pimientos')._id, 
              defaultPrice: 1.00, 
              isPopular: true 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Cebollas Rojas')._id, 
              defaultPrice: 0.75, 
              isPopular: false 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Piñones')._id, 
              defaultPrice: 2.00, 
              isPopular: false 
            }
          ]
        },
        ingredients: [
          { ingredient: createdIngredients.find(i => i.name === 'Salsa Marinara')._id, quantity: 80, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Queso Mozzarella')._id, quantity: 120, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Albahaca')._id, quantity: 5, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Tomates')._id, quantity: 50, isOptional: true }
        ]
      },
      {
        name: 'Pasta de Pollo',
        description: 'Pechuga de pollo tierna con pasta en salsa cremosa',
        basePrice: 6.00,
        category: 'principal',
        preparationTime: 18,
        customizationOptions: {
          allowExtraIngredients: true,
          allowIngredientRemoval: true,
          allowIngredientSubstitution: true,
          maxExtraIngredients: 3
        },
        ingredients: [
          { ingredient: createdIngredients.find(i => i.name === 'Pechuga de Pollo')._id, quantity: 1, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Pasta')._id, quantity: 120, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Crema Espesa')._id, quantity: 100, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Queso Parmesano')._id, quantity: 40, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Ajo')._id, quantity: 3, isOptional: true }
        ]
      },
      {
        name: 'Tostada de Aguacate',
        description: 'Pan tostado cubierto con aguacate fresco y condimentos',
        basePrice: 3.00,
        category: 'entrada',
        preparationTime: 8,
        customizationOptions: {
          allowExtraIngredients: true,
          allowIngredientRemoval: true,
          allowIngredientSubstitution: false,
          maxExtraIngredients: 3
        },
        ingredients: [
          { ingredient: createdIngredients.find(i => i.name === 'Aguacate')._id, quantity: 1, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Sal')._id, quantity: 1, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Pimienta Negra')._id, quantity: 0.5, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Limón')._id, quantity: 0.25, isOptional: true }
        ]
      }
    ];

    // Crear elementos del menú con referencia al restaurante
    const menuItemsWithRestaurant = enhancedMenuItems.map(item => ({
      ...item,
      restaurantId: createdRestaurant._id
    }));
    
    const createdMenuItems = await MenuItem.create(menuItemsWithRestaurant);
    console.log('🍽️  Elementos del menú mejorados con ingredientes creados exitosamente');

    // Crear órdenes de ejemplo
    const sampleOrders = [
      {
        orderNumber: 'ORD-2024-001',
        restaurantId: createdRestaurant._id,
        tableNumber: 1,
        waiterId: waiter._id,
        items: [
          {
            menuItem: createdMenuItems.find(m => m.name === 'Ensalada César')._id,
            quantity: 1,
            basePrice: 12.99,
            finalPrice: 12.99,
            specialInstructions: 'Crutones extra'
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Salmón a la Parrilla')._id,
            quantity: 1,
            basePrice: 28.99,
            finalPrice: 28.99,
            specialInstructions: 'Término medio'
          }
        ],
        status: 'servido',
        isPaid: true,
        orderTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // Hace 2 horas
        notes: 'Cliente disfrutó la comida'
      },
      {
        orderNumber: 'ORD-2024-002',
        restaurantId: createdRestaurant._id,
        tableNumber: 3,
        waiterId: waiter._id,
        items: [
          {
            menuItem: createdMenuItems.find(m => m.name === 'Ensalada César')._id,
            quantity: 1,
            basePrice: 12.99,
            finalPrice: 12.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Pasta de Pollo')._id,
            quantity: 1,
            basePrice: 18.99,
            finalPrice: 18.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Tostada de Aguacate')._id,
            quantity: 1,
            basePrice: 5.99,
            finalPrice: 5.99
          }
        ],
        status: 'listo',
        isPaid: false,
        orderTime: new Date(Date.now() - 30 * 60 * 1000), // Hace 30 minutos
        notes: 'Listo para recoger'
      },
      {
        orderNumber: 'ORD-2024-003',
        restaurantId: createdRestaurant._id,
        tableNumber: 7,
        waiterId: waiter._id,
        items: [
          {
            menuItem: createdMenuItems.find(m => m.name === 'Pizza Margarita')._id,
            quantity: 1,
            basePrice: 16.99,
            finalPrice: 16.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Salmón a la Parrilla')._id,
            quantity: 1,
            basePrice: 28.99,
            finalPrice: 28.99
          }
        ],
        status: 'preparando',
        isPaid: false,
        orderTime: new Date(Date.now() - 15 * 60 * 1000), // Hace 15 minutos
        notes: 'Pizza en el horno'
      }
    ];

    const createdOrders = await Order.create(sampleOrders);
    console.log('📝 Órdenes de ejemplo creadas exitosamente');

    // Crear pagos de ejemplo para órdenes pagadas
    const paidOrder = createdOrders.find(o => o.isPaid);
    if (paidOrder) {
      const samplePayment = {
        orderId: paidOrder._id,
        restaurantId: createdRestaurant._id,
        amount: paidOrder.total,
        paymentMethod: 'tarjeta',
        status: 'completado',
        transactionId: 'txn_' + Date.now(),
        processedBy: cashier._id,
        cardDetails: {
          last4: '1234',
          brand: 'visa',
          expiryMonth: 12,
          expiryYear: 2025
        },
        notes: 'Pago exitoso',
        processedAt: new Date(Date.now() - 90 * 60 * 1000) // Hace 1.5 horas
      };

      await Payment.create(samplePayment);
      console.log('💳 Pago de ejemplo creado exitosamente');
    }

    // Crear mesas independientes (además de las mesas embebidas en el restaurante)
    const standaloneTables = [
      {
        number: 9,
        capacity: 6,
        status: 'mantenimiento',
        location: 'interior',
        restaurantId: createdRestaurant._id,
        notes: 'Silla necesita reparación'
      },
      {
        number: 10,
        capacity: 4,
        status: 'disponible',
        location: 'exterior',
        restaurantId: createdRestaurant._id,
        assignedWaiter: waiter._id
      }
    ];

    await Table.create(standaloneTables);
    console.log('🪑 Mesas independientes creadas exitosamente');

    console.log('\n✅ ¡Datos importados exitosamente!');
    console.log('\n--- 🔑 Credenciales de Prueba ---');
    console.log('👨‍💼 Gerente: gerente@centlogic.com / password123');
    console.log('💰 Cajero: cajera@centlogic.com / password123');
    console.log('🍽️  Mesero 1: mesero@centlogic.com / password123');
    console.log('🍽️  Mesera 2: mesera@centlogic.com / password123');
    console.log('👑 Propietario: propietario@centlogic.com / password123');
    console.log('\n--- 📊 IDs de Base de Datos ---');
    console.log(`🏢 ID del Restaurante: ${createdRestaurant._id}`);
    console.log(`👥 Se crearon ${createdUsers.length} usuarios`);
    console.log(`🍽️  Se crearon ${createdMenuItems.length} elementos del menú`);
    console.log(`📝 Se crearon ${createdOrders.length} órdenes de ejemplo`);
    console.log('\n--- 🌐 Acceso a la API ---');
    console.log('📚 Documentación de la API: http://localhost:5000/api-docs');
    console.log('🔍 Verificación de Salud: http://localhost:5000/health');
    console.log('🏠 URL Base de la API: http://localhost:5000/api/v1');
    
    // No salir cuando sea llamado desde server
    if (process.argv[1].includes('seeder.js')) {
      process.exit();
    }
  } catch (error) {
    console.error('❌ Error en el seeding:', error);
    if (process.argv[1].includes('seeder.js')) {
      process.exit(1);
    }
    throw error;
  }
};

/**
 * Función para eliminar todos los datos de la base de datos
 * @async
 * @function destroyData
 * @description Elimina completamente todos los datos de las colecciones para resetear la base de datos
 * @throws {Error} Si ocurre un error durante la eliminación de datos
 * @returns {Promise<void>}
 */
const destroyData = async () => {
  try {
    await Restaurant.deleteMany();
    await User.deleteMany();
    await MenuItem.deleteMany();
    await Order.deleteMany();
    await Payment.deleteMany();
    await Table.deleteMany();
    await Subscription.deleteMany();

    console.log('🗑️  ¡Todos los datos eliminados exitosamente!');
    process.exit();
  } catch (error) {
    console.error('❌ Error al eliminar datos:', error);
    process.exit(1);
  }
};

// Cuando se ejecuta directamente desde la línea de comandos
if (process.argv[1].includes('seeder.js')) {
  // Cargar variables de entorno cuando se ejecuta directamente
  dotenv.config();
  
  // Conectar a la base de datos cuando se ejecuta directamente
  mongoose.connect(process.env.MONGODB_URI);
  
  if (process.argv[2] === '-d') {
    destroyData();
  } else {
    importData();
  }
}

// Exportar para uso en server.js
export default importData;
