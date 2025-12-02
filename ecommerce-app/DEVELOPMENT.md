# Development Guide - E-Commerce Application

## Quick Development Setup

### Initial Setup
```bash
# Install all dependencies at once
npm install
cd backend && npm install && cd ../frontend && npm install && cd ..
```

### Start Development Environment

#### Option 1: Start everything together
```bash
npm run dev
```

#### Option 2: Start services separately

Terminal 1 (Backend):
```bash
npm run dev:backend
```

Terminal 2 (Frontend):
```bash
npm run dev:frontend
```

## Testing During Development

### Run all tests
```bash
npm test
```

### Run specific tests
```bash
# Backend tests only
npm run test:backend

# Frontend tests only
npm run test:frontend

# Watch mode (re-run on file changes)
cd backend && npm test -- --watch
cd frontend && npm test -- --watch
```

## Common Development Tasks

### Add a new Product API endpoint
1. Create controller in `backend/controllers/productController.js`
2. Add route in `backend/routes/products.js`
3. Add corresponding tests in `backend/__tests__/api.test.js`
4. Test with curl or Postman

### Create a new React Component
1. Create component file in `frontend/src/components/ComponentName.js`
2. Create CSS file `frontend/src/components/ComponentName.css`
3. Add tests in `frontend/src/__tests__/ComponentName.test.js`
4. Import in parent component

### Create a new Custom Hook
1. Create hook file in `frontend/src/hooks/useHookName.js`
2. Implement with useState, useEffect, etc.
3. Add tests in `frontend/src/__tests__/useHookName.test.js`
4. Use in components

## Database Management

### Reset Database
```bash
# Stop backend
# Delete backend/ecommerce.db
# Restart backend - it will create new DB with sample products
```

### Add Sample Data
Edit `backend/database/db.js` in the `createTables` function

## API Testing

### Using cURL
```bash
# Get all products
curl http://localhost:5000/api/products

# Add to cart
curl -X POST http://localhost:5000/api/cart/session123/add \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 2}'

# Get cart
curl http://localhost:5000/api/cart/session123

# Process payment
curl -X POST http://localhost:5000/api/payment/process \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "session123",
    "amount": 199.99,
    "items": [{"product_id": 1, "quantity": 2, "price": 99.99}]
  }'
```

### Using Postman
1. Import the API endpoints from above
2. Set collection variable: `base_url = http://localhost:5000/api`
3. Set session variable: `sessionId = your-session-id`

## Debugging

### Backend Debugging
```bash
# Add console.log or use VS Code debugger
# Launch with Node debugger
node --inspect backend/index.js
```

### Frontend Debugging
- Use React Developer Tools browser extension
- Use Redux DevTools for state debugging
- Check browser Console for errors
- Use Network tab to inspect API calls

## Environment Variables

### Backend (.env)
```
PORT=5000
REACT_APP_API_URL=http://localhost:5000/api
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Port Configuration

- Backend: Port 5000
- Frontend: Port 3000

To change ports:
1. Backend: Update `PORT` in `.env` and `index.js`
2. Frontend: Update in `.env`: `PORT=3001`

## Troubleshooting Common Issues

### Module not found
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
```

### Port already in use
```powershell
# Windows: Find process using port 5000
Get-NetTCPConnection -LocalPort 5000

# Kill process
taskkill /PID <PID> /F

# Or use different port
```

### CORS errors
- Verify backend is running on correct port
- Check `REACT_APP_API_URL` in frontend `.env`
- Ensure CORS middleware in `backend/index.js`

### Database locked
- Close all backend instances
- Delete `ecommerce.db`
- Restart backend

## Performance Optimization Tips

1. **Frontend**
   - Use React.memo for heavy components
   - Implement code splitting with React.lazy()
   - Use useCallback for memoized functions

2. **Backend**
   - Add database indexes
   - Implement caching
   - Use connection pooling

3. **General**
   - Monitor with Chrome DevTools
   - Check bundle size with webpack-bundle-analyzer
   - Profile performance regularly

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and test
npm test

# Commit with meaningful message
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request
```

## Deployment Checklist

- [ ] All tests passing
- [ ] No console errors or warnings
- [ ] Environment variables configured
- [ ] Build successful
- [ ] Performance acceptable
- [ ] Security review completed
- [ ] Documentation updated

## Useful Commands Reference

```bash
# Root level
npm install                # Install all dependencies
npm start                  # Start backend + frontend
npm test                   # Run all tests
npm run build             # Build frontend for production

# Backend only
cd backend
npm start                  # Start server
npm run dev               # Start with auto-reload
npm test                  # Run backend tests

# Frontend only
cd frontend
npm start                  # Start dev server
npm test                  # Run frontend tests
npm run build             # Build for production
```

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)

---

**Happy developing!** 🚀
