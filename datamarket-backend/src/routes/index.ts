import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from '../config/swagger';

const router = Router();

// API Documentation route
router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Setup modules
import authRoutes from './auth';
import datasetRoutes from './dataset';

router.use('/auth', authRoutes);
router.use('/datasets', datasetRoutes);

export default router;
