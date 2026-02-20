// src/api/authApi.ts
import { api } from './axios';
import { User, UsersResponse } from './interface';

interface LoginPayload {
  email: string;
  password: string;
  role: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

export const loginApi = async (payload: LoginPayload): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>('/auth/login', payload);
  
  console.log('[authApi] Login response:', response.data);
  
  return response.data;
};

export const getUsers = async (page = 1, limit = 100, role?: string) => {
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('limit', limit.toString());
  if (role) {
    params.append('role', role);
  }

  const response = await api.get<UsersResponse>(`/admin/users?${params.toString()}`);
  return response.data;
};