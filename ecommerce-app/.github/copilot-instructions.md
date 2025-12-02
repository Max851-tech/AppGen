# GitHub Copilot Instructions for E-commerce Application

## Project Context
This is a full-stack e-commerce application using:
- **Backend**: Node.js with Express, SQLite database
- **Frontend**: React with modern hooks
- **Testing**: Jest for backend, React Testing Library for frontend

## Code Generation Principles

### Backend (Node.js/Express)

1. **Database Models**
   - Always use SQLite with async Promise-based patterns
   - Implement models in `/backend/models/` with CRUD operations
   - Use parameterized queries to prevent SQL injection
   - Return Promises from all database operations

2. **API Routes**
   - Place routes in `/backend/routes/` following RESTful conventions
   - Use controllers in `/backend/controllers/` for business logic
   - Return JSON responses with appropriate HTTP status codes
   - Include error handling with try-catch blocks

3. **Controllers**
   - Implement in `/backend/controllers/`
   - Validate request data before processing
   - Use consistent error responses: `{ error: "message" }`
   - Return success responses with relevant data

### Frontend (React)

1. **Component Structure**
   - Use functional components with React hooks exclusively
   - Place components in `/frontend/src/components/`
   - Create one CSS file per component
   - Props should be explicitly defined and documented

2. **Custom Hooks**
   - Place all custom hooks in `/frontend/src/hooks/`
   - Use `useState`, `useEffect`, `useCallback`, `useContext` appropriately
   - Return destructured state and functions for flexibility
   - Include error handling and loading states

3. **Pages**
   - Place page components in `/frontend/src/pages/`
   - Use React Router for navigation
   - Each page should be a self-contained functional component
   - Import and use custom hooks for business logic

4. **API Communication**
   - Use `/frontend/src/api.js` as central API client using axios
   - Create service objects: `productService`, `cartService`, `paymentService`
   - All API calls should be wrapped in custom hooks
   - Always include error states and loading indicators

### Testing

1. **Backend Tests**
   - Use Jest with supertest for API testing
   - Place tests in `/backend/__tests__/`
   - Test all CRUD operations and error cases
   - Mock database when appropriate

2. **Frontend Tests**
   - Use React Testing Library for component testing
   - Place tests in `/frontend/src/__tests__/`
   - Test user interactions and component rendering
   - Mock API calls using jest.mock()

## Naming Conventions

- **Components**: PascalCase (e.g., `ProductCard.js`)
- **Hooks**: useCamelCase (e.g., `useProducts.js`)
- **Files**: descriptive names with extensions
- **Functions**: camelCase
- **Classes**: PascalCase
- **Constants**: UPPER_SNAKE_CASE

## File Organization

```
backend/
  ├── __tests__/       # Test files
  ├── controllers/     # Business logic
  ├── database/        # DB initialization
  ├── models/          # Data models
  ├── routes/          # API endpoints
  ├── index.js         # Main server file
  └── package.json

frontend/
  ├── public/          # Static files
  ├── src/
  │   ├── __tests__/   # Test files
  │   ├── components/  # React components
  │   ├── hooks/       # Custom hooks
  │   ├── pages/       # Page components
  │   ├── api.js       # API client
  │   ├── App.js       # Main app component
  │   └── index.js     # Entry point
  └── package.json
```

## Code Quality Standards

1. **Error Handling**
   - Always use try-catch blocks
   - Provide meaningful error messages
   - Include validation for user inputs

2. **Performance**
   - Use `useCallback` for functions passed as props
   - Implement proper loading and error states
   - Avoid unnecessary re-renders with proper dependency arrays

3. **Code Style**
   - Use const by default, let when needed
   - Arrow functions for consistency
   - Destructure objects and arrays
   - Use meaningful variable names

4. **Security**
   - Validate and sanitize user inputs
   - Use parameterized queries for database
   - Implement CORS properly
   - Never expose sensitive information in frontend code

## API Response Format

All API responses should follow this pattern:

**Success**: 
```json
{
  "data": {},
  "message": "Optional success message"
}
```

**Error**: 
```json
{
  "error": "Error message"
}
```

## Testing Requirements

- Write tests for new features
- Aim for at least 70% code coverage
- Test both happy path and error cases
- Mock external dependencies

## Development Workflow

1. Create feature branch
2. Implement feature following conventions
3. Write tests for new code
4. Run `npm test` to verify
5. Update documentation if needed
6. Create pull request

## When Generating Code

Always consider:
- The existing project structure
- Consistency with current code style
- Error handling and edge cases
- User experience implications
- Performance implications
- Test coverage requirements
- Documentation needs
