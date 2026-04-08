import apiClient from './client';
import { ApiResponse, LoginPayload, PaginatedResponse, Place } from '@/utils/types';

// --- Places ---
export const placesApi = {
  getAll: (params?: { category?: string; page?: number; limit?: number }) =>
    apiClient.get<any, PaginatedResponse<Place>>('/places', { params }),

  getById: (id: string) =>
    apiClient.get<any, ApiResponse<Place>>(`/places/${id}`),

  getFeatured: () =>
    apiClient.get<any, ApiResponse<Place[]>>('/places/featured'),
};

// --- Auth ---
export const authApi = {
  login: (payload: LoginPayload) =>
    apiClient.post<any, ApiResponse<{ accessToken: string; refreshToken: string }>>('/auth/login', payload),

  logout: () =>
    apiClient.post('/auth/logout'),

  getMe: () =>
    apiClient.get<any, ApiResponse<{ id: string; name: string; email: string }>>('/auth/me'),
};
