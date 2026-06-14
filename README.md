# Auth Service

A simple React-based authentication service with Material UI components, featuring login and registration pages, user context state management, and JWT-based authentication.

## Features

- ✅ User registration with form validation
- ✅ User login with JWT token management
- ✅ Protected routes using PrivateRoute component
- ✅ User context for global state management
- ✅ Material UI components for modern UI
- ✅ Responsive design
- ✅ Error handling and loading states
- ✅ User profile dashboard
- ✅ Navigation bar with user menu

## Project Structure

```
auth-service/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation bar with user menu
│   │   └── PrivateRoute.tsx    # Protected route wrapper
│   ├── context/
│   │   └── AuthContext.tsx     # Authentication context and provider
│   ├── hooks/
│   │   └── useAuth.ts          # Custom hook to use auth context
│   ├── pages/
│   │   ├── Login.tsx           # Login page
│   │   ├── Register.tsx        # Registration page
│   │   └── Dashboard.tsx       # Protected dashboard page
│   ├── services/
│   │   └── AuthService.ts      # API service for authentication
│   ├── App.tsx                 # Main app component with routing
│   └── index.tsx               # React app entry point
├── package.json
├── tsconfig.json
├── .gitignore
├── .env.example
└── README.md
```

## Installation

1. Navigate to the project directory:
```bash
cd auth-service
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your API endpoint (if needed):
```
REACT_APP_API_URL=http://localhost:3001/api
```

## Usage

### Development

Start the development server:
```bash
npm start
```

The app will run on `http://localhost:3000`

### Build

Create a production build:
```bash
npm run build
```

### Testing

Run tests:
```bash
npm test
```

### Linting

Run ESLint:
```bash
npm run lint
```

## Authentication Flow

1. **User Registration**: New users can register with email, password, and name
2. **User Login**: Users can login with email and password
3. **Token Storage**: JWT token is stored in localStorage upon successful login
4. **Protected Routes**: Dashboard is protected and requires authentication
5. **User Context**: User information is stored in React context for global access
6. **Auto-logout**: Token is cleared from localStorage on logout

## API Endpoints

The service expects the following backend API endpoints:

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (requires Bearer token)

### Expected Responses

**Register/Login Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

**Get Current User Response:**
```json
{
  "id": "user_id",
  "email": "user@example.com",
  "name": "User Name"
}
```

## Components

### AuthProvider
Wraps the app to provide authentication context to all components. Manages auth state and provides login/register/logout functions.

### PrivateRoute
Protects routes that require authentication. Redirects unauthenticated users to login page.

### Navbar
Application header with navigation. Shows login/register links for unauthenticated users, and user menu for authenticated users.

### useAuth Hook
Custom hook to access auth context. Throws error if used outside AuthProvider.

## Customization

### Themes
Modify the theme in `src/App.tsx`:
```tsx
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
  },
});
```

### API Base URL
Set `REACT_APP_API_URL` environment variable to point to your backend API.

## Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Client-side routing
- **@mui/material** - Material UI components
- **@mui/icons-material** - Material UI icons
- **@emotion/react** - CSS-in-JS library
- **@emotion/styled** - Styling solution
- **axios** - HTTP client
- **typescript** - Static typing

## Notes

- This is a frontend-only implementation. You'll need a backend API to handle authentication.
- Tokens are stored in localStorage. For production, consider using more secure storage methods.
- Implement HTTPS for production deployments.
- Add CORS configuration on your backend if it's on a different domain.

## License

MIT
