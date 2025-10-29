// backend/src/server.ts
import 'dotenv/config'; // Load environment variables
import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerJsdoc from 'swagger-ui-express';
import swaggerUi from 'swagger-ui-express';

import { errorHandler, AppError } from './middleware/error.middleware';
import authRoutes from './routes/auth.routes';
// Import other routes here as they are created
// import productRoutes from './routes/product.routes';
// import orderRoutes from './routes/order.routes';
// import paymentRoutes from './routes/payment.routes';

const app: Application = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000'; // Default to frontend dev server

// Swagger definition
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Murimi-Wholesalers API',
      version: '1.0.0',
      description: 'API documentation for the Murimi-Wholesalers e-commerce platform.',
      contact: {
        name: 'AI Architect',
        email: 'support@murimi.com',
      },
    },
    servers: [
      {
        url: `http://localhost:${PORT}/api/v1`,
        description: 'Development Server',
      },
      {
        url: 'https://api.murimi-wholesalers.com/api/v1', // Placeholder for production
        description: 'Production Server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.ts'], // Path to the API routes files
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

// Middleware
app.use(helmet()); // Set security-related HTTP headers
app.use(cors({ origin: CORS_ORIGIN })); // Enable CORS with specific origin
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded request bodies

// API Documentation route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Health Check
app.get('/api/v1/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/v1/auth', authRoutes);
// app.use('/api/v1/products', productRoutes);
// app.use('/api/v1/orders', orderRoutes);
// app.use('/api/v1/payments', paymentRoutes);

// Catch-all for undefined routes
app.all('*', (req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global error handling middleware
app.use(errorHandler);

// Start the server
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`CORS enabled for origin: ${CORS_ORIGIN}`);
  console.log(`API Docs available at http://localhost:${PORT}/api-docs`);
});

// Handle unhandled promise rejections
// Fix: Cast process to NodeJS.Process to access 'on' and 'exit' properties
(process as NodeJS.Process).on('unhandledRejection', (err: Error) => {
  console.error('UNHANDLED REJECTION! Shutting down...');
  console.error(err.name, err.message, err.stack);
  server.close(() => {
    (process as NodeJS.Process).exit(1);
  });
});

// Handle uncaught exceptions
// Fix: Cast process to NodeJS.Process to access 'on' and 'exit' properties
(process as NodeJS.Process).on('uncaughtException', (err: Error) => {
  console.error('UNCAUGHT EXCEPTION! Shutting down...');
  console.error(err.name, err.message, err.stack);
  server.close(() => {
    (process as NodeJS.Process).exit(1);
  });
});

export default app;