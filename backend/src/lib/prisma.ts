// backend/src/lib/prisma.ts
import { PrismaClient } from '@prisma/client';

// Prevent multiple instances of Prisma Client in development
// Use globalThis to correctly reference the global object in a more portable way.
const globalForPrisma = globalThis as any as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query', 'info', 'warn', 'error'], // Log database queries and other events
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;