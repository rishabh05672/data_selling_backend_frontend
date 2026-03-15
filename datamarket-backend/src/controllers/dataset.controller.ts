import { Request, Response, NextFunction } from 'express';
import prisma from '@config/database';
import { AppError } from '@middleware/errorHandler';
import { uploadToS3 } from '@services/upload.service';
import { DatasetStatus } from '@prisma/client';
import { AuthRequest } from '@middleware/auth';

export const createDataset = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { title, description, category, price, total_rows, license_type } = req.body;
    
    // Auth middleware guarantees req.user exists
    const seller_id = req.user!.id;

    if (!req.files || !('dataset_file' in req.files)) {
      return next(new AppError('Dataset file is required', 400));
    }

    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const datasetFile = files['dataset_file'][0];
    const sampleFile = files['sample_file'] ? files['sample_file'][0] : null;

    // 1. Upload files to S3
    const file_url = await uploadToS3(
      datasetFile.buffer,
      datasetFile.originalname,
      datasetFile.mimetype,
      'datasets'
    );

    let sample_url = null;
    if (sampleFile) {
      sample_url = await uploadToS3(
        sampleFile.buffer,
        sampleFile.originalname,
        sampleFile.mimetype,
        'samples'
      );
    }

    // 2. Extract format from extension
    const file_format = datasetFile.originalname.split('.').pop()?.toUpperCase() || 'UNKNOWN';

    // 3. Save to database
    const newDataset = await prisma.dataset.create({
      data: {
        title,
        description,
        category,
        price: parseFloat(price),
        file_url,
        sample_url,
        total_rows: parseInt(total_rows, 10),
        file_format,
        license_type,
        seller_id,
        status: DatasetStatus.PENDING_APPROVAL, // Requires Admin approval
      },
    });

    res.status(201).json({
      success: true,
      data: newDataset,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllDatasets = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 10, category, search, minPrice, maxPrice, sort } = req.query;
    
    const skip = (Number(page) - 1) * Number(limit);

    // Build Prisma query filters
    const where: any = {
      status: DatasetStatus.PUBLISHED, // Publicly only show published
    };

    if (category) where.category = String(category);
    
    if (search) {
      where.OR = [
        { title: { contains: String(search), mode: 'insensitive' } },
        { description: { contains: String(search), mode: 'insensitive' } },
      ];
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(String(minPrice));
      if (maxPrice) where.price.lte = parseFloat(String(maxPrice));
    }

    // Build sorting
    let orderBy: any = { created_at: 'desc' };
    if (sort === 'price_asc') orderBy = { price: 'asc' };
    if (sort === 'price_desc') orderBy = { price: 'desc' };
    if (sort === 'popular') orderBy = { downloads: 'desc' };
    if (sort === 'rating') orderBy = { rating: 'desc' };

    // Execute query
    const [datasets, total] = await Promise.all([
      prisma.dataset.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy,
        include: {
          seller: {
            select: { id: true, name: true, avatar_url: true }
          }
        }
      }),
      prisma.dataset.count({ where })
    ]);

    res.status(200).json({
      success: true,
      count: datasets.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      data: datasets,
    });
  } catch (error) {
    next(error);
  }
};

export const getSingleDataset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const dataset = await prisma.dataset.findUnique({
      where: { id: req.params.id },
      include: {
        seller: {
          select: { id: true, name: true, avatar_url: true, created_at: true }
        }
      }
    });

    if (!dataset) {
      return next(new AppError('Dataset not found', 404));
    }

    res.status(200).json({
      success: true,
      data: dataset,
    });
  } catch (error) {
    next(error);
  }
};

export const updateDataset = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const dataset = await prisma.dataset.findUnique({ where: { id: req.params.id } });

    if (!dataset) {
      return next(new AppError('Dataset not found', 404));
    }

    // Authorization: Only Seller who owns it or Admin can update
    if (dataset.seller_id !== req.user!.id && req.user!.role !== 'ADMIN') {
      return next(new AppError('Not authorized to update this dataset', 403));
    }

    const updatedDataset = await prisma.dataset.update({
      where: { id: req.params.id },
      data: req.body, // In real app, validate DTO securely
    });

    res.status(200).json({
      success: true,
      data: updatedDataset,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDataset = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const dataset = await prisma.dataset.findUnique({ where: { id: req.params.id } });

    if (!dataset) {
      return next(new AppError('Dataset not found', 404));
    }

    // Authorization
    if (dataset.seller_id !== req.user!.id && req.user!.role !== 'ADMIN') {
      return next(new AppError('Not authorized to delete this dataset', 403));
    }

    // In a real marketplace, we might soft-delete (archive) instead of hard-delete 
    // if there are existing purchase transactions tied to it.
    await prisma.dataset.update({
      where: { id: req.params.id },
      data: { status: DatasetStatus.ARCHIVED }
    });

    res.status(200).json({
      success: true,
      message: 'Dataset archived successfully',
    });
  } catch (error) {
    next(error);
  }
};
