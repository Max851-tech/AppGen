# Architecture Overview - E-Commerce Application

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER                          │
│                  (React Frontend)                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────┐ │   │
│  │  │  Catalog     │  │  Cart        │  │ Checkout │ │   │
│  │  │  Page        │  │  Page        │  │  Page    │ │   │
│  │  └──────────────┘  └──────────────┘  └──────────┘ │   │
│  │        ↓                 ↓                  ↓      │   │
│  │  ┌─────────────────────────────────────────────┐  │   │
│  │  │         Custom React Hooks                 │  │   │
│  │  │  • useProducts()                           │  │   │
│  │  │  • useCart()                               │  │   │
│  │  │  • usePayment()                            │  │   │
│  │  └─────────────────────────────────────────────┘  │   │
│  │        ↓        ↓        ↓        ↓               │   │
│  │  ┌─────────────────────────────────────────────┐  │   │
│  │  │      Axios API Client (api.js)             │  │   │
│  │  │  • productService                          │  │   │
│  │  │  • cartService                             │  │   │
│  │  │  • paymentService                          │  │   │
│  │  └─────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                    HTTP/REST
            (CORS enabled communication)
                       │
┌──────────────────────┴──────────────────────────────────────┐
│                      SERVER LAYER                          │
│                  (Express Backend)                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │         Express.js Routes                   │  │   │
│  │  │  • /api/products                            │  │   │
│  │  │  • /api/cart                                │  │   │
│  │  │  • /api/payment                             │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  │           ↓          ↓          ↓                  │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │         Controllers                         │  │   │
│  │  │  • productController                        │  │   │
│  │  │  • cartController                           │  │   │
│  │  │  • paymentController                        │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  │           ↓          ↓          ↓                  │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │         Data Models                         │  │   │
│  │  │  • Product.js                               │  │   │
│  │  │  • CartItem.js                              │  │   │
│  │  │  • Order.js                                 │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  │           ↓          ↓          ↓                  │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │      SQLite Database Interface              │  │   │
│  │  │  (db.js - Promise-based)                    │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                   SQLite3
                       │
┌──────────────────────┴──────────────────────────────────────┐
│                    DATA LAYER                              │
│              (SQLite Database)                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────┐ │   │
│  │  │  products    │  │  cart_items  │  │  orders  │ │   │
│  │  │  table       │  │  table       │  │  table   │ │   │
│  │  │              │  │              │  │          │ │   │
│  │  │  • id        │  │  • id        │  │  • id    │ │   │
│  │  │  • name      │  │  • session_id│  │  • total │ │   │
│  │  │  • price     │  │  • product_id│  │  • items │ │   │
│  │  │  • stock     │  │  • quantity  │  │  • status│ │   │
│  │  │  • image_url │  │  • price     │  │          │ │   │
│  │  │  • ...       │  │  • ...       │  │  • ...   │ │   │
│  │  └──────────────┘  └──────────────┘  └──────────┘ │   │
│  │                                                     │   │
│  │                  ecommerce.db                       │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

### Product Catalog Flow
```
User visits app
     ↓
React App initializes (App.js)
     ↓
Catalog page mounts
     ↓
useProducts() hook executes
     ↓
axios → GET /api/products
     ↓
Backend: productController.getAll()
     ↓
Product.getAll() model
     ↓
SQLite query: SELECT * FROM products
     ↓
Response: Array of products
     ↓
React renders ProductCard components
     ↓
User sees product catalog
```

### Add to Cart Flow
```
User clicks "Add to Cart"
     ↓
ProductCard captures productId & quantity
     ↓
onAddToCart() callback triggered
     ↓
useCart.addToCart() executes
     ↓
axios → POST /api/cart/:sessionId/add
     ↓
Backend: cartController.addToCart()
     ↓
Validation:
  • Check product exists
  • Verify stock available
     ↓
CartItem.addItem() model
     ↓
SQLite: INSERT or UPDATE cart_items
     ↓
fetchCart() refreshes state
     ↓
React re-renders with updated cart
     ↓
User sees item in cart (badge updates)
```

### Payment Flow
```
User clicks "Proceed to Payment"
     ↓
Collect cart items & total
     ↓
usePayment.processPayment() executes
     ↓
axios → POST /api/payment/process
     ↓
Backend: paymentController.processPayment()
     ↓
Simulate payment:
  • Create transaction ID
  • Mark as complete
     ↓
Order.create() model
     ↓
SQLite: INSERT into orders
     ↓
Update product stock:
  • CartItem.clearCart()
  • Product.updateStock()
     ↓
SQLite: UPDATE products SET stock
     ↓
Return: Order ID & confirmation
     ↓
React displays success message
     ↓
Cart clears on refresh
     ↓
User gets new session for next purchase
```

## Component Hierarchy

```
App (root)
├── Header
│   ├── Logo
│   └── Navigation
│       ├── Catalog Link
│       └── Cart Link (with badge)
├── Router
│   ├── Catalog Page
│   │   ├── useProducts hook
│   │   └── ProductCard (multiple)
│   │       ├── Product Image
│   │       ├── Product Info
│   │       ├── Quantity Input
│   │       └── Add to Cart Button
│   └── Cart Page
│       ├── useCart hook
│       ├── usePayment hook
│       ├── CartItem (multiple)
│       │   ├── Item Image
│       │   ├── Item Details
│       │   ├── Quantity Control
│       │   └── Remove Button
│       └── Order Summary
│           ├── Subtotal
│           ├── Shipping
│           ├── Total
│           └── Checkout Button
└── Footer

```

## State Management Architecture

### Session State
```javascript
// Persisted in localStorage
sessionId = "session_<timestamp>_<random>"

// Used for:
• Cart identification
• Order tracking
• Session continuity
```

### Component States

**useProducts Hook:**
- products: Array of products
- loading: Boolean
- error: Error message string

**useCart Hook:**
- items: Cart items with details
- total: Calculated total amount
- loading: Operation in progress
- error: Error message string

**usePayment Hook:**
- loading: Payment processing
- error: Payment error
- success: Payment confirmed
- orderId: Created order ID

## API Response Patterns

### Success Response
```json
{
  "id": 1,
  "name": "Product Name",
  "price": 99.99,
  ...
}
```

### Error Response
```json
{
  "error": "Error message describing what went wrong"
}
```

## Database Schema

### Products Table
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL,
  stock INTEGER NOT NULL,
  image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Cart Items Table
```sql
CREATE TABLE cart_items (
  id INTEGER PRIMARY KEY,
  session_id TEXT NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
)
```

### Orders Table
```sql
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  session_id TEXT NOT NULL,
  total_amount REAL NOT NULL,
  payment_status TEXT DEFAULT 'pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Order Items Table
```sql
CREATE TABLE order_items (
  id INTEGER PRIMARY KEY,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
)
```

## Technology Decision Rationale

### Frontend: React
- **Why**: Component-based, reusable UI
- **Hooks**: Modern state management without classes
- **Routing**: React Router for SPA navigation

### Backend: Express.js
- **Why**: Lightweight, flexible, fast
- **Async/Await**: Modern error handling
- **RESTful**: Standard API conventions

### Database: SQLite
- **Why**: Serverless, no setup required
- **Perfect for**: Small to medium applications
- **Local development**: No external service needed

### Testing: Jest + React Testing Library
- **Why**: Comprehensive coverage
- **User-centric**: Tests what users do
- **Mocking**: Easy to isolate components

## Scalability Considerations

### Future Improvements
1. **Authentication**: Add user accounts
2. **Stripe Integration**: Real payment processing
3. **Caching**: Redis for session/product data
4. **Database**: Migrate to PostgreSQL
5. **File Storage**: AWS S3 for images
6. **Microservices**: Split backend services
7. **Container**: Docker for deployment
8. **CI/CD**: Automated testing and deployment

---

This architecture provides a solid foundation for an e-commerce application with clear separation of concerns and room for growth!
