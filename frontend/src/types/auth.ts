export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  account_type: AccountType;
  is_verified_mentor: boolean;
  is_student: boolean;
  is_paid_student: boolean;
  is_mentor: boolean;
  is_verified: boolean;
  date_joined: string;
}

export type AccountType = 
  | 'student_free'
  | 'student_paid'
  | 'mentor_free'
  | 'mentor_verified'
  | 'tutor_verified';

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
  first_name: string;
  last_name: string;
  account_type: AccountType;
}

export interface AuthResponse {
  user: User;
  tokens: {
    access: string;
    refresh: string;
  };
}

export interface PasswordChangeRequest {
  old_password: string;
  new_password: string;
  new_password_confirm: string;
}
