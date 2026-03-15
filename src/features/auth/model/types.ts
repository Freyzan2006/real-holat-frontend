import type { User } from '@/entities/user';

export interface AuthCredentials {
  phone: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface LogoutResponse {
  success: boolean;
}
