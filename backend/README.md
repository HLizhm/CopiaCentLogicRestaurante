# CentLogic Restaurant Management Backend API

A comprehensive restaurant management SaaS backend built with Node.js and Express, featuring functionality-based architecture with MVC + Service-Repository pattern.

## 🏗️ Architecture Overview

This backend follows a clean, maintainable architecture:

```
├── controllers/     # HTTP request handling (MVC Controller)
├── services/       # Business logic and role-based permissions
├── repositories/   # Data access layer
├── models/        # MongoDB schemas and validation
├── routes/        # API endpoint definitions
├── middleware/    # Authentication, validation, error handling
└── config/       # Database and app configuration
```

## 🔐 Authentication & Authorization

### Authentication
- **JWT-based authentication** with Bearer tokens
- **Login endpoint**: `POST /api/v1/auth/login`
- **Token expires**: 30 days (configurable)

### Authorization Levels
- **Manager**: Full system access, staff management, analytics
- **Waiter**: Table and order management for assigned tables
- **Cashier**: Payment processing and order completion

## 📊 API Overview

### Base URL
```
Development: http://localhost:5000/api/v1
Production: https://api.centlogicrestaurant.com/api/v1
```

### Response Format
All API responses follow this consistent format:
```json
{
  "status": "success|error",
  "message": "Human readable message",
  "data": {}, // Response data
  "pagination": {}, // For paginated responses
  "count": 0 // For list responses
}
```

---

## 🔑 Authentication Endpoints

### POST /auth/login
**Description**: Authenticate user and receive JWT token  
**Access**: Public  
**Body**:
```json
{
  "email": "manager@centlogic.com",
  "password": "password123"
}
```
**Success Response (200)**:
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "60d5ec49f1a2c8b1f8e4e1a1",
      "name": "John Manager",
      "email": "manager@centlogic.com",
      "role": "manager",
      "restaurantId": "60d5ec49f1a2c8b1f8e4e1a2"
    }
  }
}
```

### POST /auth/register
**Description**: Register new user (Manager only)  
**Access**: Private (Manager)  
**Body**:
```json
{
  "name": "New Staff Member",
  "email": "staff@centlogic.com",
  "password": "password123",
  "role": "waiter"
}
```

### GET /auth/me
**Description**: Get current user profile  
**Access**: Private (All roles)  
**Response**: Current user object

---

## 🏢 Restaurant Management Endpoints

### GET /restaurant
**Description**: Get restaurant details with statistics  
**Access**: Private (All roles)  
**Response (200)**:
```json
{
  "status": "success",
  "data": {
    "restaurant": {
      "_id": "60d5ec49f1a2c8b1f8e4e1a2",
      "name": "CentLogic Bistro",
      "address": "123 Main Street, Downtown",
      "phone": "+1-555-0123",
      "email": "info@centlogicbistro.com",
      "tables": [...],
      "settings": {
        "currency": "USD",
        "timezone": "America/New_York",
        "taxRate": 0.1
      },
      "stats": {
        "menuItemsCount": 25,
        "activeStaffCount": 8,
        "tablesCount": 12
      }
    }
  }
}
```

### PUT /restaurant/settings
**Description**: Update restaurant settings  
**Access**: Private (Manager only)  
**Body**:
```json
{
  "name": "Updated Restaurant Name",
  "phone": "+1-555-9999",
  "settings": {
    "currency": "EUR",
    "taxRate": 0.15
  }
}
```

### GET /restaurant/analytics
**Description**: Get restaurant analytics  
**Access**: Private (Manager only)  
**Query Parameters**:
- `period`: today|week|month|year (default: today)
**Response**:
```json
{
  "status": "success",
  "data": {
    "analytics": {
      "period": "today",
      "dateRange": {
        "startDate": "2024-01-01T00:00:00.000Z",
        "endDate": "2024-01-02T00:00:00.000Z"
      },
      "metrics": {
        "totalRevenue": 2350.75,
        "totalOrders": 45,
        "averageOrderValue": 52.24
      },
      "topSellingItems": [...],
      "dailyRevenue": [...]
    }
  }
}
```

### GET /restaurant/dashboard
**Description**: Get role-based dashboard data  
**Access**: Private (All roles)  
**Response**: Role-specific dashboard data

---

## 🪑 Table Management Endpoints

### GET /tables
**Description**: Get all tables with status  
**Access**: Private (All roles)  
**Query Parameters**:
- `status`: available|occupied|reserved|maintenance
- `location`: indoor|outdoor|private
**Response**:
```json
{
  "status": "success",
  "count": 12,
  "data": {
    "tables": [
      {
        "_id": "60d5ec49f1a2c8b1f8e4e1a3",
        "number": 1,
        "capacity": 4,
        "status": "available",
        "location": "indoor",
        "assignedWaiter": null,
        "currentOrder": null
      }
    ]
  }
}
```

### GET /tables/:tableId
**Description**: Get specific table details  
**Access**: Private (All roles)

### PUT /tables/:tableId/status
**Description**: Update table status  
**Access**: Private (Waiter, Manager)  
**Body**:
```json
{
  "status": "occupied",
  "assignedWaiter": "60d5ec49f1a2c8b1f8e4e1a4"
}
```

### POST /tables/:tableId/assign
**Description**: Assign waiter to table  
**Access**: Private (Manager only)  
**Body**:
```json
{
  "waiterId": "60d5ec49f1a2c8b1f8e4e1a4"
}
```

---

## 📋 Menu Management Endpoints

### GET /menu
**Description**: Get all menu items  
**Access**: Private (All roles)  
**Query Parameters**:
- `category`: appetizer|main|dessert|beverage
- `available`: true|false
- `search`: search term
**Response**:
```json
{
  "status": "success",
  "count": 25,
  "data": {
    "menuItems": [
      {
        "_id": "60d5ec49f1a2c8b1f8e4e1a5",
        "name": "Grilled Salmon",
        "description": "Fresh Atlantic salmon grilled to perfection",
        "price": 28.99,
        "category": "main",
        "ingredients": ["salmon", "lemon", "herbs"],
        "preparationTime": 20,
        "isAvailable": true,
        "popularity": 85
      }
    ]
  }
}
```

### GET /menu/categories
**Description**: Get all menu categories  
**Access**: Private (All roles)

### GET /menu/:itemId
**Description**: Get specific menu item  
**Access**: Private (All roles)

### POST /menu
**Description**: Create new menu item  
**Access**: Private (Manager only)  
**Body**:
```json
{
  "name": "New Dish",
  "description": "Delicious new dish",
  "price": 24.99,
  "category": "main",
  "ingredients": ["ingredient1", "ingredient2"],
  "preparationTime": 15
}
```

### PUT /menu/:itemId
**Description**: Update menu item  
**Access**: Private (Manager only)

### DELETE /menu/:itemId
**Description**: Delete menu item  
**Access**: Private (Manager only)

### PATCH /menu/:itemId/availability
**Description**: Toggle menu item availability  
**Access**: Private (Manager only)

---

## 📝 Order Management Endpoints

### GET /orders
**Description**: Get orders with filtering  
**Access**: Private (All roles)  
**Query Parameters**:
- `status`: pending|preparing|ready|served|cancelled
- `tableId`: filter by table
- `date`: filter by date (YYYY-MM-DD)
- `page`: pagination page (default: 1)
- `limit`: items per page (default: 20)
**Response**:
```json
{
  "status": "success",
  "count": 15,
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 15,
    "pages": 1
  },
  "data": {
    "orders": [
      {
        "_id": "60d5ec49f1a2c8b1f8e4e1a6",
        "orderNumber": "ORD-2024-001",
        "tableNumber": 5,
        "waiterId": "60d5ec49f1a2c8b1f8e4e1a4",
        "items": [...],
        "status": "preparing",
        "totalAmount": 65.50,
        "isPaid": false,
        "orderTime": "2024-01-01T18:30:00.000Z"
      }
    ]
  }
}
```

### GET /orders/:orderId
**Description**: Get specific order details  
**Access**: Private (All roles, with role restrictions)

### POST /orders
**Description**: Create new order  
**Access**: Private (Waiter, Manager)  
**Body**:
```json
{
  "tableNumber": 5,
  "items": [
    {
      "menuItem": "60d5ec49f1a2c8b1f8e4e1a5",
      "quantity": 2,
      "specialInstructions": "Medium rare"
    }
  ],
  "specialInstructions": "Customer allergic to nuts"
}
```

### PUT /orders/:orderId
**Description**: Update order  
**Access**: Private (Waiter, Manager)

### PATCH /orders/:orderId/status
**Description**: Update order status  
**Access**: Private (All roles, with restrictions)  
**Body**:
```json
{
  "status": "ready"
}
```

### POST /orders/:orderId/items
**Description**: Add items to existing order  
**Access**: Private (Waiter, Manager)

### PUT /orders/:orderId/items/:itemId
**Description**: Update specific order item  
**Access**: Private (Waiter, Manager)

### DELETE /orders/:orderId/items/:itemId
**Description**: Remove item from order  
**Access**: Private (Waiter, Manager)

### DELETE /orders/:orderId
**Description**: Cancel order  
**Access**: Private (Waiter, Manager)

### GET /orders/table/:tableId
**Description**: Get orders for specific table  
**Access**: Private (All roles)

### GET /orders/active
**Description**: Get all active orders  
**Access**: Private (All roles)

---

## 💳 Payment Processing Endpoints

### GET /payments
**Description**: Get payment history  
**Access**: Private (Cashier, Manager)  
**Query Parameters**:
- `orderId`: filter by order
- `method`: cash|card|digital
- `status`: pending|completed|failed|refunded
- `date`: filter by date
**Response**:
```json
{
  "status": "success",
  "count": 10,
  "data": {
    "payments": [
      {
        "_id": "60d5ec49f1a2c8b1f8e4e1a7",
        "orderId": "60d5ec49f1a2c8b1f8e4e1a6",
        "amount": 65.50,
        "paymentMethod": "card",
        "status": "completed",
        "transactionId": "txn_1234567890",
        "processedBy": "60d5ec49f1a2c8b1f8e4e1a8",
        "processedAt": "2024-01-01T19:15:00.000Z"
      }
    ]
  }
}
```

### POST /payments
**Description**: Process payment for order  
**Access**: Private (Cashier, Manager)  
**Body**:
```json
{
  "orderId": "60d5ec49f1a2c8b1f8e4e1a6",
  "amount": 65.50,
  "paymentMethod": "card",
  "transactionId": "txn_1234567890",
  "cardDetails": {
    "last4": "1234",
    "brand": "visa"
  }
}
```

### GET /payments/:paymentId
**Description**: Get specific payment details  
**Access**: Private (Cashier, Manager)

### POST /payments/:paymentId/refund
**Description**: Process refund  
**Access**: Private (Manager only)  
**Body**:
```json
{
  "amount": 30.00,
  "reason": "Customer complaint"
}
```

### GET /payments/daily-summary
**Description**: Get daily payment summary  
**Access**: Private (Cashier, Manager)

---

## 👥 Staff Management Endpoints

### GET /staff
**Description**: Get all staff members  
**Access**: Private (Manager only)  
**Query Parameters**:
- `role`: waiter|cashier
- `isActive`: true|false
**Response**:
```json
{
  "status": "success",
  "count": 8,
  "data": {
    "staff": [
      {
        "_id": "60d5ec49f1a2c8b1f8e4e1a4",
        "name": "Mike Waiter",
        "email": "waiter@centlogic.com",
        "role": "waiter",
        "isActive": true,
        "hireDate": "2024-01-01T00:00:00.000Z",
        "schedule": {...}
      }
    ]
  }
}
```

### GET /staff/:staffId
**Description**: Get specific staff member  
**Access**: Private (Manager only)

### POST /staff
**Description**: Create new staff member  
**Access**: Private (Manager only)  
**Body**:
```json
{
  "name": "New Staff Member",
  "email": "newstaff@centlogic.com",
  "password": "password123",
  "role": "waiter"
}
```

### PUT /staff/:staffId
**Description**: Update staff member  
**Access**: Private (Manager only)

### DELETE /staff/:staffId
**Description**: Delete staff member  
**Access**: Private (Manager only)

### PATCH /staff/:staffId/status
**Description**: Toggle staff active status  
**Access**: Private (Manager only)

### GET /staff/:staffId/schedule
**Description**: Get staff schedule  
**Access**: Private (Manager only)

### PUT /staff/:staffId/schedule
**Description**: Update staff schedule  
**Access**: Private (Manager only)  
**Body**:
```json
{
  "workDays": ["monday", "tuesday", "wednesday"],
  "shifts": [
    {
      "day": "monday",
      "startTime": "09:00",
      "endTime": "17:00"
    }
  ]
}
```

---

## 🚨 Error Handling

### Error Response Format
```json
{
  "status": "error",
  "message": "Human readable error message",
  "error": {
    "code": "ERROR_CODE",
    "details": "Technical error details",
    "field": "field_name" // For validation errors
  }
}
```

### Common HTTP Status Codes
- **200**: Success
- **201**: Created
- **400**: Bad Request / Validation Error
- **401**: Unauthorized (No token or invalid token)
- **403**: Forbidden (No permission)
- **404**: Not Found
- **409**: Conflict (Duplicate resource)
- **500**: Internal Server Error

---

## 🔧 Development Setup

### Environment Variables
Create `.env` file:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/centlogic_restaurant
JWT_SECRET=your_super_secure_jwt_secret_here
JWT_EXPIRE=30d
CORS_ORIGIN=http://localhost:3000
API_VERSION=v1
```

### Available Scripts
```bash
npm run dev          # Start development server with nodemon
npm run start        # Start production server
npm run seed         # Seed database with sample data
npm run seed:destroy # Clear all data from database
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
```

### Database Seeding
```bash
# Seed with sample data
npm run seed

# Clear all data
npm run seed -- -d
```

**Test Credentials** (after seeding):
- **Manager**: manager@centlogic.com / password123
- **Cashier**: cashier@centlogic.com / password123
- **Waiter**: waiter@centlogic.com / password123

---

## 📖 Additional Resources

- **Swagger Documentation**: `http://localhost:5000/api-docs`
- **Health Check**: `http://localhost:5000/health`
- **Architecture Documentation**: `./SERVICE_REPOSITORY_PATTERN.md`
- **API Collection**: Import `./docs/postman_collection.json` into Postman

---

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Add JSDoc comments for new functions
3. Update this README for new endpoints
4. Add appropriate tests for new features
5. Update Swagger documentation

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the backend directory with the following:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/centlogic_restaurant
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d
API_VERSION=v1
CORS_ORIGIN=http://localhost:3000
```

4. Start MongoDB (if using local installation):
```bash
mongod
```

5. Seed the database with sample data:
```bash
npm run seed
```

6. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## Test Credentials

After seeding the database, you can use these credentials:

- **Manager**: `manager@centlogic.com` / `password123`
- **Cashier**: `cashier@centlogic.com` / `password123`
- **Waiter**: `waiter@centlogic.com` / `password123`
- **Waiter 2**: `waiter2@centlogic.com` / `password123`

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/logout` - Logout user

### Manager Routes (requires manager role)
- `GET /api/v1/manager/dashboard` - Get dashboard data
- `GET /api/v1/manager/staff` - Get all staff
- `POST /api/v1/manager/staff` - Create staff member
- `PUT /api/v1/manager/staff/:id` - Update staff member
- `DELETE /api/v1/manager/staff/:id` - Delete staff member
- `GET /api/v1/manager/menu` - Get menu items
- `POST /api/v1/manager/menu` - Create menu item
- `PUT /api/v1/manager/menu/:id` - Update menu item
- `DELETE /api/v1/manager/menu/:id` - Delete menu item
- `GET /api/v1/manager/orders` - Get all orders
- `GET /api/v1/manager/reports` - Get business reports
- `GET /api/v1/manager/settings` - Get restaurant settings
- `PUT /api/v1/manager/settings` - Update restaurant settings
- `PUT /api/v1/manager/menu/:id/toggle-availability` - Toggle menu item availability

### Cashier Routes (requires cashier or manager role)
- `GET /api/v1/cashier/orders/payment` - Get orders ready for payment
- `POST /api/v1/cashier/payment/process` - Process payment
- `POST /api/v1/cashier/receipt/:orderId` - Generate receipt
- `GET /api/v1/cashier/sales/daily` - Get daily sales
- `GET /api/v1/cashier/payment-methods` - Get payment methods
- `PUT /api/v1/cashier/payment-methods` - Update payment methods
- `POST /api/v1/cashier/transaction/:id/void` - Void transaction
- `POST /api/v1/cashier/transaction/:id/refund` - Process refund

### Waiter Routes (requires waiter or manager role)
- `GET /api/v1/waiter/tables` - Get assigned tables
- `GET /api/v1/waiter/menu` - Get menu for ordering
- `GET /api/v1/waiter/orders` - Get waiter's orders
- `POST /api/v1/waiter/orders` - Take new order
- `PUT /api/v1/waiter/orders/:id/status` - Update order status
- `PUT /api/v1/waiter/orders/:orderId/items/:itemId` - Update order item
- `POST /api/v1/waiter/kitchen/notify` - Send kitchen notification
- `GET /api/v1/waiter/tables/:number/status` - Get table status
- `PUT /api/v1/waiter/tables/:number/status` - Update table status

## New Features

### Toggle Menu Item Availability
- Managers can toggle the availability of menu items directly from the dashboard.
- This feature adheres to the **Service Repository Pattern**, ensuring separation of concerns and maintainability.

## Architecture Highlights

- **Service Repository Pattern**: All controllers delegate business logic to services, which interact with repositories for database operations.
- **Prototype Summary**: For a detailed overview of the architecture, route mappings, and adherence to the service-repository pattern, refer to the `PrototypeSummary.md` file in the root directory.

## Database Models

### User
- Authentication and authorization
- Role-based access (manager, cashier, waiter)
- Restaurant association

### Restaurant
- Restaurant information and settings
- Table management
- Configuration settings

### MenuItem
- Menu items with categories
- Pricing and availability
- Ingredients and nutritional info

### Order
- Order management and tracking
- Item details and pricing
- Payment processing

## Testing the API

1. **Start the server**: `npm run dev`
2. **Visit Swagger UI**: `http://localhost:5000/api-docs`
3. **Health check**: `http://localhost:5000/health`

### Example API Usage

1. **Login as Manager**:
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email": "manager@centlogic.com", "password": "password123"}'
```

2. **Get Dashboard** (use token from login):
```bash
curl -X GET http://localhost:5000/api/v1/manager/dashboard \\
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

3. **Take an Order as Waiter**:
```bash
curl -X POST http://localhost:5000/api/v1/waiter/orders \\
  -H "Authorization: Bearer WAITER_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "tableNumber": 1,
    "items": [
      {
        "menuItemId": "MENU_ITEM_ID",
        "quantity": 2,
        "specialInstructions": "No onions"
      }
    ],
    "notes": "Customer has allergy"
  }'
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data
- `npm run seed:destroy` - Clear all data from database

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation and sanitization
- Role-based access control

## Error Handling

The API includes comprehensive error handling with:
- Validation errors
- Authentication errors
- Authorization errors
- Database errors
- Custom error responses

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
