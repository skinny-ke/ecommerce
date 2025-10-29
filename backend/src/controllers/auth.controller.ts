// backend/src/controllers/auth.controller.ts
import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';
import { loginSchema, registerSchema, RefreshTokenInput } from '../types/auth.types';
import { AppError } from '../middleware/error.middleware';
import { z } from 'zod';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const result = await authService.registerUser(validatedData);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const result = await authService.loginUser(validatedData);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      throw new AppError('Refresh token is required.', 400);
    }
    const validatedData: RefreshTokenInput = { refreshToken: z.string().parse(refreshToken) };
    const tokens = await authService.refreshAuthTokens(validatedData);
    res.status(200).json({ success: true, data: tokens });
  } catch (error) {
    next(error);
  }
};

export const getMyProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      throw new AppError('User not authenticated.', 401);
    }
    const userProfile = await authService.getUserProfile(req.user.id);
    res.status(200).json({ success: true, data: userProfile });
  } catch (error) {
    next(error);
  }
};
