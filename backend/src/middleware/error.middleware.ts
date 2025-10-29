// backend/src/middleware/error.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';

export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number = 500, isOperational: boolean = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    // Fix: Cast Error to any to access V8-specific captureStackTrace
    (Error as any).captureStackTrace(this, this.constructor);
  }
}

// Global Error Handler
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction, // eslint-disable-line @typescript-eslint/no-unused-vars
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      statusCode: err.statusCode,
    });
  }

  if (err instanceof ZodError) {
    // Handle validation errors from Zod
    // Fix: Explicitly cast err to ZodError to access its 'errors' property
    const zodError = err as ZodError;
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: zodError.errors.map((e) => ({
        path: e.path.join('.'),
        message: e.message,
      })),
      statusCode: 400,
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    // Handle specific Prisma errors
    // Fix: Explicitly cast err to Prisma.PrismaClientKnownRequestError to access 'code' and 'meta' properties
    const prismaError = err as Prisma.PrismaClientKnownRequestError;
    if (prismaError.code === 'P2002') {
      // Unique constraint violation
      const target = (prismaError.meta?.target as string[])?.join(', ') || 'field';
      return res.status(409).json({
        success: false,
        message: `Duplicate entry for ${target}. This ${target} already exists.`,
        statusCode: 409,
      });
    }
    if (prismaError.code === 'P2025') {
      // Record not found
      return res.status(404).json({
        success: false,
        message: 'Record not found.',
        statusCode: 404,
      });
    }
    // Generic Prisma error
    console.error('Prisma Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Database operation failed.',
      statusCode: 500,
      errorDetails: prismaError.message, // For debugging, remove in production
    });
  }

  // Log unexpected errors
  console.error('UNHANDLED ERROR:', err);

  // Generic internal server error
  res.status(500).json({
    success: false,
    message: 'An unexpected error occurred. Please try again later.',
    statusCode: 500,
  });
};