# CentLogic Restaurant API Test Collection

This file provides curl commands and examples for testing all API endpoints.

## Authentication

First, login to get a JWT token:

```bash
# Login as Manager
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "manager@centlogic.com",
    "password": "password123"
  }'

# Login as Waiter
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "waiter@centlogic.com",
    "password": "password123"
  }'

# Login as Cashier
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "cashier@centlogic.com",
    "password": "password123"
  }'
```

**Note**: Replace `YOUR_JWT_TOKEN` in the examples below with the actual token from login response.

## Restaurant Management

### Get Restaurant Details
```bash
curl -X GET http://localhost:5000/api/v1/restaurant \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Update Restaurant Settings (Manager only)
```bash
curl -X PUT http://localhost:5000/api/v1/restaurant/settings \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Restaurant Name",
    "phone": "+1-555-9999",
    "settings": {
      "taxRate": 0.12
    }
  }'
```

### Get Analytics (Manager only)
```bash
# Today's analytics
curl -X GET http://localhost:5000/api/v1/restaurant/analytics?period=today \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Weekly analytics
curl -X GET http://localhost:5000/api/v1/restaurant/analytics?period=week \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Dashboard Data
```bash
curl -X GET http://localhost:5000/api/v1/restaurant/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Table Management

### Get All Tables
```bash
curl -X GET http://localhost:5000/api/v1/tables \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by status
curl -X GET http://localhost:5000/api/v1/tables?status=available \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by location
curl -X GET http://localhost:5000/api/v1/tables?location=indoor \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Specific Table
```bash
curl -X GET http://localhost:5000/api/v1/tables/TABLE_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Update Table Status
```bash
curl -X PUT http://localhost:5000/api/v1/tables/TABLE_ID/status \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "occupied"
  }'
```

### Assign Waiter to Table (Manager only)
```bash
curl -X POST http://localhost:5000/api/v1/tables/TABLE_ID/assign \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "waiterId": "WAITER_USER_ID"
  }'
```

## Menu Management

### Get All Menu Items
```bash
curl -X GET http://localhost:5000/api/v1/menu \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by category
curl -X GET http://localhost:5000/api/v1/menu?category=main \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Search menu items
curl -X GET http://localhost:5000/api/v1/menu?search=salmon \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Menu Categories
```bash
curl -X GET http://localhost:5000/api/v1/menu/categories \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Create Menu Item (Manager only)
```bash
curl -X POST http://localhost:5000/api/v1/menu \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Dish",
    "description": "Delicious new dish description",
    "price": 24.99,
    "category": "main",
    "ingredients": ["ingredient1", "ingredient2"],
    "preparationTime": 15
  }'
```

### Update Menu Item (Manager only)
```bash
curl -X PUT http://localhost:5000/api/v1/menu/MENU_ITEM_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Dish Name",
    "price": 26.99
  }'
```

### Toggle Menu Item Availability (Manager only)
```bash
curl -X PATCH http://localhost:5000/api/v1/menu/MENU_ITEM_ID/availability \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Order Management

### Get All Orders
```bash
curl -X GET http://localhost:5000/api/v1/orders \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by status
curl -X GET http://localhost:5000/api/v1/orders?status=pending \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by date
curl -X GET http://localhost:5000/api/v1/orders?date=2024-01-01 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Pagination
curl -X GET http://localhost:5000/api/v1/orders?page=2&limit=10 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Specific Order
```bash
curl -X GET http://localhost:5000/api/v1/orders/ORDER_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Create New Order
```bash
curl -X POST http://localhost:5000/api/v1/orders \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "tableNumber": 5,
    "items": [
      {
        "menuItem": "MENU_ITEM_ID",
        "quantity": 2,
        "specialInstructions": "Medium rare"
      }
    ],
    "specialInstructions": "Customer has allergies"
  }'
```

### Update Order Status
```bash
curl -X PATCH http://localhost:5000/api/v1/orders/ORDER_ID/status \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "ready"
  }'
```

### Add Items to Order
```bash
curl -X POST http://localhost:5000/api/v1/orders/ORDER_ID/items \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "menuItem": "MENU_ITEM_ID",
    "quantity": 1,
    "specialInstructions": "Extra sauce"
  }'
```

### Cancel Order
```bash
curl -X DELETE http://localhost:5000/api/v1/orders/ORDER_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "reason": "Customer requested cancellation"
  }'
```

### Get Orders by Table
```bash
curl -X GET http://localhost:5000/api/v1/orders/table/TABLE_NUMBER \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Active Orders
```bash
curl -X GET http://localhost:5000/api/v1/orders/active \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Payment Processing

### Get Payment History
```bash
curl -X GET http://localhost:5000/api/v1/payments \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by payment method
curl -X GET http://localhost:5000/api/v1/payments?method=card \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by status
curl -X GET http://localhost:5000/api/v1/payments?status=completed \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Process Payment
```bash
curl -X POST http://localhost:5000/api/v1/payments \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORDER_ID",
    "amount": 65.50,
    "paymentMethod": "card",
    "transactionId": "txn_1234567890",
    "cardDetails": {
      "last4": "1234",
      "brand": "visa"
    }
  }'
```

### Process Cash Payment
```bash
curl -X POST http://localhost:5000/api/v1/payments \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORDER_ID",
    "amount": 65.50,
    "paymentMethod": "cash",
    "notes": "Exact change provided"
  }'
```

### Process Refund (Manager only)
```bash
curl -X POST http://localhost:5000/api/v1/payments/PAYMENT_ID/refund \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 30.00,
    "reason": "Customer complaint - food was cold"
  }'
```

### Get Daily Payment Summary
```bash
curl -X GET http://localhost:5000/api/v1/payments/daily-summary \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Staff Management (Manager Only)

### Get All Staff
```bash
curl -X GET http://localhost:5000/api/v1/staff \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by role
curl -X GET http://localhost:5000/api/v1/staff?role=waiter \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by active status
curl -X GET http://localhost:5000/api/v1/staff?isActive=true \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Specific Staff Member
```bash
curl -X GET http://localhost:5000/api/v1/staff/STAFF_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Create Staff Member
```bash
curl -X POST http://localhost:5000/api/v1/staff \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Staff Member",
    "email": "newstaff@centlogic.com",
    "password": "password123",
    "role": "waiter"
  }'
```

### Update Staff Member
```bash
curl -X PUT http://localhost:5000/api/v1/staff/STAFF_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "role": "cashier"
  }'
```

### Toggle Staff Status
```bash
curl -X PATCH http://localhost:5000/api/v1/staff/STAFF_ID/status \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get Staff Schedule
```bash
curl -X GET http://localhost:5000/api/v1/staff/STAFF_ID/schedule \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Update Staff Schedule
```bash
curl -X PUT http://localhost:5000/api/v1/staff/STAFF_ID/schedule \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "workDays": ["monday", "tuesday", "wednesday"],
    "shifts": [
      {
        "day": "monday",
        "startTime": "09:00",
        "endTime": "17:00"
      },
      {
        "day": "tuesday",
        "startTime": "09:00",
        "endTime": "17:00"
      }
    ]
  }'
```

### Delete Staff Member
```bash
curl -X DELETE http://localhost:5000/api/v1/staff/STAFF_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Health Check & Documentation

### Health Check
```bash
curl -X GET http://localhost:5000/health
```

### API Documentation
Open in browser: `http://localhost:5000/api-docs`

## Testing Workflow

1. **Start with Authentication**: Login with different roles to get tokens
2. **Test Restaurant Data**: Get restaurant info and settings
3. **Menu Operations**: Browse menu, create/update items (as manager)
4. **Table Management**: Check table status, assign waiters
5. **Order Lifecycle**: Create → Update Status → Add Items → Complete
6. **Payment Processing**: Process payments for completed orders
7. **Staff Operations**: Manage staff members and schedules (as manager)

## Common Response Codes

- **200**: Success
- **201**: Created successfully
- **400**: Bad request / Validation error
- **401**: Unauthorized (invalid/missing token)
- **403**: Forbidden (insufficient permissions)
- **404**: Resource not found
- **409**: Conflict (duplicate resource)
- **500**: Internal server error

## Notes

- Replace `YOUR_JWT_TOKEN` with actual token from login
- Replace ID placeholders (`ORDER_ID`, `MENU_ITEM_ID`, etc.) with actual IDs from your database
- Use the seeder script to populate test data: `npm run seed`
- Check Swagger docs at `http://localhost:5000/api-docs` for interactive testing
