import { api } from '@/shared/api/axios';
import type { ApiResponse } from '@/shared/types/api';
import type { User } from '@/entities/user';
import type {
  AuthCredentials,
  AuthResponse,
  LogoutResponse,
  TokenPair,
} from '../model/types';

export const authApi = {
  login: (credentials: AuthCredentials) =>
    api
      .post<ApiResponse<AuthResponse>>('/auth/login', credentials)
      .then((r) => r.data.data),

  register: (credentials: AuthCredentials) =>
    api
      .post<ApiResponse<AuthResponse>>('/auth/register', credentials)
      .then((r) => r.data.data),

  refresh: () =>
    api
      .post<ApiResponse<TokenPair>>('/auth/refresh')
      .then((r) => r.data.data),

  me: () =>
    api
      .get<ApiResponse<User>>('/auth/me')
      .then((r) => r.data.data),

  logout: () =>
    api
      .post<ApiResponse<LogoutResponse>>('/auth/logout')
      .then((r) => r.data.data),
};
