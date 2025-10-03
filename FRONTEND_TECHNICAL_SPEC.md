# Frontend Technical Specification

## 🏗️ **Architecture Overview**

### **System Architecture**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Supabase DB   │
│   (React)       │◄──►│   (Django)      │◄──►│   (PostgreSQL)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### **Technology Stack**
- **Frontend Framework**: React 18.2+ with TypeScript
- **State Management**: Redux Toolkit + RTK Query
- **UI Library**: Material-UI (MUI) v5
- **Routing**: React Router v6
- **HTTP Client**: Axios with interceptors
- **Form Handling**: React Hook Form + Yup
- **Styling**: Emotion (CSS-in-JS)
- **Build Tool**: Vite
- **Testing**: Jest + React Testing Library + Cypress

## 📁 **Project Structure**

```
frontend/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/           # Reusable components
│   │   ├── common/          # Generic components
│   │   │   ├── Button/
│   │   │   ├── Input/
│   │   │   ├── Modal/
│   │   │   ├── Loading/
│   │   │   └── ErrorBoundary/
│   │   ├── forms/           # Form components
│   │   │   ├── LoginForm/
│   │   │   ├── RegisterForm/
│   │   │   ├── RoutineForm/
│   │   │   └── RatingForm/
│   │   ├── layout/          # Layout components
│   │   │   ├── Header/
│   │   │   ├── Sidebar/
│   │   │   ├── Footer/
│   │   │   └── Layout/
│   │   └── features/        # Feature-specific components
│   │       ├── auth/
│   │       ├── routines/
│   │       ├── ratings/
│   │       └── voting/
│   ├── pages/               # Page components
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   └── ForgotPasswordPage.tsx
│   │   ├── dashboard/
│   │   │   ├── StudentDashboard.tsx
│   │   │   ├── MentorDashboard.tsx
│   │   │   └── AdminDashboard.tsx
│   │   ├── routines/
│   │   │   ├── RoutineListPage.tsx
│   │   │   ├── RoutineDetailPage.tsx
│   │   │   └── CreateRoutinePage.tsx
│   │   ├── ratings/
│   │   │   ├── RatingListPage.tsx
│   │   │   ├── MentorRatingsPage.tsx
│   │   │   └── CreateRatingPage.tsx
│   │   └── voting/
│   │       ├── VoteListPage.tsx
│   │       ├── VoteResultsPage.tsx
│   │       └── CastVotePage.tsx
│   ├── hooks/               # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useApi.ts
│   │   ├── useLocalStorage.ts
│   │   └── useDebounce.ts
│   ├── services/            # API services
│   │   ├── api.ts
│   │   ├── authService.ts
│   │   ├── routineService.ts
│   │   ├── ratingService.ts
│   │   └── votingService.ts
│   ├── store/              # Redux store
│   │   ├── index.ts
│   │   ├── authSlice.ts
│   │   ├── userSlice.ts
│   │   ├── routineSlice.ts
│   │   ├── ratingSlice.ts
│   │   └── votingSlice.ts
│   ├── utils/               # Utility functions
│   │   ├── constants.ts
│   │   ├── helpers.ts
│   │   ├── validators.ts
│   │   └── formatters.ts
│   ├── types/               # TypeScript types
│   │   ├── auth.ts
│   │   ├── user.ts
│   │   ├── routine.ts
│   │   ├── rating.ts
│   │   └── voting.ts
│   ├── styles/              # Global styles
│   │   ├── theme.ts
│   │   ├── globals.css
│   │   └── variables.css
│   ├── App.tsx
│   ├── index.tsx
│   └── setupTests.ts
├── tests/                   # Test files
│   ├── components/
│   ├── pages/
│   ├── utils/
│   └── __mocks__/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🔧 **Core Configuration**

### **Vite Configuration**
```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@services': path.resolve(__dirname, './src/services'),
      '@store': path.resolve(__dirname, './src/store'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@types': path.resolve(__dirname, './src/types'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
```

### **TypeScript Configuration**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@pages/*": ["src/pages/*"],
      "@hooks/*": ["src/hooks/*"],
      "@services/*": ["src/services/*"],
      "@store/*": ["src/store/*"],
      "@utils/*": ["src/utils/*"],
      "@types/*": ["src/types/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

## 🎨 **Design System**

### **Theme Configuration**
```typescript
// src/styles/theme.ts
import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
    },
    success: {
      main: '#2e7d32',
    },
    warning: {
      main: '#ed6c02',
    },
    error: {
      main: '#d32f2f',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
    },
  },
  spacing: 8,
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        },
      },
    },
  },
})
```

### **Color Palette**
```css
:root {
  /* Primary Colors */
  --primary-50: #e3f2fd;
  --primary-100: #bbdefb;
  --primary-200: #90caf9;
  --primary-300: #64b5f6;
  --primary-400: #42a5f5;
  --primary-500: #2196f3;
  --primary-600: #1e88e5;
  --primary-700: #1976d2;
  --primary-800: #1565c0;
  --primary-900: #0d47a1;

  /* Secondary Colors */
  --secondary-50: #fce4ec;
  --secondary-100: #f8bbd9;
  --secondary-200: #f48fb1;
  --secondary-300: #f06292;
  --secondary-400: #ec407a;
  --secondary-500: #e91e63;
  --secondary-600: #d81b60;
  --secondary-700: #c2185b;
  --secondary-800: #ad1457;
  --secondary-900: #880e4f;

  /* Neutral Colors */
  --gray-50: #fafafa;
  --gray-100: #f5f5f5;
  --gray-200: #eeeeee;
  --gray-300: #e0e0e0;
  --gray-400: #bdbdbd;
  --gray-500: #9e9e9e;
  --gray-600: #757575;
  --gray-700: #616161;
  --gray-800: #424242;
  --gray-900: #212121;

  /* Status Colors */
  --success: #2e7d32;
  --warning: #ed6c02;
  --error: #d32f2f;
  --info: #0288d1;
}
```

## 🔐 **Authentication System**

### **Auth Types**
```typescript
// src/types/auth.ts
export interface User {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  account_type: AccountType
  is_verified_mentor: boolean
  is_student: boolean
  is_paid_student: boolean
  is_mentor: boolean
  is_verified: boolean
  date_joined: string
}

export type AccountType = 
  | 'student_free'
  | 'student_paid'
  | 'mentor_free'
  | 'mentor_verified'
  | 'tutor_verified'

export interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
  password_confirm: string
  first_name: string
  last_name: string
  account_type: AccountType
}

export interface AuthResponse {
  user: User
  tokens: {
    access: string
    refresh: string
  }
}
```

### **Auth Redux Slice**
```typescript
// src/store/authSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { authService } from '@services/authService'
import { LoginRequest, RegisterRequest, AuthResponse, User } from '@types/auth'

interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
}

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Login failed')
    }
  }
)

export const register = createAsyncThunk(
  'auth/register',
  async (userData: RegisterRequest, { rejectWithValue }) => {
    try {
      const response = await authService.register(userData)
      return response
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Registration failed')
    }
  }
)

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { getState }) => {
    const state = getState() as { auth: AuthState }
    await authService.logout(state.auth.refreshToken)
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setCredentials: (state, action: PayloadAction<AuthResponse>) => {
      const { user, tokens } = action.payload
      state.user = user
      state.token = tokens.access
      state.refreshToken = tokens.refresh
      state.isAuthenticated = true
    },
    clearCredentials: (state) => {
      state.user = null
      state.token = null
      state.refreshToken = null
      state.isAuthenticated = false
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = action.payload.user
        state.token = action.payload.tokens.access
        state.refreshToken = action.payload.tokens.refresh
        state.isAuthenticated = true
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Register
      .addCase(register.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false
        state.user = action.payload.user
        state.token = action.payload.tokens.access
        state.refreshToken = action.payload.tokens.refresh
        state.isAuthenticated = true
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.refreshToken = null
        state.isAuthenticated = false
      })
  },
})

export const { clearError, setCredentials, clearCredentials } = authSlice.actions
export default authSlice.reducer
```

## 🌐 **API Integration**

### **API Service**
```typescript
// src/services/api.ts
import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'

class ApiService {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('access_token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true

          try {
            const refreshToken = localStorage.getItem('refresh_token')
            const response = await axios.post('/api/auth/refresh/', {
              refresh: refreshToken,
            })

            const { access } = response.data
            localStorage.setItem('access_token', access)
            originalRequest.headers.Authorization = `Bearer ${access}`

            return this.api(originalRequest)
          } catch (refreshError) {
            localStorage.removeItem('access_token')
            localStorage.removeItem('refresh_token')
            window.location.href = '/login'
            return Promise.reject(refreshError)
          }
        }

        return Promise.reject(error)
      }
    )
  }

  // Generic methods
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.get(url, config)
    return response.data
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.post(url, data, config)
    return response.data
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.put(url, data, config)
    return response.data
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.patch(url, data, config)
    return response.data
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.delete(url, config)
    return response.data
  }
}

export const apiService = new ApiService()
```

### **Auth Service**
```typescript
// src/services/authService.ts
import { apiService } from './api'
import { LoginRequest, RegisterRequest, AuthResponse, User } from '@types/auth'

export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/api/auth/login/', credentials)
    
    // Store tokens
    localStorage.setItem('access_token', response.tokens.access)
    localStorage.setItem('refresh_token', response.tokens.refresh)
    
    return response
  },

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/api/auth/register/', userData)
    
    // Store tokens
    localStorage.setItem('access_token', response.tokens.access)
    localStorage.setItem('refresh_token', response.tokens.refresh)
    
    return response
  },

  async logout(refreshToken: string | null): Promise<void> {
    if (refreshToken) {
      await apiService.post('/api/auth/logout/', { refresh_token: refreshToken })
    }
    
    // Clear tokens
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
  },

  async getProfile(): Promise<User> {
    return apiService.get<User>('/api/auth/profile/')
  },

  async updateProfile(userData: Partial<User>): Promise<User> {
    return apiService.put<User>('/api/auth/update/', userData)
  },

  async changePassword(passwordData: {
    old_password: string
    new_password: string
    new_password_confirm: string
  }): Promise<void> {
    await apiService.post('/api/auth/change-password/', passwordData)
  },
}
```

## 🧪 **Testing Strategy**

### **Testing Setup**
```typescript
// src/setupTests.ts
import '@testing-library/jest-dom'

// Mock API responses
global.fetch = jest.fn()

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
global.localStorage = localStorageMock

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})
```

### **Component Testing Example**
```typescript
// tests/components/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '@components/common/Button'

describe('Button Component', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies variant styles', () => {
    render(<Button variant="primary">Primary Button</Button>)
    const button = screen.getByText('Primary Button')
    expect(button).toHaveClass('button--primary')
  })
})
```

## 📱 **Responsive Design**

### **Breakpoints**
```typescript
// src/utils/breakpoints.ts
export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1920,
}

export const mediaQueries = {
  mobile: `@media (max-width: ${breakpoints.sm - 1}px)`,
  tablet: `@media (min-width: ${breakpoints.sm}px) and (max-width: ${breakpoints.md - 1}px)`,
  desktop: `@media (min-width: ${breakpoints.md}px)`,
}
```

### **Responsive Hook**
```typescript
// src/hooks/useResponsive.ts
import { useState, useEffect } from 'react'
import { breakpoints } from '@utils/breakpoints'

export const useResponsive = () => {
  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return {
    isMobile: screenSize.width < breakpoints.sm,
    isTablet: screenSize.width >= breakpoints.sm && screenSize.width < breakpoints.md,
    isDesktop: screenSize.width >= breakpoints.md,
    screenSize,
  }
}
```

## 🚀 **Performance Optimization**

### **Code Splitting**
```typescript
// src/App.tsx
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LoadingSpinner } from '@components/common/LoadingSpinner'

// Lazy load pages
const LoginPage = lazy(() => import('@pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('@pages/auth/RegisterPage'))
const DashboardPage = lazy(() => import('@pages/dashboard/DashboardPage'))
const RoutineListPage = lazy(() => import('@pages/routines/RoutineListPage'))

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/routines" element={<RoutineListPage />} />
      </Routes>
    </Suspense>
  )
}
```

### **Memoization**
```typescript
// src/components/RoutineCard.tsx
import { memo } from 'react'
import { Card, CardContent, Typography } from '@mui/material'

interface RoutineCardProps {
  routine: Routine
  onVote: (routineId: number) => void
}

export const RoutineCard = memo<RoutineCardProps>(({ routine, onVote }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{routine.subject}</Typography>
        <Typography variant="body2">
          {new Date(routine.start_time).toLocaleString()}
        </Typography>
        <Button onClick={() => onVote(routine.id)}>
          Vote
        </Button>
      </CardContent>
    </Card>
  )
})
```

## 📦 **Build & Deployment**

### **Environment Variables**
```bash
# .env.development
REACT_APP_API_URL=http://localhost:8000
REACT_APP_ENVIRONMENT=development

# .env.production
REACT_APP_API_URL=https://api.teachercoordination.com
REACT_APP_ENVIRONMENT=production
```

### **Build Scripts**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "jest",
    "test:coverage": "jest --coverage",
    "test:e2e": "cypress run",
    "lint": "eslint src --ext ts,tsx",
    "lint:fix": "eslint src --ext ts,tsx --fix",
    "format": "prettier --write src/**/*.{ts,tsx,css,md}"
  }
}
```

---

**This technical specification provides the foundation for building a robust, scalable, and maintainable frontend application for the Teacher Coordination System.**
