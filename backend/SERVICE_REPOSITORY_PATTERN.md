# Service Repository Pattern Implementation

This project now implements the **Service Repository Pattern** on top of the existing MVC architecture, providing better separation of concerns, testability, and maintainability.

## Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Controllers   │───▶│    Services     │───▶│  Repositories   │───▶│     Models      │
│  (HTTP Layer)   │    │ (Business Logic)│    │ (Data Access)   │    │   (Database)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Layers Explained

### 1. Controllers (HTTP Layer)
- Handle HTTP requests and responses
- Validate input data
- Call appropriate services
- Format and return responses
- **Location**: `backend/controllers/`

### 2. Services (Business Logic Layer)
- Contain business logic and rules
- Orchestrate multiple repositories
- Handle complex operations
- Validate business rules
- **Location**: `backend/services/`

### 3. Repositories (Data Access Layer)
- Handle database operations
- Provide abstraction over data models
- Implement CRUD operations
- Handle database-specific logic
- **Location**: `backend/repositories/`

### 4. Models (Database Layer)
- Define database schemas
- Handle data validation
- Define relationships
- **Location**: `backend/models/`

## Implemented Services

### AuthService
- User registration and authentication
- Password management
- Profile updates
- Permission verification

### ManagerService
- Dashboard data aggregation
- Staff management
- Menu item management
- Sales analytics

### WaiterService
- Order management
- Table assignments
- Menu item access
- Order status updates

### CashierService
- Payment processing
- Receipt generation
- Daily sales reports
- Order cancellation

## Implemented Repositories

### BaseRepository
- Common CRUD operations
- Generic database methods
- Error handling patterns
- Reusable across all entities

### UserRepository
- User-specific queries
- Staff management
- Role-based filtering
- Active status management

### RestaurantRepository
- Table management
- Restaurant settings
- Table status updates
- Waiter assignments

### MenuItemRepository
- Menu item CRUD
- Availability management
- Stock tracking
- Popular items queries

### OrderRepository
- Order lifecycle management
- Status tracking
- Revenue calculations
- Order analytics

## Benefits of This Pattern

### 1. Separation of Concerns
- Controllers only handle HTTP concerns
- Services handle business logic
- Repositories handle data access
- Models define data structure

### 2. Testability
- Each layer can be tested independently
- Services can be unit tested without database
- Repositories can be mocked in service tests
- Controllers can be tested with mocked services

### 3. Reusability
- Services can be reused across multiple controllers
- Repositories can be reused across multiple services
- Common patterns are abstracted in base classes

### 4. Maintainability
- Business logic is centralized in services
- Data access logic is centralized in repositories
- Changes to business rules only affect service layer
- Database changes only affect repository layer

### 5. Flexibility
- Easy to swap data sources (different databases)
- Easy to add new business rules
- Easy to add new data access patterns
- Easy to add caching layers

## Usage Examples

### Controller Using Service
```javascript
// Before (Direct Model Access)
export const getStaff = async (req, res, next) => {
  try {
    const staff = await User.find({
      restaurantId: req.user.restaurantId,
      role: { $in: ['cashier', 'waiter'] }
    }).select('-password');
    
    res.json({ status: 'success', data: { staff } });
  } catch (error) {
    next(error);
  }
};

// After (Service Pattern)
export const getStaff = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const filters = req.query;
    const staff = await ManagerService.getStaff(restaurantId, filters);
    
    res.json({ status: 'success', data: { staff } });
  } catch (error) {
    next(error);
  }
};
```

### Service Using Repository
```javascript
// Service Layer
async getStaff(restaurantId, filters = {}) {
  try {
    const roles = filters.role ? [filters.role] : ['cashier', 'waiter'];
    return await this.repository.findStaffByRestaurant(restaurantId, roles);
  } catch (error) {
    throw this.handleError(error);
  }
}
```

### Repository Implementation
```javascript
// Repository Layer
async findStaffByRestaurant(restaurantId, roles = ['cashier', 'waiter']) {
  return await this.model.find({
    restaurantId,
    role: { $in: roles }
  }).select('-password');
}
```

## Error Handling

The pattern implements consistent error handling across all layers:

1. **Repository Layer**: Catches database errors and throws them up
2. **Service Layer**: Catches and transforms errors with business context
3. **Controller Layer**: Catches service errors and formats HTTP responses

## Future Enhancements

### 1. Caching Layer
- Add Redis caching in services
- Cache frequently accessed data
- Implement cache invalidation strategies

### 2. Validation Layer
- Add input validation schemas
- Implement business rule validation
- Add cross-field validations

### 3. Event System
- Add event emitters in services
- Implement audit logging
- Add real-time notifications

### 4. Testing Framework
- Unit tests for services
- Integration tests for repositories
- End-to-end tests for controllers

This architecture provides a solid foundation for scaling the restaurant management system while maintaining clean, testable, and maintainable code.
