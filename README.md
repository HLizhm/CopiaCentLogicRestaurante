# CentLogic Restaurant Management System

A comprehensive restaurant management SaaS platform built with MERN stack (MongoDB, Express, React, Node.js), featuring a functionality-based architecture with role-based access control.

## 🏗️ Architecture

This project follows a **functionality-based architecture** with the **MVC + Service-Repository pattern** for clean separation of concerns:

- **Controllers**: Handle HTTP requests and responses
- **Services**: Business logic and role-based permissions
- **Repositories**: Data access layer
- **Models**: Database schemas and validation

## ✨ Features

### 🍽️ Restaurant Management
- Restaurant settings and configuration
- Analytics and reporting (daily, weekly, monthly, yearly)
- Role-based dashboard with real-time metrics
- Multi-location support ready

### 🪑 Table Management
- Real-time table status tracking
- Waiter assignments
- Capacity and location management
- Availability optimization

### 📋 Menu Management
- Category-based organization
- Real-time availability toggle
- Pricing and ingredient management
- Popular items analytics

### 📝 Order Management
- Complete order lifecycle
- Item-level status tracking
- Role-based permissions
- Kitchen workflow integration

### 💳 Payment Processing
- Multiple payment methods (cash, card, digital)
- Refund and transaction management
- Revenue analytics
- Receipt generation

### 👥 Staff Management
- Role-based user management (Manager, Waiter, Cashier)
- Schedule management
- Performance tracking
- Activity monitoring

## 🔐 Role-Based Access Control

### 👨‍💼 Manager
- **Full System Access**: All restaurant operations
- **Staff Management**: Hire, fire, schedule, and performance tracking
- **Analytics**: Complete business intelligence and reporting
- **Settings**: Restaurant configuration and system preferences

### 🍽️ Waiter
- **Table Management**: Assign and manage table status
- **Order Management**: Take orders, update status, manage assigned tables
- **Menu Access**: Browse menu, check availability
- **Limited Analytics**: Own performance metrics

### 💰 Cashier
- **Payment Processing**: Handle all payment types and methods
- **Order Completion**: Mark orders as paid and completed
- **Receipt Management**: Generate and manage receipts
- **Revenue Tracking**: Daily sales and transaction history

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CentLogicRestaurant
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Configure your environment variables
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd ../
   npm install
   npm run dev
   ```

4. **Seed Database** (Optional)
   ```bash
   cd backend
   npm run seed
   ```

### Test Credentials
After seeding the database:
- **Manager**: manager@centlogic.com / password123
- **Cashier**: cashier@centlogic.com / password123
- **Waiter**: waiter@centlogic.com / password123

## 📚 API Documentation

### Base URL
- **Development**: `http://localhost:5000/api/v1`
- **Swagger Docs**: `http://localhost:5000/api-docs`

### Authentication
All endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

For detailed API documentation with examples, see: [Backend API Documentation](./backend/README.md)

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Documentation**: Swagger/OpenAPI 3.0
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator

### Frontend
- **Framework**: React 18 with Vite
- **Routing**: React Router v6
- **State Management**: Context API / Redux Toolkit (planned)
- **Styling**: CSS Modules / Tailwind CSS
- **HTTP Client**: Axios

## 📁 Project Structure

```
CentLogicRestaurant/
├── backend/
│   ├── controllers/         # HTTP request handlers
│   ├── services/           # Business logic layer
│   ├── repositories/       # Data access layer
│   ├── models/            # Database schemas
│   ├── routes/            # API route definitions
│   ├── middleware/        # Custom middleware
│   └── config/           # Configuration files
├── src/                  # React frontend
├── public/              # Static assets
└── docs/               # Documentation
```

## 🧪 Testing

### Run Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
npm test
```

### Test Coverage
```bash
npm run test:coverage
```

## 🚢 Deployment

### Docker
```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Environment Variables
See `.env.example` files for required environment variables.

## 📈 Performance

- **Database Indexing**: Optimized queries for analytics
- **Caching**: Redis integration ready
- **Rate Limiting**: API protection against abuse
- **Pagination**: Large dataset handling
- **Real-time Updates**: WebSocket integration ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- 📧 Email: support@centlogicrestaurant.com
- 📱 Discord: [Join our community](https://discord.gg/centlogic)
- 📖 Documentation: [Full docs](./docs/)

---

**Built with ❤️ by the CentLogic Team**
