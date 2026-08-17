import { AuthResponseDto, LoginDto, RegisterDto } from '../types/auth';
import { httpClient } from './httpClient';

export const login = async (credentials: LoginDto): Promise<AuthResponseDto> => {
  return httpClient.post<AuthResponseDto>('/api/auth/login', credentials);
};

export const register = async (userData: RegisterDto): Promise<AuthResponseDto> => {
  return httpClient.post<AuthResponseDto>('/api/auth/register', userData);
};

export const logout = () => {
  // Remove token from localStorage
  localStorage.removeItem('token');
  // Optionally, you can call a backend logout endpoint to invalidate the token
};