import { apiService } from './api';
import { 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse, 
  User, 
  PasswordChangeRequest 
} from '../types/auth';

export const authService = {
  // Authentication
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    return apiService.post('/api/auth/login/', credentials);
  },

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    return apiService.post('/api/auth/register/', userData);
  },

  async logout(): Promise<void> {
    const refreshToken = localStorage.getItem('refresh_token');
    if (refreshToken) {
      try {
        await apiService.post('/api/auth/logout/', { refresh: refreshToken });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },

  async refreshToken(): Promise<{ access: string }> {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    return apiService.post('/api/auth/refresh/', { refresh: refreshToken });
  },

  // User management
  async getCurrentUser(): Promise<User> {
    return apiService.get('/api/auth/user/');
  },

  async updateProfile(userData: Partial<User>): Promise<User> {
    return apiService.patch('/api/auth/user/', userData);
  },

  async changePassword(passwordData: PasswordChangeRequest): Promise<void> {
    return apiService.post('/api/auth/change-password/', passwordData);
  },

  async getUserStats(): Promise<any> {
    return apiService.get('/api/auth/stats/');
  },

  // Token management
  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('refresh_token', refreshToken);
  },

  getAccessToken(): string | null {
    return localStorage.getItem('access_token');
  },

  getRefreshToken(): string | null {
    return localStorage.getItem('refresh_token');
  },

  clearTokens(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
};
