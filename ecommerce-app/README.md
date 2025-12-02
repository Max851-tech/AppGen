# E-Commerce Application

A full-stack e-commerce web application built with Node.js, Express, React, and SQLite. This project demonstrates modern web development practices with a complete product catalog, shopping cart, and payment simulation system.

## 🎯 Features

### Product Catalog
- Browse all available products with detailed information
- View product descriptions, prices, and stock levels
- Product images and specifications
- Real-time stock availability

### Shopping Cart
- Add products to cart with quantity selection
- Modify quantities in cart
- Remove items from cart
- Clear entire cart
- Real-time cart total calculation
- Cart persistence during session

### Payment System
- Simulated payment processing
- Order creation and confirmation
- Order summary with itemized breakdown
- Session-based order tracking
- Payment success notifications

### Admin Features
- Add new products to catalog
- Manage inventory/stock levels
- Track order history

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite3
- **Testing**: Jest + Supertest
- **Package Manager**: npm

### Frontend
- **Library**: React 18.2
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: CSS3 with CSS modules
- **Testing**: React Testing Library
- **Package Manager**: npm

## 📋 Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- Git (optional, for cloning)
- A modern web browser

## 🚀 Quick Start

### 1. Clone or Download the Project

```bash
cd ecommerce-app
```

### 2. Install Dependencies

#### Install all dependencies (from root directory):
```bash
npm install
cd backend && npm install && cd ../frontend && npm install && cd ..
```

Or install separately:

**Backend:**
```bash
cd backend
npm install
cd ..
```

**Frontend:**
```bash
cd frontend
npm install
cd ..
```

### 3. Start the Application

#### Start both backend and frontend:
```bash
npm start
```

This command starts:
- Backend server on `http://localhost:5000`
- Frontend app on `http://localhost:3000`

#### Or start separately:

**Start Backend only:**
```bash
npm run start:backend
```

The backend will be available at `http://localhost:5000/api`

**Start Frontend only:**
```bash
npm run start:frontend
```

The frontend will be available at `http://localhost:3000`

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 📝 Available Commands

### From Root Directory

```bash
# Start both backend and frontend
npm start

# Start backend in development mode with auto-reload
npm run dev:backend

# Start frontend in development mode
npm run dev:frontend

# Run all tests
npm test

# Run backend tests only
npm run test:backend

# Run frontend tests only
npm run test:frontend

# Build frontend for production
npm run build
```

### Backend Commands (from backend directory)

```bash
cd backend

# Start backend server
npm start

# Start with automatic reload on file changes
npm run dev

# Run backend tests
npm test
```

### Frontend Commands (from frontend directory)

```bash
cd frontend

# Start development server
npm start

# Run tests
npm test

# Build for production
npm run build
```

## 📁 Project Structure

```
ecommerce-app/
├── backend/
│   ├── __tests__/              # Test files
│   │   └── api.test.js
│   ├── controllers/            # Business logic
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── paymentController.js
│   ├── database/               # Database setup
│   │   └── db.js
│   ├── models/                 # Data models
│   │   ├── Product.js
│   │   ├── CartItem.js
│   │   └── Order.js
│   ├── routes/                 # API routes
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── payment.js
│   ├── .env                    # Environment variables
│   ├── index.js                # Main server file
│   ├── jest.config.js          # Jest configuration
│   └── package.json
│
├── frontend/
│   ├── public/                 # Static assets
│   │   └── index.html
│   ├── src/
│   │   ├── __tests__/          # Test files
│   │   │   ├── ProductCard.test.js
│   │   │   └── useProducts.test.js
│   │   ├── components/         # React components
│   │   │   ├── ProductCard.js
│   │   │   ├── ProductCard.css
│   │   │   ├── CartItem.js
│   │   │   └── CartItem.css
│   │   ├── hooks/              # Custom React hooks
│   │   │   ├── useProducts.js
│   │   │   ├── useCart.js
│   │   │   └── usePayment.js
│   │   ├── pages/              # Page components
│   │   │   ├── Catalog.js
│   │   │   ├── Catalog.css
│   │   │   ├── Cart.js
│   │   │   └── Cart.css
│   │   ├── api.js              # API client
│   │   ├── App.js              # Main app component
│   │   ├── App.css
│   │   ├── index.js            # Entry point
│   │   ├── index.css
│   │   ├── setupTests.js       # Test setup
│   │   └── .env                # Environment variables
│   ├── jest.config.js          # Jest configuration
│   └── package.json
│
├── .github/
│   └── copilot-instructions.md # GitHub Copilot instructions
│
├── package.json                # Root package.json
└── README.md                   # This file
```

## 🔄 Workflow

### User Journey

1. **Browse Products**
   - User visits the application at `http://localhost:3000`
   - Sees catalog of available products
   - Can view product details, prices, and stock

2. **Add to Cart**
   - Selects desired quantity
   - Clicks "Add to Cart" button
   - Product is added to shopping cart
   - Cart count updates in navigation

3. **Manage Cart**
   - Navigates to cart page
   - Views all items in cart
   - Can update quantities or remove items
   - Sees real-time total calculation

4. **Checkout**
   - Clicks "Proceed to Payment"
   - Payment is simulated
   - Order is created and confirmed
   - Success message shows Order ID
   - Cart is cleared for next session

## 📊 Sample Products

The application comes with 6 pre-loaded sample products:

1. **Laptop Pro** - $1,299.99 (10 in stock)
2. **Wireless Mouse** - $29.99 (50 in stock)
3. **USB-C Cable** - $12.99 (100 in stock)
4. **4K Monitor** - $399.99 (15 in stock)
5. **Mechanical Keyboard** - $89.99 (30 in stock)
6. **Webcam HD** - $59.99 (25 in stock)

## 🧪 Testing

### Backend Tests

Run backend tests with coverage:
```bash
cd backend
npm test
```

Tests cover:
- Product retrieval and creation
- Cart operations (add, remove, update)
- Payment processing
- Error handling

### Frontend Tests

Run frontend tests:
```bash
cd frontend
npm test
```

Tests cover:
- Component rendering
- User interactions
- Hook functionality
- API integration (mocked)

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product

### Cart
- `GET /api/cart/:sessionId` - Get cart items
- `POST /api/cart/:sessionId/add` - Add item to cart
- `DELETE /api/cart/:sessionId/remove/:productId` - Remove item
- `PUT /api/cart/:sessionId/update/:productId` - Update quantity
- `DELETE /api/cart/:sessionId/clear` - Clear entire cart

### Payment
- `POST /api/payment/process` - Process payment
- `GET /api/payment/:paymentId` - Get payment status

## 🔐 Security Considerations

- SQL injection prevention through parameterized queries
- CORS enabled for frontend-backend communication
- Input validation on all API endpoints
- Session-based cart management
- Environment variables for sensitive configuration

## 📈 Performance Optimization

- React hooks for efficient state management
- Lazy loading of components
- CSS optimization
- API response caching where applicable
- Optimized database queries

## 🐛 Troubleshooting

### Backend won't start
- Ensure port 5000 is available: `netstat -ano | findstr :5000`
- Check that Node.js is installed: `node --version`
- Verify dependencies: `npm install` in backend directory

### Frontend won't start
- Ensure port 3000 is available
- Clear node_modules and reinstall: `rm -r node_modules && npm install`
- Check for conflicting processes

### Database errors
- Delete `backend/ecommerce.db` and restart backend to recreate
- Ensure write permissions in backend directory

### CORS errors
- Verify backend is running on port 5000
- Check `.env` files in both frontend and backend
- Ensure `REACT_APP_API_URL` is set correctly

## 📚 Key Technologies Explained

### React Hooks Used
- `useState`: State management
- `useEffect`: Side effects and data fetching
- `useCallback`: Memoized callbacks
- `useContext`: Global state (future enhancement)

### Express Patterns
- RESTful API design
- Middleware for CORS and body parsing
- Error handling middleware
- Async/await patterns

### SQLite Features
- Serverless database (no separate server needed)
- File-based storage
- ACID compliance
- Perfect for small to medium applications

## 🚀 Deployment

### Deploy Backend
The backend can be deployed to services like:
- Heroku
- Railway
- Render
- AWS Lambda

### Deploy Frontend
The frontend can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 📝 GitHub Copilot Integration

This project includes comprehensive Copilot instructions in `.github/copilot-instructions.md` for optimal AI-assisted development. Copilot will:
- Generate code following project conventions
- Create components with proper React hooks
- Generate tests automatically
- Maintain consistent file structure

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [SQLite Tutorial](https://www.sqlite.org/cli.html)
- [Jest Testing](https://jestjs.io)
- [React Testing Library](https://testing-library.com/react)

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## ✨ Future Enhancements

- [ ] User authentication and registration
- [ ] Real Stripe payment integration
- [ ] Order history tracking
- [ ] Product reviews and ratings
- [ ] Search and filtering
- [ ] Category management
- [ ] Discount codes
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Database migration tools

## 🤝 Support

For issues, questions, or suggestions:
1. Check existing documentation
2. Review troubleshooting section
3. Open an issue with detailed description
4. Include error messages and steps to reproduce

## 🎯 Development Best Practices

1. Always run tests before committing
2. Follow the Copilot instructions for consistency
3. Update documentation with new features
4. Use meaningful commit messages
5. Keep dependencies up to date
6. Test on different browsers
7. Monitor performance regularly

---

**Happy Coding! 🚀** Build amazing e-commerce experiences with this modern stack!
