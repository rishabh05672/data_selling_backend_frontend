import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { config } from '@config/index';

// Initialize S3 Client
const s3Client = new S3Client({
  region: config.AWS.REGION,
  credentials: {
    accessKeyId: config.AWS.ACCESS_KEY_ID || '',
    secretAccessKey: config.AWS.SECRET_ACCESS_KEY || '',
  },
});

// Configure Multer for local temporary storage before S3 upload
// We store in memory to avoid writing to disk, since we'll immediately upload to S3
const storage = multer.memoryStorage();

// File validation filter
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  // Accepted extensions
  const allowedExtensions = ['.csv', '.json', '.xlsx', '.zip'];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error(`File type not supported. Allowed: ${allowedExtensions.join(', ')}`));
  }
};

// Main multer upload middleware
export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB limit
  },
  fileFilter,
});

/**
 * Uploads a file buffer to S3 and returns the URL
 */
export const uploadToS3 = async (
  fileBuffer: Buffer,
  originalName: string,
  mimetype: string,
  folder: 'datasets' | 'samples' = 'datasets'
): Promise<string> => {
  const ext = path.extname(originalName);
  const fileName = `${folder}/${uuidv4()}${ext}`;

  const command = new PutObjectCommand({
    Bucket: config.AWS.S3_BUCKET,
    Key: fileName,
    Body: fileBuffer,
    ContentType: mimetype,
  });

  await s3Client.send(command);

  // Return the public URL for the file
  return `https://${config.AWS.S3_BUCKET}.s3.${config.AWS.REGION}.amazonaws.com/${fileName}`;
};

/**
 * Generate a pre-signed URL for temporary access to a private S3 object
 * (Useful if we want datasets to be private until purchased)
 */
export const getPresignedUrl = async (fileKey: string, expiresIn = 3600): Promise<string> => {
  // Extracts the key if a full URL was passed
  const key = fileKey.includes('.amazonaws.com/')
    ? fileKey.split('.amazonaws.com/')[1]
    : fileKey;

  const command = new PutObjectCommand({
    Bucket: config.AWS.S3_BUCKET,
    Key: key,
  });

  return getSignedUrl(s3Client, command, { expiresIn });
};
