// backend/src/types/auth.types.ts
import { z } from 'zod';
import { UserRole } from '@prisma/client';

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  fullName: z.string().min(3, 'Full name is required'),
  phoneNumber: z.string().regex(/^\+254\d{9}$/, 'Invalid Kenyan phone number. Must start with +254 and be 12 digits.'),
  county: z.string().min(1, 'County is required'),
  town: z.string().min(1, 'Town is required'),
  address: z.string().min(1, 'Address is required'),
  role: z.nativeEnum(UserRole).optional().default(UserRole.CUSTOMER),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    role: UserRole;
    fullName: string;
  };
  tokens: AuthTokens;
}

export interface RefreshTokenInput {
  refreshToken: string;
}
