// MongoDB initialization script
db = db.getSiblingDB('centlogic_restaurant');

// Create collections
db.createCollection('users');
db.createCollection('restaurants');
db.createCollection('menuitems');
db.createCollection('orders');

// Create indexes for better performance
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "restaurantId": 1 });
db.menuitems.createIndex({ "restaurantId": 1 });
db.orders.createIndex({ "restaurantId": 1 });
db.orders.createIndex({ "waiterId": 1 });
db.orders.createIndex({ "orderNumber": 1 }, { unique: true });

print('Database initialized successfully!');
