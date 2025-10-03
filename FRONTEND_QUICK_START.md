# Frontend Quick Start Guide

## 🚀 **Get Started in 15 Minutes**

### **Prerequisites**
- Node.js 18+ installed
- npm or yarn package manager
- Git installed
- Code editor (VS Code recommended)

### **Step 1: Create React App**
```bash
# Create new React app with TypeScript
npx create-react-app teacher-coordination-frontend --template typescript

# Navigate to project
cd teacher-coordination-frontend

# Install additional dependencies
npm install @reduxjs/toolkit react-redux @mui/material @mui/icons-material
npm install axios react-hook-form yup date-fns react-router-dom
npm install @emotion/react @emotion/styled

# Install dev dependencies
npm install -D @types/react @types/react-dom typescript
npm install -D eslint prettier @typescript-eslint/eslint-plugin
```

### **Step 2: Project Structure Setup**
```bash
# Create folder structure
mkdir -p src/{components/{common,forms,layout,features},pages/{auth,dashboard,routines,ratings,voting},hooks,services,store,utils,types,styles}
mkdir -p tests/{components,pages,utils,__mocks__}

# Create initial files
touch src/types/{auth,user,routine,rating,voting}.ts
touch src/services/{api,authService,routineService,ratingService,votingService}.ts
touch src/store/{index,authSlice,userSlice,routineSlice,ratingSlice,votingSlice}.ts
touch src/hooks/{useAuth,useApi,useLocalStorage,useDebounce}.ts
```

### **Step 3: Basic Configuration**

#### **Update package.json**
```json
{
  "name": "teacher-coordination-frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@emotion/react": "^11.10.5",
    "@emotion/styled": "^11.10.5",
    "@mui/icons-material": "^5.11.0",
    "@mui/material": "^5.11.0",
    "@reduxjs/toolkit": "^1.9.0",
    "axios": "^1.3.0",
    "date-fns": "^2.29.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-hook-form": "^7.43.0",
    "react-redux": "^8.0.0",
    "react-router-dom": "^6.8.0",
    "react-scripts": "5.0.1",
    "typescript": "^4.9.0",
    "yup": "^1.0.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

#### **Create TypeScript Types**
```typescript
// src/types/auth.ts
export interface User {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  account_type: 'student_free' | 'student_paid' | 'mentor_free' | 'mentor_verified' | 'tutor_verified'
  is_student: boolean
  is_mentor: boolean
  is_verified: boolean
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}
```

### **Step 4: Redux Store Setup**

#### **Create Store**
```typescript
// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
```

#### **Create Auth Slice**
```typescript
// src/store/authSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { User } from '@types/auth'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.isLoading = false
      state.user = action.payload.user
      state.token = action.payload.token
      state.isAuthenticated = true
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false
      state.error = action.payload
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions
export default authSlice.reducer
```

### **Step 5: API Service**

#### **Create API Service**
```typescript
// src/services/api.ts
import axios from 'axios'

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

export default api
```

#### **Create Auth Service**
```typescript
// src/services/authService.ts
import api from './api'
import { User } from '@types/auth'

export const authService = {
  async login(username: string, password: string) {
    const response = await api.post('/api/auth/login/', { username, password })
    return response.data
  },

  async register(userData: any) {
    const response = await api.post('/api/auth/register/', userData)
    return response.data
  },

  async getProfile(): Promise<User> {
    const response = await api.get('/api/auth/profile/')
    return response.data
  },
}
```

### **Step 6: Basic Components**

#### **Create Login Form**
```typescript
// src/components/forms/LoginForm.tsx
import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { TextField, Button, Box, Typography } from '@mui/material'
import { useDispatch } from 'react-redux'
import { loginStart, loginSuccess, loginFailure } from '@store/authSlice'
import { authService } from '@services/authService'

const schema = yup.object({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
})

interface LoginFormData {
  username: string
  password: string
}

export const LoginForm: React.FC = () => {
  const dispatch = useDispatch()
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      dispatch(loginStart())
      const response = await authService.login(data.username, data.password)
      dispatch(loginSuccess({ user: response.user, token: response.tokens.access }))
      localStorage.setItem('token', response.tokens.access)
    } catch (error: any) {
      dispatch(loginFailure(error.response?.data?.error || 'Login failed'))
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1 }}>
      <TextField
        {...register('username')}
        margin="normal"
        required
        fullWidth
        label="Username"
        error={!!errors.username}
        helperText={errors.username?.message}
      />
      <TextField
        {...register('password')}
        margin="normal"
        required
        fullWidth
        label="Password"
        type="password"
        error={!!errors.password}
        helperText={errors.password?.message}
      />
      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
      >
        Sign In
      </Button>
    </Box>
  )
}
```

#### **Create Login Page**
```typescript
// src/pages/auth/LoginPage.tsx
import React from 'react'
import { Container, Paper, Box, Typography } from '@mui/material'
import { LoginForm } from '@components/forms/LoginForm'

export const LoginPage: React.FC = () => {
  return (
    <Container component="main" maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper elevation={3} sx={{ padding: 4, width: '100%' }}>
          <Typography component="h1" variant="h5" align="center">
            Sign In
          </Typography>
          <LoginForm />
        </Paper>
      </Box>
    </Container>
  )
}
```

### **Step 7: App Setup**

#### **Update App.tsx**
```typescript
// src/App.tsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { store } from '@store'
import { LoginPage } from '@pages/auth/LoginPage'

const theme = createTheme()

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<LoginPage />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </Provider>
  )
}

export default App
```

### **Step 8: Environment Setup**

#### **Create .env file**
```bash
# .env
REACT_APP_API_URL=http://localhost:8000
REACT_APP_ENVIRONMENT=development
```

### **Step 9: Start Development**

```bash
# Start the development server
npm start
```

The app will open at `http://localhost:3000`

### **Step 10: Test Connection**

1. **Start your Django backend** (if not already running):
   ```bash
   cd ../backend
   source .venv/bin/activate
   python manage.py runserver
   ```

2. **Test the login form** with a user account

3. **Check browser console** for any errors

## 🎯 **Next Steps**

1. **Create more components** following the same pattern
2. **Add routing** for different pages
3. **Implement authentication** guards
4. **Add form validation** with Yup
5. **Style components** with Material-UI
6. **Add error handling** and loading states

## 📚 **Resources**

- [React Documentation](https://reactjs.org/docs)
- [Material-UI Documentation](https://mui.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Hook Form Documentation](https://react-hook-form.com/)
- [React Router Documentation](https://reactrouter.com/)

## 🐛 **Troubleshooting**

### **Common Issues**

1. **CORS Error**: Make sure your Django backend has CORS configured
2. **API Connection**: Check that the backend is running on port 8000
3. **TypeScript Errors**: Make sure all types are properly imported
4. **Build Errors**: Check that all dependencies are installed

### **Debug Tips**

1. **Check Network Tab** in browser dev tools
2. **Check Console** for JavaScript errors
3. **Verify API endpoints** are working with Postman/curl
4. **Check Redux DevTools** for state management issues

---

**You now have a basic React frontend that can connect to your Django backend!** 🚀
