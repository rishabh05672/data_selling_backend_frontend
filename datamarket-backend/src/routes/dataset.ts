import { Router } from 'express';
import { 
  createDataset, 
  getAllDatasets, 
  getSingleDataset, 
  updateDataset, 
  deleteDataset 
} from '@controllers/dataset.controller';
import { protect, restrictTo, requireVerified } from '@middleware/auth';
import { uploadMiddleware } from '@services/upload.service';

const router = Router();

// Public routes
router.get('/', getAllDatasets);
router.get('/:id', getSingleDataset);

// Protected routes (Requires Login)
router.use(protect as any);

// Seller/Admin only routes
router.post(
  '/', 
  restrictTo('SELLER', 'ADMIN') as any, 
  requireVerified as any,
  uploadMiddleware.fields([
    { name: 'dataset_file', maxCount: 1 },
    { name: 'sample_file', maxCount: 1 }
  ]), 
  createDataset as any
);

router.put('/:id', restrictTo('SELLER', 'ADMIN') as any, updateDataset as any);
router.delete('/:id', restrictTo('SELLER', 'ADMIN') as any, deleteDataset as any);

export default router;
