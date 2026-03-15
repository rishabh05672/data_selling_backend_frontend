import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import passport from 'passport';
import { config } from '@config/index';
import { errorHandler } from '@middleware/errorHandler';
import { apiLimiter } from '@middleware/rateLimiter';
import routes from '@routes/index';
import '@config/passport'; // Initialize passport strategies

// Initialize env vars based on config
dotenv.config();

const app: Express = express();
const PORT = config.PORT;

// Global Middlewares
app.use(helmet());

// Strict CORS: Only allow frontend domain
const corsOptions = {
  origin: config.FRONTEND_URL,
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize Passport
app.use(passport.initialize());

// Rate Limiting (100 req per 15 min applying to /api)
app.use('/api', apiLimiter);

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', message: 'DataMarket Pro API is running', timestamp: new Date() });
});

// Primary API Router
app.use('/api/v1', routes);

// Handle 404 for undefined routes
app.use('*', (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Cannot find ${req.originalUrl} on this server.`,
  });
});

// Global Error Handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running in ${config.NODE_ENV} mode on port ${PORT}`);
  console.log(`🌍 API Base URL: http://localhost:${PORT}/api/v1`);
  console.log(`🔒 Allowed CORS origin: ${config.FRONTEND_URL}`);
});

export default app;
