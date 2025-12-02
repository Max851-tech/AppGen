# Testing Guide - E-Commerce Application

## 🧪 Complete Testing Instructions

### Prerequisites
- Node.js installed
- All dependencies installed (`npm install`)
- Backend and frontend directories set up

---

## Backend Testing

### Run All Backend Tests
```bash
cd backend
npm test
```

### Run Specific Test Suite
```bash
cd backend
npm test api.test.js
```

### Run Tests in Watch Mode
```bash
cd backend
npm test -- --watch
```

### View Test Coverage
```bash
cd backend
npm test -- --coverage
```

### Test Files Location
`backend/__tests__/api.test.js`

### What's Tested
1. **Products API**
   - ✓ GET /api/products returns all products
   - ✓ GET /api/products/:id returns single product
   - ✓ GET /api/products/:id with invalid ID returns 404
   - ✓ Validates product data structure

2. **Cart API**
   - ✓ GET /api/cart/:sessionId returns cart items
   - ✓ POST /api/cart/:sessionId/add adds item to cart
   - ✓ DELETE /api/cart/:sessionId/clear clears cart
   - ✓ Input validation for cart operations

3. **Payment API**
   - ✓ POST /api/payment/process processes payment
   - ✓ Returns success with order ID
   - ✓ Handles invalid payment data

4. **Health Check**
   - ✓ GET /api/health returns status

---

## Frontend Testing

### Run All Frontend Tests
```bash
cd frontend
npm test
```

### Run Tests Interactively
```bash
cd frontend
npm test -- --watch
```

### Generate Coverage Report
```bash
cd frontend
npm test -- --coverage
```

### Run Specific Test
```bash
cd frontend
npm test ProductCard.test.js
```

### Test Files Location
- `frontend/src/__tests__/ProductCard.test.js`
- `frontend/src/__tests__/useProducts.test.js`

### What's Tested
1. **useProducts Hook**
   - ✓ Fetches products on mount
   - ✓ Handles loading state
   - ✓ Handles error state
   - ✓ Returns products array

2. **ProductCard Component**
   - ✓ Renders product information
   - ✓ Renders price correctly
   - ✓ Renders "Add to Cart" button
   - ✓ Disables button when out of stock
   - ✓ Shows quantity input

---

## Integration Testing (Manual)

### Test Full User Journey

#### 1. Start Backend
```bash
cd backend
npm start
```
Output should show: `Server running on port 5000`

#### 2. Start Frontend (in new terminal)
```bash
cd frontend
npm start
```
Output should show React dev server starting

#### 3. Test Catalog Page
- Open http://localhost:3000
- Verify 6 products display
- Check prices and stock levels
- Verify product images load

#### 4. Test Add to Cart
- Select a product
- Change quantity (if desired)
- Click "Add to Cart"
- Verify cart badge updates
- Repeat with different products

#### 5. Test Cart Page
- Navigate to Cart page
- Verify all items display
- Check quantities are correct
- Verify total calculation

#### 6. Test Quantity Update
- Change quantity in cart
- Verify total updates
- Try setting quantity to 0 (should remove)

#### 7. Test Remove Item
- Click Remove on an item
- Verify item disappears
- Check total updates

#### 8. Test Clear Cart
- Click "Clear Cart" button
- Verify all items removed
- Verify empty cart message shows

#### 9. Test Checkout
- Add items to cart
- Click "Proceed to Payment"
- Verify success message displays
- Check Order ID appears
- Verify cart clears after refresh

#### 10. Test New Session
- After successful payment
- Refresh page (F5)
- Verify empty catalog with new session
- Should be ready for new purchase

---

## API Testing with cURL

### Test Products Endpoint
```bash
# Get all products
curl http://localhost:5000/api/products

# Get single product
curl http://localhost:5000/api/products/1
```

### Test Cart Endpoint
```bash
# Get cart
curl http://localhost:5000/api/cart/test-session-123

# Add to cart
curl -X POST http://localhost:5000/api/cart/test-session-123/add \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 2}'

# Update quantity
curl -X PUT http://localhost:5000/api/cart/test-session-123/update/1 \
  -H "Content-Type: application/json" \
  -d '{"quantity": 3}'

# Remove from cart
curl -X DELETE http://localhost:5000/api/cart/test-session-123/remove/1

# Clear cart
curl -X DELETE http://localhost:5000/api/cart/test-session-123/clear
```

### Test Payment Endpoint
```bash
curl -X POST http://localhost:5000/api/payment/process \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "test-session-123",
    "amount": 199.99,
    "items": [
      {"product_id": 1, "quantity": 2, "price": 99.99}
    ]
  }'
```

### Test Health Check
```bash
curl http://localhost:5000/api/health
```

---

## Testing Tools & Postman

### Import to Postman

1. Create new Postman collection
2. Add these requests:

**GET All Products**
```
GET http://localhost:5000/api/products
```

**GET Single Product**
```
GET http://localhost:5000/api/products/1
```

**Add to Cart**
```
POST http://localhost:5000/api/cart/session123/add
Body (JSON):
{
  "productId": 1,
  "quantity": 2
}
```

**Get Cart**
```
GET http://localhost:5000/api/cart/session123
```

**Process Payment**
```
POST http://localhost:5000/api/payment/process
Body (JSON):
{
  "sessionId": "session123",
  "amount": 199.99,
  "items": [
    {
      "product_id": 1,
      "quantity": 2,
      "price": 99.99
    }
  ]
}
```

---

## Code Coverage Goals

### Backend Coverage
- Controllers: 90%+
- Models: 90%+
- Routes: 80%+
- Overall: 85%+

### Frontend Coverage
- Components: 85%+
- Hooks: 90%+
- Pages: 80%+
- Overall: 80%+

### View Coverage Reports
```bash
# Backend
cd backend && npm test -- --coverage

# Frontend
cd frontend && npm test -- --coverage
```

Reports generated in `coverage/` directory

---

## Performance Testing

### Check Response Times
```bash
# Time the API responses
time curl http://localhost:5000/api/products

# Test with multiple requests
for i in {1..10}; do
  curl http://localhost:5000/api/products > /dev/null
done
```

### Monitor Performance
- Use Chrome DevTools Network tab
- Check React Profiler in React Developer Tools
- Monitor backend console for query times

---

## Error Testing

### Test Error Scenarios

#### Invalid Product ID
```bash
curl http://localhost:5000/api/products/99999
# Expected: 404 error
```

#### Invalid Quantity
```bash
curl -X POST http://localhost:5000/api/cart/session/add \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": -5}'
# Expected: 400 error
```

#### Missing Required Fields
```bash
curl -X POST http://localhost:5000/api/cart/session/add \
  -H "Content-Type: application/json" \
  -d '{"quantity": 1}'
# Expected: 400 error
```

#### Insufficient Stock
```bash
curl -X POST http://localhost:5000/api/cart/session/add \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 1000}'
# Expected: 400 error
```

---

## Continuous Testing

### Watch Mode Development
```bash
# Terminal 1: Backend watch
cd backend && npm test -- --watch

# Terminal 2: Frontend watch
cd frontend && npm test -- --watch

# Terminal 3: Development server
npm run dev
```

---

## GitHub Actions Integration (Future)

### Example workflow:
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm test
      - run: npm run test:backend
      - run: npm run test:frontend
```

---

## Test Checklist

- [ ] All unit tests passing
- [ ] All integration tests passing
- [ ] Error scenarios tested
- [ ] API endpoints verified
- [ ] Frontend components render correctly
- [ ] Hooks work as expected
- [ ] Full user workflow tested
- [ ] Performance acceptable
- [ ] No console errors
- [ ] Coverage above 80%

---

## Debugging Tests

### Backend Test Debugging
```bash
# Run tests with additional output
cd backend
npm test -- --verbose

# Debug specific test
npm test -- --testNamePattern="Products API"
```

### Frontend Test Debugging
```bash
# Run with debug output
cd frontend
npm test -- --debug

# Interactive mode
npm test -- --watch
# Press 'a' for all tests
# Press 'p' to filter by filename
# Press 't' to filter by test name
```

### Common Issues

**Tests timeout**
- Increase timeout: `jest.setTimeout(10000)`
- Check for unresolved promises

**Mock issues**
- Verify mock path is correct
- Check module structure matches

**Async issues**
- Use `async/await` properly
- Return promises from tests

---

## Test Maintenance

### Regular Updates
- Update dependencies: `npm update`
- Review test coverage regularly
- Add tests for new features
- Refactor tests when code changes
- Keep mocks in sync with API

---

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

**Happy Testing!** 🧪
