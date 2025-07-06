# CentLogic Restaurant Management System

A comprehensive full-stack restaurant management SaaS application built with modern web technologies. This system provides complete restaurant operations management including table reservations, menu management, order processing, payment handling, and staff management.

## 🚀 Quick Start with Docker (Recommended)

The easiest way to run the entire application stack:

```bash
# Start all services (MongoDB, Backend, Frontend)
docker-compose up --build

# Or run in background
docker-compose up --build -d
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000  
- **MongoDB**: localhost:27017

## 🛠️ Development Options

This project supports **multiple development modes**:

### 🐳 Docker Development (Recommended)
- **Complete containerized stack** with single command startup
- Includes MongoDB, Backend API, and Frontend
- Hot reload enabled for development
- Consistent across all environments
- **File**: `docker-compose.yml`

### 🛠️ Local Development  
- **Docker-free setup** for teams without virtualization support
- Uses local installations of Node.js, MongoDB, and other tools
- Direct system access and faster iteration
- **Directory**: `local-dev/`

> **Note**: If you're looking for the containerized Docker setup, switch to the `main` branch. This branch is specifically designed for local development without Docker dependencies.

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ 
- MongoDB 6.0+
- Git

### Setup
```bash
# 1. Run automated setup
npm run setup:local

# 2. Start development servers
npm run start:local

# 3. Access the application
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

### Validate Setup
```bash
# Run validation tests
npm run validate:local
```

For detailed setup instructions, see [`local-dev/LOCAL_DEVELOPMENT_SETUP.md`](local-dev/LOCAL_DEVELOPMENT_SETUP.md).

## 🏗️ Architecture Overview

The application follows a **Service Repository Pattern** built on top of an **MVC (Model-View-Controller)** architecture, providing excellent separation of concerns, testability, and maintainability.

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Controllers   │───▶│    Services     │───▶│  Repositories   │───▶│     Models      │
│  (HTTP Layer)   │    │ (Business Logic)│    │ (Data Access)   │    │   (Database)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Architecture Layers

1. **Controllers (HTTP Layer)**: Handle HTTP requests/responses, input validation, and service orchestration
2. **Services (Business Logic Layer)**: Implement business rules, complex operations, and multi-repository coordination
3. **Repositories (Data Access Layer)**: Provide database abstraction, CRUD operations, and data persistence
4. **Models (Database Layer)**: Define schemas, relationships, and data validation rules

## 🛠️ Technology Stack

### Frontend
- **React 19.1.0**: Modern UI library with latest features
- **Vite 7.0.0**: Fast build tool and development server
- **ESLint**: Code linting and quality assurance
- **CSS3**: Styling and responsive design

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js 4.18.2**: Web application framework
- **MongoDB 8.0.0**: NoSQL database with Mongoose ODM
- **JWT (jsonwebtoken 9.0.2)**: Authentication and authorization
- **bcryptjs 2.4.3**: Password hashing and security
- **Swagger**: API documentation and testing interface

### Security & Middleware
- **Helmet 7.1.0**: Security headers and protection
- **CORS 2.8.5**: Cross-origin resource sharing
- **Express Rate Limit 7.1.5**: API rate limiting
- **Express Validator 7.0.1**: Input validation and sanitization

### DevOps & Deployment
- **Docker**: Containerization for consistent deployment
- **Docker Compose**: Multi-container orchestration
- **Nodemon**: Development server with hot reloading

## 🏢 Core Features

### Restaurant Management
- Restaurant profile and settings management
- Multi-restaurant support architecture
- Business hours and operational settings

### Table Management
- Table layout and capacity management
- Real-time table status tracking
- Reservation system integration

### Menu Management
- Dynamic menu item creation and updates
- Category-based organization
- Pricing and availability management
- Nutritional information tracking

### Order Management
- Complete order lifecycle management
- Real-time order status updates
- Kitchen and service coordination
- Order history and analytics

### Payment Processing
- Multiple payment method support
- Transaction tracking and history
- Receipt generation and management
- Financial reporting capabilities

### Staff Management
- Role-based access control (Manager, Waiter, Cashier)
- Staff scheduling and management
- Performance tracking and analytics

### Authentication & Security
- JWT-based authentication system
- Role-based authorization
- Secure password management
- Session management and security

## 📁 Project Structure

```
CentLogicRestaurant/
├── 📁 frontend/                    # React frontend application
│   ├── 📁 src/
│   │   ├── 📁 assets/             # Static assets
│   │   ├── 📁 componentes/        # React components
│   │   ├── 📁 hooks/              # Custom React hooks
│   │   ├── 📁 paginas/            # Page components
│   │   ├── 📁 stores/             # State management
│   │   └── 📁 utils/              # Utility functions
│   ├── package.json
│   └── vite.config.js
├── 📁 backend/                     # Node.js backend API
│   ├── 📁 config/                 # Configuration files
│   │   └── database.js            # MongoDB connection
│   ├── 📁 controllers/            # HTTP request handlers
│   │   ├── authController.js      # Authentication endpoints
│   │   ├── menuController.js      # Menu management
│   │   ├── orderController.js     # Order processing
│   │   ├── paymentController.js   # Payment handling
│   │   ├── restaurantController.js# Restaurant management
│   │   ├── staffController.js     # Staff operations
│   │   └── tableController.js     # Table management
│   ├── 📁 middleware/             # Express middleware
│   │   ├── auth.js                # Authentication middleware
│   │   └── errorHandler.js        # Error handling
│   ├── 📁 models/                 # Mongoose schemas
│   │   ├── MenuItem.js            # Menu item schema
│   │   ├── Order.js               # Order schema
│   │   ├── Payment.js             # Payment schema
│   │   ├── Restaurant.js          # Restaurant schema
│   │   ├── Table.js               # Table schema
│   │   └── User.js                # User schema
│   ├── 📁 repositories/           # Data access layer
│   │   ├── BaseRepository.js      # Base repository pattern
│   │   ├── MenuItemRepository.js  # Menu data operations
│   │   ├── OrderRepository.js     # Order data operations
│   │   ├── PaymentRepository.js   # Payment data operations
│   │   ├── RestaurantRepository.js# Restaurant data operations
│   │   ├── TableRepository.js     # Table data operations
│   │   └── UserRepository.js      # User data operations
│   ├── 📁 services/               # Business logic layer
│   │   ├── BaseService.js         # Base service pattern
│   │   ├── AuthService.js         # Authentication logic
│   │   ├── MenuService.js         # Menu business logic
│   │   ├── OrderService.js        # Order processing logic
│   │   ├── PaymentService.js      # Payment processing
│   │   ├── RestaurantService.js   # Restaurant operations
│   │   ├── StaffService.js        # Staff management
│   │   └── TableService.js        # Table operations
│   ├── 📁 routes/                 # API route definitions
│   ├── server.js                  # Main server file
│   ├── seeder.js                  # Database seeding
│   └── package.json
├── docker-compose.yml             # Development environment
└── README.md                      # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v7.0 or higher)
- Docker & Docker Compose (optional)

### Installation & Setup

#### Option 1: Docker Development (Recommended)
```bash
# Clone the repository
git clone <repository-url>
cd CentLogicRestaurant

# Start the entire stack with Docker Compose
docker-compose up -d

# Check container status
docker-compose ps

# View logs
docker-compose logs -f backend
```

#### Option 2: Manual Development Setup
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Start MongoDB service (ensure MongoDB is running)
mongod

# Seed the database with sample data
npm run seed

# Start backend development server
npm run dev

# In a new terminal, start frontend development server
cd ..
npm run dev
```

### Environment Configuration

Create a `.env` file in the backend directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/centlogic_restaurant
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d
API_VERSION=v1
CORS_ORIGIN=http://localhost:3000
```

## 🧪 Testing the Application

### API Testing with Sample Data

The application includes a comprehensive seeder with predefined test accounts:

```bash
# Seed database with sample data
cd backend
npm run seed

# Remove all data (optional)
npm run seed:destroy
```

### Test Accounts
- **Manager**: `manager@centlogic.com` / `password123`
- **Waiter**: `waiter@centlogic.com` / `password123`
- **Cashier**: `cashier@centlogic.com` / `password123`

### API Endpoints Testing

#### 1. Authentication Testing
```bash
# Login to get JWT token
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "manager@centlogic.com",
    "password": "password123"
  }'

# Register new user
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "waiter"
  }'
```

#### 2. Restaurant Management Testing
```bash
# Get restaurant details (requires authentication)
curl -X GET http://localhost:5000/api/v1/restaurant \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Update restaurant settings (Manager only)
curl -X PUT http://localhost:5000/api/v1/restaurant/settings \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Restaurant Name",
    "address": "123 New Address",
    "phone": "+1234567890"
  }'
```

#### 3. Menu Management Testing
```bash
# Get all menu items
curl -X GET http://localhost:5000/api/v1/menu \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Create new menu item (Manager only)
curl -X POST http://localhost:5000/api/v1/menu \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Dish",
    "description": "A delicious test dish",
    "price": 15.99,
    "category": "main",
    "available": true
  }'
```

#### 4. Table Management Testing
```bash
# Get all tables
curl -X GET http://localhost:5000/api/v1/tables \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Create new table (Manager only)
curl -X POST http://localhost:5000/api/v1/tables \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "number": 10,
    "capacity": 4,
    "location": "main-dining"
  }'

# Update table status
curl -X PUT http://localhost:5000/api/v1/tables/TABLE_ID/status \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "occupied"
  }'
```

#### 5. Order Management Testing
```bash
# Create new order
curl -X POST http://localhost:5000/api/v1/orders \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "tableId": "TABLE_ID",
    "items": [
      {
        "menuItemId": "MENU_ITEM_ID",
        "quantity": 2,
        "notes": "No onions"
      }
    ]
  }'

# Get all orders
curl -X GET http://localhost:5000/api/v1/orders \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Update order status
curl -X PUT http://localhost:5000/api/v1/orders/ORDER_ID/status \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "preparing"
  }'
```

#### 6. Payment Testing
```bash
# Process payment
curl -X POST http://localhost:5000/api/v1/payments \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORDER_ID",
    "amount": 45.98,
    "method": "card",
    "tip": 8.00
  }'

# Get payment history
curl -X GET http://localhost:5000/api/v1/payments \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### API Documentation

Access the interactive Swagger API documentation at:
- **Development**: http://localhost:5000/api-docs
- **Health Check**: http://localhost:5000/health

### Frontend Testing
```bash
# Start frontend development server
npm run dev

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
```

### Development Commands

#### Frontend Commands
```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run lint        # Run ESLint
npm run preview     # Preview production build
```

#### Backend Commands
```bash
npm start           # Start production server
npm run dev         # Start development server with nodemon
npm test            # Run tests
npm run seed        # Seed database with sample data
npm run seed:destroy # Clear all database data
```

#### Docker Commands
```bash
docker-compose up -d              # Start all services in background
docker-compose down               # Stop all services
docker-compose logs -f backend    # View backend logs
docker-compose exec backend bash # Access backend container
docker-compose restart backend    # Restart backend service
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Rate Limiting**: API request throttling
- **CORS Protection**: Cross-origin request security
- **Helmet Security**: Security headers and protection
- **Input Validation**: Request data validation and sanitization
- **Role-based Access Control**: Granular permission management

## 🚀 Deployment

The application is containerized and ready for deployment using Docker. See docker-compose.yml for production configuration adjustments.

## 📝 API Response Format

All API responses follow a consistent format:
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "timestamp": "2025-07-04T10:30:00.000Z"
}
```

Error responses:
```json
{
  "success": false,
  "error": "Error message",
  "details": { ... },
  "timestamp": "2025-07-04T10:30:00.000Z"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.