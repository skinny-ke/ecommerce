// backend/src/types/express.d.ts
import { UserRole } from '@prisma/client';

// This file extends Express's Request object with a `user` property
// It must be in the global scope or imported where `Request` is used.
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: UserRole;
      };
    }
  }
}
