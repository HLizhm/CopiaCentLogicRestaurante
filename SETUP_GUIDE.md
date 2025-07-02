# 🎉 CentLogic Restaurant Management System - Complete Setup Guide

## 📋 Overview

This is a comprehensive restaurant management SaaS platform with a functionality-based architecture, featuring role-based access control and complete restaurant operations management.

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** v16+ installed
- **MongoDB** running (local or cloud)
- **Git** for version control

### 2. Installation & Setup

```bash
# Clone the repository
git clone <your-repository-url>
cd CentLogicRestaurant

# Backend setup
cd backend
npm install

# Create environment file
cp .env.example .env
# Edit .env with your configuration

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

### 3. Frontend Setup (Optional)
```bash
# From project root
npm install
npm run dev
```

## 🔑 Test Credentials

After running the seeder, use these credentials:

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **👨‍💼 Manager** | manager@centlogic.com | password123 | Full system access |
| **💰 Cashier** | cashier@centlogic.com | password123 | Payment processing |
| **🍽️ Waiter** | waiter@centlogic.com | password123 | Table & order management |
| **🍽️ Waiter 2** | waiter2@centlogic.com | password123 | Table & order management |

## 📊 Sample Data Included

The seeder creates:
- ✅ **1 Restaurant** with complete settings
- ✅ **4 Users** with different roles
- ✅ **10 Menu Items** across 4 categories
- ✅ **3 Sample Orders** with different statuses
- ✅ **1 Payment Record** for completed order
- ✅ **10 Tables** with various statuses and locations

## 🌐 API Access Points

### Development URLs
- **🏠 Base API**: `http://localhost:5000/api/v1`
- **📚 API Documentation**: `http://localhost:5000/api-docs`
- **🔍 Health Check**: `http://localhost:5000/health`
- **📱 Frontend**: `http://localhost:3000` (if running)

### API Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <your-jwt-token>
```

## 📋 API Endpoints Summary

### 🔐 Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - Register user (Manager only)
- `GET /auth/me` - Get current user

### 🏢 Restaurant Management
- `GET /restaurant` - Get restaurant details + stats
- `PUT /restaurant/settings` - Update restaurant settings
- `GET /restaurant/analytics` - Get analytics data
- `GET /restaurant/dashboard` - Get role-based dashboard

### 🪑 Table Management
- `GET /tables` - Get all tables
- `GET /tables/:id` - Get specific table
- `PUT /tables/:id/status` - Update table status
- `POST /tables/:id/assign` - Assign waiter to table

### 📋 Menu Management
- `GET /menu` - Get menu items (with filters)
- `GET /menu/categories` - Get menu categories
- `POST /menu` - Create menu item (Manager)
- `PUT /menu/:id` - Update menu item (Manager)
- `PATCH /menu/:id/availability` - Toggle availability (Manager)
- `DELETE /menu/:id` - Delete menu item (Manager)

### 📝 Order Management
- `GET /orders` - Get orders (with filters & pagination)
- `GET /orders/:id` - Get specific order
- `POST /orders` - Create new order
- `PUT /orders/:id` - Update order
- `PATCH /orders/:id/status` - Update order status
- `POST /orders/:id/items` - Add items to order
- `PUT /orders/:id/items/:itemId` - Update order item
- `DELETE /orders/:id/items/:itemId` - Remove order item
- `DELETE /orders/:id` - Cancel order
- `GET /orders/table/:tableId` - Get orders by table
- `GET /orders/active` - Get active orders

### 💳 Payment Processing
- `GET /payments` - Get payment history
- `GET /payments/:id` - Get specific payment
- `POST /payments` - Process payment
- `POST /payments/:id/refund` - Process refund (Manager)
- `GET /payments/daily-summary` - Get daily summary

### 👥 Staff Management (Manager Only)
- `GET /staff` - Get all staff
- `GET /staff/:id` - Get specific staff member
- `POST /staff` - Create staff member
- `PUT /staff/:id` - Update staff member
- `DELETE /staff/:id` - Delete staff member
- `PATCH /staff/:id/status` - Toggle staff status
- `GET /staff/:id/schedule` - Get staff schedule
- `PUT /staff/:id/schedule` - Update staff schedule

## 🔐 Role-Based Permissions

### 👨‍💼 Manager
- **Full System Access**: All operations and endpoints
- **Staff Management**: Hire, fire, schedule staff
- **Analytics**: Complete business intelligence
- **Settings**: Restaurant configuration
- **Financial**: Revenue reports, refunds

### 🍽️ Waiter
- **Table Management**: Manage assigned tables
- **Order Management**: Create and update orders for assigned tables
- **Menu Access**: View menu and availability
- **Limited Analytics**: Own performance metrics

### 💰 Cashier
- **Payment Processing**: Handle all payment types
- **Order Completion**: Mark orders as paid/completed
- **Receipt Management**: Generate receipts
- **Revenue Tracking**: Daily sales summaries

## 🛠️ Development Commands

```bash
# Backend Development
cd backend

# Start development server
npm run dev

# Seed database with sample data
npm run seed

# Clear all data from database
npm run seed:destroy

# Run tests
npm test

# Start production server
npm start
```

## 🗄️ Database Management

### Seeding Commands
```bash
# Populate with sample data
npm run seed

# Clear all data
npm run seed:destroy
```

### Sample Data Structure
- **Restaurant**: CentLogic Bistro with tables and settings
- **Users**: Manager, Cashier, and 2 Waiters with schedules
- **Menu**: 10 items across Appetizers, Mains, Desserts, Beverages
- **Orders**: 3 sample orders with different statuses
- **Payments**: 1 completed payment record
- **Tables**: 10 tables with various statuses

## 📁 Project Architecture

```
backend/
├── controllers/      # HTTP request handlers
│   ├── authController.js
│   ├── restaurantController.js
│   ├── tableController.js
│   ├── menuController.js
│   ├── orderController.js
│   ├── paymentController.js
│   └── staffController.js
├── services/         # Business logic layer
│   ├── AuthService.js
│   ├── RestaurantService.js
│   ├── TableService.js
│   ├── MenuService.js
│   ├── OrderService.js
│   ├── PaymentService.js
│   ├── StaffService.js
│   └── BaseService.js
├── repositories/     # Data access layer
│   ├── UserRepository.js
│   ├── RestaurantRepository.js
│   ├── MenuItemRepository.js
│   ├── OrderRepository.js
│   ├── PaymentRepository.js
│   ├── TableRepository.js
│   └── BaseRepository.js
├── models/          # Database schemas
│   ├── User.js
│   ├── Restaurant.js
│   ├── MenuItem.js
│   ├── Order.js
│   ├── Payment.js
│   └── Table.js
├── routes/          # API route definitions
├── middleware/      # Auth, validation, error handling
└── config/         # Database configuration
```

## 🧪 Testing the API

### 1. Quick Test with curl
```bash
# Login to get token
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "manager@centlogic.com", "password": "password123"}'

# Use the token in subsequent requests
curl -X GET http://localhost:5000/api/v1/restaurant \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 2. Use Swagger Documentation
Visit `http://localhost:5000/api-docs` for interactive API testing.

### 3. API Test Collection
See `API_TEST_COLLECTION.md` for comprehensive curl examples.

## 🚀 Deployment

### Environment Variables
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://localhost:27017/centlogic_restaurant
JWT_SECRET=your_super_secure_jwt_secret_here
JWT_EXPIRE=30d
CORS_ORIGIN=https://your-frontend-domain.com
API_VERSION=v1
```

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d
```

## 📊 Features Included

### ✅ Restaurant Management
- Restaurant settings and configuration
- Analytics with multiple time periods
- Role-based dashboard with real-time metrics
- Complete business intelligence

### ✅ Table Management
- Real-time table status tracking
- Waiter assignments and management
- Capacity and location management
- Availability optimization

### ✅ Menu Management
- Category-based organization
- Real-time availability toggle
- Pricing and ingredient management
- Popular items analytics

### ✅ Order Management
- Complete order lifecycle management
- Item-level status tracking
- Role-based permissions
- Kitchen workflow integration

### ✅ Payment Processing
- Multiple payment methods (cash, card, digital)
- Refund and transaction management
- Revenue analytics and reporting
- Receipt generation

### ✅ Staff Management
- Role-based user management
- Schedule management and tracking
- Performance analytics
- Activity monitoring

## 🛡️ Security Features

- **JWT Authentication**: Secure token-based auth
- **Role-Based Access Control**: Granular permissions
- **Input Validation**: Comprehensive request validation
- **Rate Limiting**: API abuse protection
- **CORS Configuration**: Cross-origin security
- **Helmet Security**: HTTP headers protection

## 📈 Performance Features

- **Database Indexing**: Optimized queries
- **Pagination**: Large dataset handling
- **Caching Ready**: Redis integration support
- **Aggregation Pipelines**: Complex analytics queries
- **Real-time Ready**: WebSocket integration support

## 🆘 Support & Troubleshooting

### Common Issues

1. **Database Connection**: Ensure MongoDB is running
2. **Port Conflicts**: Check if port 5000 is available
3. **Authentication**: Ensure JWT_SECRET is set in .env
4. **CORS Issues**: Configure CORS_ORIGIN for frontend domain

### Getting Help

- **📧 Email**: support@centlogicrestaurant.com
- **📚 Documentation**: `/api-docs` endpoint
- **🔍 Health Check**: `/health` endpoint
- **📖 API Collection**: `API_TEST_COLLECTION.md`

---

**🎉 Your restaurant management system is ready for production use!**

This system provides a complete, scalable solution for restaurant management with modern architecture, comprehensive features, and production-ready security.
