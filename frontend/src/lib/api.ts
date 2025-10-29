// frontend/src/lib/api.ts
import { RegisterInput, LoginInput, AuthResponse, AuthTokens } from '@/types/auth.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api/v1';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  statusCode?: number;
  errors?: { path: string; message: string }[];
}

const handleResponse = async <T>(response: Response): Promise<ApiResponse<T>> => {
  const contentType = response.headers.get('content-type');
  let data: any;

  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
    // Wrap non-JSON errors
    if (!response.ok) {
      return { success: false, message: data || `Error: ${response.status}`, statusCode: response.status };
    }
    return { success: true, data: data as T, statusCode: response.status };
  }

  if (!response.ok) {
    return {
      success: false,
      message: data.message || `API Error: ${response.statusText}`,
      statusCode: response.status,
      errors: data.errors,
    };
  }
  return { success: true, data: data.data, message: data.message, statusCode: response.status };
};

const getAuthHeaders = () => {
  const accessToken = localStorage.getItem('accessToken');
  return accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
};

// --- Authentication Endpoints ---

export const register = async (userData: RegisterInput): Promise<ApiResponse<AuthResponse>> => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  return handleResponse<AuthResponse>(response);
};

export const login = async (credentials: LoginInput): Promise<ApiResponse<AuthResponse>> => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });
  return handleResponse<AuthResponse>(response);
};

export const refreshToken = async (refreshToken: string): Promise<ApiResponse<AuthTokens>> => {
  const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refreshToken }),
  });
  return handleResponse<AuthTokens>(response);
};

export const getMyProfile = async (): Promise<ApiResponse<any>> => {
  const response = await fetch(`${API_BASE_URL}/auth/profile`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  return handleResponse<any>(response);
};

// --- Placeholder for other API calls ---

// export const getProducts = async (): Promise<ApiResponse<any[]>> => {
//   const response = await fetch(`${API_BASE_URL}/products`, {
//     method: 'GET',
//     headers: {
//       'Content-Type': 'application/json',
//       ...getAuthHeaders(),
//     },
//   });
//   return handleResponse<any[]>(response);
// };

// Add other API functions here (e.g., cart, orders, payments)
