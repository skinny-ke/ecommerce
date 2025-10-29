// backend/src/services/auth.service.ts
import { prisma } from '../lib/prisma';
import { hashPassword, comparePasswords } from '../utils/password.utils';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.utils';
import { AppError } from '../middleware/error.middleware';
import { RegisterInput, LoginInput, AuthResponse, AuthTokens, RefreshTokenInput } from '../types/auth.types';
import { User, UserRole } from '@prisma/client'; // Import User and UserRole from Prisma Client

export const registerUser = async (data: RegisterInput): Promise<AuthResponse> => {
  const { email, password, fullName, phoneNumber, county, town, address, role } = data;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new AppError('User with this email already exists.', 409);
  }

  const existingPhoneNumber = await prisma.profile.findUnique({ where: { phoneNumber } });
  if (existingPhoneNumber) {
    throw new AppError('User with this phone number already exists.', 409);
  }

  const hashedPassword = await hashPassword(password);

  const newUser = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      role,
      profile: {
        create: {
          fullName,
          phoneNumber,
          county,
          town,
          address,
        },
      },
    },
    include: {
      profile: true,
    },
  });

  const tokens = {
    accessToken: generateAccessToken({ userId: newUser.id, email: newUser.email, role: newUser.role }),
    refreshToken: generateRefreshToken({ userId: newUser.id, email: newUser.email, role: newUser.role }),
  };

  return {
    user: {
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
      fullName: newUser.profile?.fullName || '',
    },
    tokens,
  };
};

export const loginUser = async (data: LoginInput): Promise<AuthResponse> => {
  const { email, password } = data;

  const user = await prisma.user.findUnique({
    where: { email },
    include: { profile: true },
  });

  if (!user || !(await comparePasswords(password, user.password))) {
    throw new AppError('Invalid credentials.', 401);
  }

  if (!user.isActive) {
    throw new AppError('Your account is inactive. Please contact support.', 403);
  }

  const tokens = {
    accessToken: generateAccessToken({ userId: user.id, email: user.email, role: user.role }),
    refreshToken: generateRefreshToken({ userId: user.id, email: user.email, role: user.role }),
  };

  return {
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      fullName: user.profile?.fullName || '',
    },
    tokens,
  };
};

export const refreshAuthTokens = async (data: RefreshTokenInput): Promise<AuthTokens> => {
  const { refreshToken } = data;

  const decoded = verifyRefreshToken(refreshToken);
  const user = await prisma.user.findUnique({ where: { id: decoded.userId } });

  if (!user || !user.isActive) {
    throw new AppError('Invalid refresh token or user is inactive.', 403);
  }

  const newAccessToken = generateAccessToken({ userId: user.id, email: user.email, role: user.role });
  const newRefreshToken = generateRefreshToken({ userId: user.id, email: user.email, role: user.role }); // Rotate refresh token for enhanced security

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

// Placeholder for other user-related services
export const getUserProfile = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
      profile: {
        select: {
          fullName: true,
          phoneNumber: true,
          nationalId: true,
          kraPin: true,
          county: true,
          town: true,
          address: true,
        },
      },
    },
  });

  if (!user) {
    throw new AppError('User not found.', 404);
  }
  return user;
};
