import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from './models/Restaurant.js';
import User from './models/User.js';
import MenuItem from './models/MenuItem.js';
import Order from './models/Order.js';
import Payment from './models/Payment.js';
import Table from './models/Table.js';

// Load env vars
dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGODB_URI);

const restaurants = [
  {
    name: 'CentLogic Bistro',
    address: {
      street: '123 Main Street',
      city: 'Downtown',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    phone: '+1-555-0123',
    email: 'info@centlogicbistro.com',
    tables: [
      { number: 1, capacity: 2, status: 'available', location: 'indoor' },
      { number: 2, capacity: 4, status: 'available', location: 'indoor' },
      { number: 3, capacity: 6, status: 'available', location: 'indoor' },
      { number: 4, capacity: 2, status: 'available', location: 'outdoor' },
      { number: 5, capacity: 4, status: 'available', location: 'outdoor' },
      { number: 6, capacity: 8, status: 'available', location: 'private' },
      { number: 7, capacity: 4, status: 'occupied', location: 'indoor' },
      { number: 8, capacity: 2, status: 'reserved', location: 'indoor' }
    ],
    settings: {
      currency: 'USD',
      timezone: 'America/New_York',
      taxRate: 0.1,
      serviceCharge: 0.15,
      operatingHours: {
        monday: { open: '11:00', close: '22:00' },
        tuesday: { open: '11:00', close: '22:00' },
        wednesday: { open: '11:00', close: '22:00' },
        thursday: { open: '11:00', close: '22:00' },
        friday: { open: '11:00', close: '23:00' },
        saturday: { open: '10:00', close: '23:00' },
        sunday: { open: '10:00', close: '21:00' }
      }
    }
  }
];

const users = [
  {
    name: 'John Manager',
    email: 'manager@centlogic.com',
    password: 'password123',
    role: 'manager',
    isActive: true,
    profile: {
      firstName: 'John',
      lastName: 'Manager',
      phone: '+1-555-0001',
      hireDate: new Date('2023-01-15')
    }
  },
  {
    name: 'Sarah Cashier',
    email: 'cashier@centlogic.com',
    password: 'password123',
    role: 'cashier',
    isActive: true,
    profile: {
      firstName: 'Sarah',
      lastName: 'Cashier',
      phone: '+1-555-0002',
      hireDate: new Date('2023-03-10')
    }
  },
  {
    name: 'Mike Waiter',
    email: 'waiter@centlogic.com',
    password: 'password123',
    role: 'waiter',
    isActive: true,
    profile: {
      firstName: 'Mike',
      lastName: 'Waiter',
      phone: '+1-555-0003',
      hireDate: new Date('2023-05-20')
    },
    schedule: {
      workDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
      shifts: [
        { day: 'monday', startTime: '09:00', endTime: '17:00' },
        { day: 'tuesday', startTime: '09:00', endTime: '17:00' },
        { day: 'wednesday', startTime: '09:00', endTime: '17:00' },
        { day: 'thursday', startTime: '09:00', endTime: '17:00' },
        { day: 'friday', startTime: '09:00', endTime: '17:00' }
      ]
    }
  },
  {
    name: 'Lisa Waiter',
    email: 'waiter2@centlogic.com',
    password: 'password123',
    role: 'waiter',
    isActive: true,
    profile: {
      firstName: 'Lisa',
      lastName: 'Waiter',
      phone: '+1-555-0004',
      hireDate: new Date('2023-07-12')
    },
    schedule: {
      workDays: ['wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
      shifts: [
        { day: 'wednesday', startTime: '17:00', endTime: '23:00' },
        { day: 'thursday', startTime: '17:00', endTime: '23:00' },
        { day: 'friday', startTime: '17:00', endTime: '23:00' },
        { day: 'saturday', startTime: '10:00', endTime: '23:00' },
        { day: 'sunday', startTime: '10:00', endTime: '21:00' }
      ]
    }
  }
];

const menuItems = [
  // Appetizers
  {
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with Caesar dressing, croutons, and parmesan cheese',
    price: 12.99,
    category: 'appetizer',
    ingredients: ['romaine lettuce', 'caesar dressing', 'croutons', 'parmesan cheese'],
    preparationTime: 10,
    isAvailable: true
  },
  {
    name: 'Buffalo Wings',
    description: 'Spicy chicken wings served with celery and blue cheese dip',
    price: 14.99,
    category: 'appetizer',
    ingredients: ['chicken wings', 'buffalo sauce', 'celery', 'blue cheese'],
    preparationTime: 15,
    isAvailable: true
  },
  // Main courses
  {
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon grilled to perfection with lemon herbs',
    price: 28.99,
    category: 'main',
    ingredients: ['salmon', 'lemon', 'herbs', 'olive oil'],
    preparationTime: 20,
    isAvailable: true
  },
  {
    name: 'Beef Burger',
    description: 'Juicy beef patty with lettuce, tomato, onion, and fries',
    price: 18.99,
    category: 'main',
    ingredients: ['beef patty', 'lettuce', 'tomato', 'onion', 'fries'],
    preparationTime: 15,
    isAvailable: true
  },
  {
    name: 'Margherita Pizza',
    description: 'Traditional pizza with tomato sauce, mozzarella, and fresh basil',
    price: 16.99,
    category: 'main',
    ingredients: ['pizza dough', 'tomato sauce', 'mozzarella', 'basil'],
    preparationTime: 18,
    isAvailable: true
  },
  // Desserts
  {
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with chocolate frosting',
    price: 8.99,
    category: 'dessert',
    ingredients: ['chocolate', 'flour', 'eggs', 'sugar'],
    preparationTime: 5,
    isAvailable: true
  },
  {
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee and mascarpone',
    price: 9.99,
    category: 'dessert',
    ingredients: ['mascarpone', 'coffee', 'ladyfingers', 'cocoa'],
    preparationTime: 5,
    isAvailable: true
  },
  // Beverages
  {
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 4.99,
    category: 'beverage',
    ingredients: ['fresh oranges'],
    preparationTime: 2,
    isAvailable: true
  },
  {
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and foam',
    price: 5.99,
    category: 'beverage',
    ingredients: ['espresso', 'milk'],
    preparationTime: 3,
    isAvailable: true
  },
  {
    name: 'House Wine',
    description: 'Our signature red wine',
    price: 8.99,
    category: 'beverage',
    ingredients: ['red wine'],
    preparationTime: 1,
    isAvailable: true
  }
];

const importData = async () => {
  try {
    await Restaurant.deleteMany();
    await User.deleteMany();
    await MenuItem.deleteMany();
    await Order.deleteMany();
    await Payment.deleteMany();
    await Table.deleteMany();

    console.log('🗑️  Cleared existing data');

    // Create restaurant
    const createdRestaurant = await Restaurant.create(restaurants[0]);
    console.log('🏢 Restaurant created');

    // Create users with restaurant reference
    const usersWithRestaurant = users.map(user => ({
      ...user,
      restaurantId: createdRestaurant._id
    }));
    
    const createdUsers = await User.create(usersWithRestaurant);
    console.log('👥 Users created');

    // Find specific users for orders
    const manager = createdUsers.find(u => u.role === 'manager');
    const waiter = createdUsers.find(u => u.role === 'waiter');
    const cashier = createdUsers.find(u => u.role === 'cashier');

    // Create menu items with restaurant reference
    const menuItemsWithRestaurant = menuItems.map(item => ({
      ...item,
      restaurantId: createdRestaurant._id
    }));
    
    const createdMenuItems = await MenuItem.create(menuItemsWithRestaurant);
    console.log('🍽️  Menu items created');

    // Create sample orders
    const sampleOrders = [
      {
        orderNumber: 'ORD-2024-001',
        restaurantId: createdRestaurant._id,
        tableNumber: 1,
        waiterId: waiter._id,
        items: [
          {
            menuItem: createdMenuItems.find(m => m.name === 'Caesar Salad')._id,
            quantity: 1,
            price: 12.99,
            specialInstructions: 'Extra croutons'
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Grilled Salmon')._id,
            quantity: 1,
            price: 28.99,
            specialInstructions: 'Medium well'
          }
        ],
        status: 'served',
        totalAmount: 41.98,
        isPaid: true,
        orderTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        notes: 'Customer enjoyed the meal'
      },
      {
        orderNumber: 'ORD-2024-002',
        restaurantId: createdRestaurant._id,
        tableNumber: 3,
        waiterId: waiter._id,
        items: [
          {
            menuItem: createdMenuItems.find(m => m.name === 'Buffalo Wings')._id,
            quantity: 2,
            price: 14.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Beef Burger')._id,
            quantity: 2,
            price: 18.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Cappuccino')._id,
            quantity: 2,
            price: 5.99
          }
        ],
        status: 'ready',
        totalAmount: 79.96,
        isPaid: false,
        orderTime: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        notes: 'Ready for pickup'
      },
      {
        orderNumber: 'ORD-2024-003',
        restaurantId: createdRestaurant._id,
        tableNumber: 7,
        waiterId: waiter._id,
        items: [
          {
            menuItem: createdMenuItems.find(m => m.name === 'Margherita Pizza')._id,
            quantity: 1,
            price: 16.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'House Wine')._id,
            quantity: 2,
            price: 8.99
          }
        ],
        status: 'preparing',
        totalAmount: 34.97,
        isPaid: false,
        orderTime: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        notes: 'Pizza in oven'
      }
    ];

    const createdOrders = await Order.create(sampleOrders);
    console.log('📝 Sample orders created');

    // Create sample payments for paid orders
    const paidOrder = createdOrders.find(o => o.isPaid);
    if (paidOrder) {
      const samplePayment = {
        orderId: paidOrder._id,
        restaurantId: createdRestaurant._id,
        amount: paidOrder.totalAmount,
        paymentMethod: 'card',
        status: 'completed',
        transactionId: 'txn_' + Date.now(),
        processedBy: cashier._id,
        cardDetails: {
          last4: '1234',
          brand: 'visa',
          expiryMonth: 12,
          expiryYear: 2025
        },
        notes: 'Successful payment',
        processedAt: new Date(Date.now() - 90 * 60 * 1000) // 1.5 hours ago
      };

      await Payment.create(samplePayment);
      console.log('💳 Sample payment created');
    }

    // Create standalone tables (in addition to restaurant embedded tables)
    const standaloneTables = [
      {
        number: 9,
        capacity: 6,
        status: 'maintenance',
        location: 'indoor',
        restaurantId: createdRestaurant._id,
        notes: 'Chair needs repair'
      },
      {
        number: 10,
        capacity: 4,
        status: 'available',
        location: 'outdoor',
        restaurantId: createdRestaurant._id,
        assignedWaiter: waiter._id
      }
    ];

    await Table.create(standaloneTables);
    console.log('🪑 Standalone tables created');

    console.log('\\n✅ Data imported successfully!');
    console.log('\\n--- 🔑 Test Credentials ---');
    console.log('👨‍💼 Manager: manager@centlogic.com / password123');
    console.log('💰 Cashier: cashier@centlogic.com / password123');
    console.log('🍽️  Waiter 1: waiter@centlogic.com / password123');
    console.log('🍽️  Waiter 2: waiter2@centlogic.com / password123');
    console.log('\\n--- 📊 Database IDs ---');
    console.log(`🏢 Restaurant ID: ${createdRestaurant._id}`);
    console.log(`👥 Created ${createdUsers.length} users`);
    console.log(`🍽️  Created ${createdMenuItems.length} menu items`);
    console.log(`📝 Created ${createdOrders.length} sample orders`);
    console.log('\\n--- 🌐 API Access ---');
    console.log('📚 API Documentation: http://localhost:5000/api-docs');
    console.log('🔍 Health Check: http://localhost:5000/health');
    console.log('🏠 Base API URL: http://localhost:5000/api/v1');
    
    process.exit();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Restaurant.deleteMany();
    await User.deleteMany();
    await MenuItem.deleteMany();
    await Order.deleteMany();
    await Payment.deleteMany();
    await Table.deleteMany();

    console.log('🗑️  All data destroyed successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Data destruction failed:', error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
