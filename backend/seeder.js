import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from './models/Restaurant.js';
import User from './models/User.js';
import MenuItem from './models/MenuItem.js';
import Ingredient from './models/Ingredient.js';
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
    address: '123 Main Street, Downtown, NY 10001, USA',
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

const users = [
  {
    name: 'John Manager',
    email: 'manager@centlogic.com',
    password: 'password123',
    role: 'gerente',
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
    role: 'cajero',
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
    role: 'mesero',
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
    role: 'mesero',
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
    category: 'entrada',
    ingredients: ['romaine lettuce', 'caesar dressing', 'croutons', 'parmesan cheese'],
    preparationTime: 10,
    isAvailable: true
  },
  {
    name: 'Buffalo Wings',
    description: 'Spicy chicken wings served with celery and blue cheese dip',
    price: 14.99,
    category: 'entrada',
    ingredients: ['chicken wings', 'buffalo sauce', 'celery', 'blue cheese'],
    preparationTime: 15,
    isAvailable: true
  },
  // Main courses
  {
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon grilled to perfection with lemon herbs',
    price: 28.99,
    category: 'principal',
    ingredients: ['salmon', 'lemon', 'herbs', 'olive oil'],
    preparationTime: 20,
    isAvailable: true
  },
  {
    name: 'Beef Burger',
    description: 'Juicy beef patty with lettuce, tomato, onion, and fries',
    price: 18.99,
    category: 'principal',
    ingredients: ['beef patty', 'lettuce', 'tomato', 'onion', 'fries'],
    preparationTime: 15,
    isAvailable: true
  },
  {
    name: 'Margherita Pizza',
    description: 'Traditional pizza with tomato sauce, mozzarella, and fresh basil',
    price: 16.99,
    category: 'principal',
    ingredients: ['pizza dough', 'tomato sauce', 'mozzarella', 'basil'],
    preparationTime: 18,
    isAvailable: true
  },
  // Desserts
  {
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with chocolate frosting',
    price: 8.99,
    category: 'postre',
    ingredients: ['chocolate', 'flour', 'eggs', 'sugar'],
    preparationTime: 5,
    isAvailable: true
  },
  {
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee and mascarpone',
    price: 9.99,
    category: 'postre',
    ingredients: ['mascarpone', 'coffee', 'ladyfingers', 'cocoa'],
    preparationTime: 5,
    isAvailable: true
  },
  // Beverages
  {
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 4.99,
    category: 'bebida',
    ingredients: ['fresh oranges'],
    preparationTime: 2,
    isAvailable: true
  },
  {
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and foam',
    price: 5.99,
    category: 'bebida',
    ingredients: ['espresso', 'milk'],
    preparationTime: 3,
    isAvailable: true
  },
  {
    name: 'House Wine',
    description: 'Our signature red wine',
    price: 8.99,
    category: 'bebida',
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
    const manager = createdUsers.find(u => u.role === 'gerente');
    const waiter = createdUsers.find(u => u.role === 'mesero');
    const cashier = createdUsers.find(u => u.role === 'cajero');

    // Create ingredients with restaurant reference
    const ingredients = [
      // Proteins
      { name: 'Chicken Breast', category: 'proteina', basePrice: 0.05, unit: 'gramo', stockQuantity: 5000, minStockLevel: 500, allergens: [], nutritionalInfo: { calories: 1.65, protein: 0.31, carbs: 0, fat: 0.036 } },
      { name: 'Salmon Fillet', category: 'mariscos', basePrice: 0.12, unit: 'gramo', stockQuantity: 2000, minStockLevel: 200, allergens: ['pescado'], nutritionalInfo: { calories: 2.08, protein: 0.25, carbs: 0, fat: 0.12 } },
      { name: 'Ground Beef', category: 'carne', basePrice: 0.08, unit: 'gramo', stockQuantity: 3000, minStockLevel: 300, allergens: [], nutritionalInfo: { calories: 2.5, protein: 0.26, carbs: 0, fat: 0.17 } },
      { name: 'Shrimp', category: 'mariscos', basePrice: 0.15, unit: 'gramo', stockQuantity: 1000, minStockLevel: 100, allergens: ['mariscos'], nutritionalInfo: { calories: 0.85, protein: 0.20, carbs: 0, fat: 0.01 } },
      { name: 'Turkey Breast', category: 'proteina', basePrice: 0.06, unit: 'gramo', stockQuantity: 2500, minStockLevel: 250, allergens: [], nutritionalInfo: { calories: 1.35, protein: 0.29, carbs: 0, fat: 0.02 } },
      
      // Vegetables
      { name: 'Romaine Lettuce', category: 'verdura', basePrice: 0.008, unit: 'gramo', stockQuantity: 3000, minStockLevel: 300, allergens: [], nutritionalInfo: { calories: 0.17, protein: 0.013, carbs: 0.033, fat: 0.003 } },
      { name: 'Tomatoes', category: 'verdura', basePrice: 0.01, unit: 'gramo', stockQuantity: 4000, minStockLevel: 400, allergens: [], nutritionalInfo: { calories: 0.18, protein: 0.009, carbs: 0.039, fat: 0.002 } },
      { name: 'Red Onions', category: 'verdura', basePrice: 0.006, unit: 'gramo', stockQuantity: 2500, minStockLevel: 250, allergens: [], nutritionalInfo: { calories: 0.4, protein: 0.011, carbs: 0.093, fat: 0.001 } },
      { name: 'Bell Peppers', category: 'verdura', basePrice: 0.015, unit: 'gramo', stockQuantity: 2000, minStockLevel: 200, allergens: [], nutritionalInfo: { calories: 0.31, protein: 0.01, carbs: 0.07, fat: 0.003 } },
      { name: 'Mushrooms', category: 'verdura', basePrice: 0.025, unit: 'gramo', stockQuantity: 1500, minStockLevel: 150, allergens: [], nutritionalInfo: { calories: 0.22, protein: 0.031, carbs: 0.033, fat: 0.003 } },
      { name: 'Avocado', category: 'fruta', basePrice: 0.035, unit: 'gramo', stockQuantity: 1000, minStockLevel: 100, allergens: [], nutritionalInfo: { calories: 1.6, protein: 0.02, carbs: 0.085, fat: 0.147 } },
      { name: 'Spinach', category: 'verdura', basePrice: 0.012, unit: 'gramo', stockQuantity: 2000, minStockLevel: 200, allergens: [], nutritionalInfo: { calories: 0.23, protein: 0.029, carbs: 0.036, fat: 0.004 } },
      
      // Dairy
      { name: 'Mozzarella Cheese', category: 'lacteo', basePrice: 0.055, unit: 'gramo', stockQuantity: 1500, minStockLevel: 150, allergens: ['lacteo'], nutritionalInfo: { calories: 2.8, protein: 0.25, carbs: 0.02, fat: 0.22 } },
      { name: 'Parmesan Cheese', category: 'lacteo', basePrice: 0.08, unit: 'gramo', stockQuantity: 800, minStockLevel: 80, allergens: ['lacteo'], nutritionalInfo: { calories: 4.31, protein: 0.38, carbs: 0.04, fat: 0.29 } },
      { name: 'Cheddar Cheese', category: 'lacteo', basePrice: 0.06, unit: 'gramo', stockQuantity: 1200, minStockLevel: 120, allergens: ['lacteo'], nutritionalInfo: { calories: 4.03, protein: 0.25, carbs: 0.013, fat: 0.33 } },
      { name: 'Heavy Cream', category: 'lacteo', basePrice: 0.01, unit: 'ml', stockQuantity: 2000, minStockLevel: 300, allergens: ['lacteo'], nutritionalInfo: { calories: 3.45, protein: 0.024, carbs: 0.028, fat: 0.37 } },
      { name: 'Butter', category: 'lacteo', basePrice: 0.03, unit: 'gramo', stockQuantity: 1000, minStockLevel: 150, allergens: ['lacteo'], nutritionalInfo: { calories: 7.17, protein: 0.009, carbs: 0.006, fat: 0.81 } },
      
      // Grains & Starches
      { name: 'Pasta', category: 'grano', basePrice: 0.004, unit: 'gramo', stockQuantity: 4500, minStockLevel: 450, allergens: ['gluten'], nutritionalInfo: { calories: 1.31, protein: 0.05, carbs: 0.25, fat: 0.009 } },
      { name: 'Rice', category: 'grano', basePrice: 0.003, unit: 'gramo', stockQuantity: 6000, minStockLevel: 600, allergens: [], nutritionalInfo: { calories: 1.3, protein: 0.027, carbs: 0.28, fat: 0.003 } },
      { name: 'Quinoa', category: 'grano', basePrice: 0.008, unit: 'gramo', stockQuantity: 2000, minStockLevel: 200, allergens: [], nutritionalInfo: { calories: 1.2, protein: 0.044, carbs: 0.22, fat: 0.019 } },
      { name: 'Bread Crumbs', category: 'grano', basePrice: 0.03, unit: 'gramo', stockQuantity: 800, minStockLevel: 100, allergens: ['gluten'], nutritionalInfo: { calories: 3.95, protein: 0.13, carbs: 0.72, fat: 0.053 } },
      
      // Herbs & Spices
      { name: 'Basil', category: 'hierba', basePrice: 0.10, unit: 'gramo', stockQuantity: 200, minStockLevel: 20, allergens: [], nutritionalInfo: { calories: 0.22, protein: 0.031, carbs: 0.026, fat: 0.006 } },
      { name: 'Oregano', category: 'hierba', basePrice: 0.08, unit: 'gramo', stockQuantity: 150, minStockLevel: 15, allergens: [], nutritionalInfo: { calories: 2.65, protein: 0.09, carbs: 0.69, fat: 0.043 } },
      { name: 'Garlic', category: 'especia', basePrice: 0.02, unit: 'gramo', stockQuantity: 800, minStockLevel: 80, allergens: [], nutritionalInfo: { calories: 1.49, protein: 0.064, carbs: 0.33, fat: 0.005 } },
      { name: 'Black Pepper', category: 'especia', basePrice: 0.20, unit: 'gramo', stockQuantity: 100, minStockLevel: 10, allergens: [], nutritionalInfo: { calories: 2.51, protein: 0.104, carbs: 0.641, fat: 0.033 } },
      { name: 'Salt', category: 'especia', basePrice: 0.01, unit: 'gramo', stockQuantity: 1000, minStockLevel: 100, allergens: [], nutritionalInfo: { calories: 0, protein: 0, carbs: 0, fat: 0 } },
      { name: 'Cilantro', category: 'hierba', basePrice: 0.12, unit: 'gramo', stockQuantity: 300, minStockLevel: 30, allergens: [], nutritionalInfo: { calories: 0.23, protein: 0.021, carbs: 0.037, fat: 0.005 } },
      
      // Sauces & Oils
      { name: 'Olive Oil', category: 'aceite', basePrice: 0.02, unit: 'ml', stockQuantity: 2000, minStockLevel: 200, allergens: [], nutritionalInfo: { calories: 8.84, protein: 0, carbs: 0, fat: 1 } },
      { name: 'Balsamic Vinegar', category: 'salsa', basePrice: 0.08, unit: 'ml', stockQuantity: 500, minStockLevel: 50, allergens: [], nutritionalInfo: { calories: 0.88, protein: 0.049, carbs: 0.17, fat: 0 } },
      { name: 'Caesar Dressing', category: 'salsa', basePrice: 0.06, unit: 'ml', stockQuantity: 800, minStockLevel: 100, allergens: ['lacteo', 'huevos'], nutritionalInfo: { calories: 1.68, protein: 0.04, carbs: 0.05, fat: 0.18 } },
      { name: 'Marinara Sauce', category: 'salsa', basePrice: 0.012, unit: 'ml', stockQuantity: 3000, minStockLevel: 300, allergens: [], nutritionalInfo: { calories: 0.29, protein: 0.016, carbs: 0.07, fat: 0.002 } },
      { name: 'Hot Sauce', category: 'salsa', basePrice: 0.05, unit: 'ml', stockQuantity: 600, minStockLevel: 60, allergens: [], nutritionalInfo: { calories: 0.05, protein: 0.002, carbs: 0.009, fat: 0.001 } },
      
      // Nuts & Others
      { name: 'Pine Nuts', category: 'frutos_secos', basePrice: 0.25, unit: 'gramo', stockQuantity: 300, minStockLevel: 30, allergens: ['frutos_secos'], nutritionalInfo: { calories: 6.73, protein: 0.137, carbs: 0.134, fat: 0.684 } },
      { name: 'Walnuts', category: 'frutos_secos', basePrice: 0.18, unit: 'gramo', stockQuantity: 400, minStockLevel: 40, allergens: ['frutos_secos'], nutritionalInfo: { calories: 6.54, protein: 0.154, carbs: 0.137, fat: 0.654 } },
      { name: 'Croutons', category: 'guarnicion', basePrice: 0.05, unit: 'gramo', stockQuantity: 600, minStockLevel: 60, allergens: ['gluten'], nutritionalInfo: { calories: 4.07, protein: 0.127, carbs: 0.653, fat: 0.135 } },
      { name: 'Lemon', category: 'fruta', basePrice: 0.015, unit: 'gramo', stockQuantity: 1500, minStockLevel: 150, allergens: [], nutritionalInfo: { calories: 0.29, protein: 0.011, carbs: 0.092, fat: 0.003 } },
      { name: 'Lime', category: 'fruta', basePrice: 0.012, unit: 'gramo', stockQuantity: 1200, minStockLevel: 120, allergens: [], nutritionalInfo: { calories: 0.3, protein: 0.007, carbs: 0.106, fat: 0.002 } }
    ];

    const ingredientsWithRestaurant = ingredients.map(ingredient => ({
      ...ingredient,
      restaurantId: createdRestaurant._id,
      isAvailable: true,
      isActive: true
    }));
    
    const createdIngredients = await Ingredient.create(ingredientsWithRestaurant);
    console.log('🥕 Ingredients created');

    // Create menu items with ingredient composition
    const enhancedMenuItems = [
      {
        name: 'Caesar Salad',
        description: 'Fresh romaine lettuce with parmesan, croutons, and caesar dressing',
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
              ingredient: createdIngredients.find(i => i.name === 'Chicken Breast')._id, 
              defaultPrice: 5.00, 
              isPopular: true 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Avocado')._id, 
              defaultPrice: 2.50, 
              isPopular: true 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Shrimp')._id, 
              defaultPrice: 4.00, 
              isPopular: false 
            }
          ]
        },
        ingredients: [
          { ingredient: createdIngredients.find(i => i.name === 'Romaine Lettuce')._id, quantity: 150, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Parmesan Cheese')._id, quantity: 30, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Croutons')._id, quantity: 25, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Caesar Dressing')._id, quantity: 40, isOptional: false }
        ]
      },
      {
        name: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon grilled to perfection with herbs',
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
          { ingredient: createdIngredients.find(i => i.name === 'Salmon Fillet')._id, quantity: 1, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Olive Oil')._id, quantity: 15, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Garlic')._id, quantity: 5, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Lemon')._id, quantity: 0.5, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Salt')._id, quantity: 2, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Black Pepper')._id, quantity: 1, isOptional: false }
        ]
      },
      {
        name: 'Margherita Pizza',
        description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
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
              ingredient: createdIngredients.find(i => i.name === 'Mushrooms')._id, 
              defaultPrice: 1.50, 
              isPopular: true 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Bell Peppers')._id, 
              defaultPrice: 1.00, 
              isPopular: true 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Red Onions')._id, 
              defaultPrice: 0.75, 
              isPopular: false 
            },
            { 
              ingredient: createdIngredients.find(i => i.name === 'Pine Nuts')._id, 
              defaultPrice: 2.00, 
              isPopular: false 
            }
          ]
        },
        ingredients: [
          { ingredient: createdIngredients.find(i => i.name === 'Marinara Sauce')._id, quantity: 80, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Mozzarella Cheese')._id, quantity: 120, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Basil')._id, quantity: 5, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Tomatoes')._id, quantity: 50, isOptional: true }
        ]
      },
      {
        name: 'Chicken Pasta',
        description: 'Tender chicken breast with pasta in creamy sauce',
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
          { ingredient: createdIngredients.find(i => i.name === 'Chicken Breast')._id, quantity: 1, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Pasta')._id, quantity: 120, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Heavy Cream')._id, quantity: 100, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Parmesan Cheese')._id, quantity: 40, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Garlic')._id, quantity: 3, isOptional: true }
        ]
      },
      {
        name: 'Avocado Toast',
        description: 'Toasted bread topped with fresh avocado and seasonings',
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
          { ingredient: createdIngredients.find(i => i.name === 'Avocado')._id, quantity: 1, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Salt')._id, quantity: 1, isOptional: false },
          { ingredient: createdIngredients.find(i => i.name === 'Black Pepper')._id, quantity: 0.5, isOptional: true },
          { ingredient: createdIngredients.find(i => i.name === 'Lemon')._id, quantity: 0.25, isOptional: true }
        ]
      }
    ];

    // Create menu items with restaurant reference
    // Create menu items with restaurant reference
    const menuItemsWithRestaurant = enhancedMenuItems.map(item => ({
      ...item,
      restaurantId: createdRestaurant._id
    }));
    
    const createdMenuItems = await MenuItem.create(menuItemsWithRestaurant);
    console.log('🍽️  Enhanced menu items with ingredients created');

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
            basePrice: 12.99,
            finalPrice: 12.99,
            specialInstructions: 'Extra croutons'
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Grilled Salmon')._id,
            quantity: 1,
            basePrice: 28.99,
            finalPrice: 28.99,
            specialInstructions: 'Medium well'
          }
        ],
        status: 'servido',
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
            menuItem: createdMenuItems.find(m => m.name === 'Caesar Salad')._id,
            quantity: 1,
            basePrice: 12.99,
            finalPrice: 12.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Chicken Pasta')._id,
            quantity: 1,
            basePrice: 18.99,
            finalPrice: 18.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Avocado Toast')._id,
            quantity: 1,
            basePrice: 5.99,
            finalPrice: 5.99
          }
        ],
        status: 'listo',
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
            basePrice: 16.99,
            finalPrice: 16.99
          },
          {
            menuItem: createdMenuItems.find(m => m.name === 'Grilled Salmon')._id,
            quantity: 1,
            basePrice: 28.99,
            finalPrice: 28.99
          }
        ],
        status: 'preparando',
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
        status: 'mantenimiento',
        location: 'interior',
        restaurantId: createdRestaurant._id,
        notes: 'Chair needs repair'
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
    
    // Don't exit when called from server
    if (process.argv[1].includes('seeder.js')) {
      process.exit();
    }
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    if (process.argv[1].includes('seeder.js')) {
      process.exit(1);
    }
    throw error;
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

// When run directly from command line
if (process.argv[1].includes('seeder.js')) {
  // Load env vars when run directly
  dotenv.config();
  
  // Connect to DB when run directly
  mongoose.connect(process.env.MONGODB_URI);
  
  if (process.argv[2] === '-d') {
    destroyData();
  } else {
    importData();
  }
}

// Export for use in server.js
export default importData;
