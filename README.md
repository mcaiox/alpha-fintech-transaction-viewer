# Alpha Group - Secure Transaction Viewer

A role-based transaction management system built for Alpha Group's fintech platform, demonstrating secure financial transaction handling with proper access controls.

## 🏗️ Architecture Overview

This application implements a **role-based access control (RBAC)** system with three distinct user roles:

- **Inputter**: Can create new transactions
- **Approver**: Can view and approve pending transactions  
- **Auditor**: Read-only access to all transactions

### Technology Stack

**Backend:**
- **NestJS** with TypeScript - Enterprise-grade Node.js framework
- **JWT Authentication** - Simulating AWS Cognito-style auth
- **Role-based Guards** - Fine-grained permission control
- **RESTful API** - Clean, documented endpoints

**Frontend:**
- **React 18** with TypeScript - Modern, type-safe UI
- **Vite** - Fast development and build tooling
- **Tailwind CSS** - Professional, responsive styling
- **React Router** - Client-side routing
- **Axios** - HTTP client with interceptors

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
npm run start:dev
```

The backend will start on `http://localhost:3000`

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🔐 Authentication & Authorization

### Demo Credentials
```
Inputter:  inputter@alpha.com / password123
Approver:  approver@alpha.com / password123  
Auditor:   auditor@alpha.com / password123
```

### JWT Token Structure
```json
{
  "sub": "user-id",
  "email": "user@alpha.com", 
  "role": "inputter|approver|auditor",
  "iat": 1234567890,
  "exp": 1234654290
}
```

### Role-Based Permissions

| Endpoint | Inputter | Approver | Auditor |
|----------|----------|----------|---------|
| `GET /api/transactions` | ✅ | ✅ | ✅ |
| `POST /api/transactions` | ✅ | ❌ | ❌ |
| `POST /api/transactions/:id/approve` | ❌ | ✅ | ❌ |

## 🏛️ Design Decisions & Best Practices

### 1. **Security-First Approach**
- **JWT with proper expiration** (24 hours)
- **Role-based guards** at both API and UI levels
- **Input validation** using class-validator
- **CORS configuration** for frontend integration
- **Error handling** that doesn't expose sensitive data

### 2. **Scalable Architecture**
- **Modular NestJS structure** with clear separation of concerns
- **Service layer pattern** for business logic
- **Repository pattern** ready for database integration
- **TypeScript throughout** for type safety

### 3. **Fintech Compliance Considerations**
- **Audit trails** for all transaction operations
- **Immutable transaction records** once created
- **Role-based access** following principle of least privilege
- **Professional UI** suitable for financial applications

### 4. **Frontend Design Patterns**
- **Context-based state management** for authentication
- **Role-based component rendering** 
- **Responsive design** with Tailwind CSS
- **Error boundaries** and loading states
- **Professional UX** with proper feedback

### 5. **API Design**
- **RESTful conventions** with proper HTTP methods
- **Consistent error responses** with status codes
- **Request/response validation** using DTOs
- **Proper HTTP status codes** for different scenarios

## 📁 Project Structure

```
alpha-fintech-test/
├── backend/
│   ├── src/
│   │   ├── auth/           # Authentication & authorisation
│   │   ├── transactions/   # Transaction management
│   │   ├── users/          # User management
│   │   ├── common/         # Shared types & enums
│   │   └── main.ts         # Application entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript definitions
│   │   └── main.tsx        # Application entry point
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 🔧 API Endpoints

### Authentication
```
POST /api/auth/login
```

### Transactions
```
GET    /api/transactions          # Get all transactions
POST   /api/transactions          # Create new transaction (Inputter only)
POST   /api/transactions/:id/approve  # Approve transaction (Approver only)
```

## 🎨 UI/UX Features

### Role-Based Interfaces
- **Inputter Dashboard**: Transaction creation form + transaction list
- **Approver Dashboard**: Transaction list with approve buttons + approval info
- **Auditor Dashboard**: Read-only transaction list + audit information

### Professional Design
- **Clean, modern interface** suitable for financial applications
- **Responsive design** that works on all devices
- **Loading states** and error handling
- **Accessible components** with proper ARIA labels
- **Consistent color scheme** with semantic colors

## 🧪 Testing Strategy

The application is designed with testing in mind:

- **Unit tests** for services and components
- **Integration tests** for API endpoints
- **E2E tests** for user workflows
- **Type safety** with TypeScript throughout

## 🚀 Deployment Considerations

### Backend (NestJS)
- **Docker containerisation** ready
- **Environment variables** for configuration
- **Health check endpoints** for monitoring
- **Logging** with proper levels

### Frontend (React + Vite)
- **Static asset optimisation** with Vite
- **CDN-ready** build output
- **Environment-specific** configurations
- **Progressive Web App** capabilities

## 🔒 Security Features

1. **JWT Token Management**
   - Secure token storage in localStorage
   - Automatic token refresh handling
   - Proper token expiration

2. **Role-Based Access Control**
   - Backend guards for API protection
   - Frontend role-based UI rendering
   - Principle of least privilege

3. **Input Validation**
   - Server-side validation with class-validator
   - Client-side form validation
   - SQL injection prevention (when using database)

4. **Error Handling**
   - Secure error messages
   - Proper HTTP status codes
   - Client-side error boundaries

## 📈 Scalability Considerations

### Database Integration
The current implementation uses in-memory storage, but is designed for easy database integration:

- **PostgreSQL** for transaction data
- **Redis** for session management
- **Proper indexing** on frequently queried fields
- **Database migrations** for schema changes

### Performance Optimisation
- **API response caching** strategies
- **Frontend code splitting** with React.lazy
- **Image optimisation** and asset compression
- **Database query optimisation**

## 🤝 Contributing

This project demonstrates best practices for:
- **Clean code** with proper documentation
- **Type safety** with TypeScript
- **Security** with proper authentication
- **Scalability** with modular architecture
- **Maintainability** with clear separation of concerns

## 📞 Support

For questions about this implementation or to discuss the architecture decisions, please refer to the code comments and this README documentation.

---

**Built for Alpha Group International Plc**  
*Demonstrating enterprise-grade fintech application development* 