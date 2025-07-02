# CentLogic Restaurant Management Backend API

A comprehensive restaurant management SaaS backend built with MERN stack (MongoDB, Express, React, Node.js). This backend provides a complete MVP architecture with separate controllers for managers, cashiers, and waiters.

## Features

### 👨‍💼 Manager Features
- Dashboard with key metrics (orders, revenue, staff, tables)
- Staff management (CRUD operations for cashiers and waiters)
- Menu management (CRUD operations for menu items)
- Order overview and management
- Business reports (daily, weekly, monthly, yearly)
- Restaurant settings management

### 💰 Cashier Features
- Payment processing for orders
- Receipt generation
- Daily sales summary
- Payment method management
- Transaction voiding and refunds
- Orders ready for payment view

### 🍽️ Waiter Features
- Table management and status updates
- Order taking and management
- Menu browsing
- Order status updates
- Kitchen notifications
- Table assignment and status tracking

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Documentation**: Swagger/OpenAPI 3.0
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator

## API Documentation

Once the server is running, visit: `http://localhost:5000/api-docs`

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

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
