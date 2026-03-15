import bcrypt from 'bcrypt';
import crypto from 'crypto';
import prisma from '@config/database';
import { AppError } from '@middleware/errorHandler';
import { generateOTP } from '@utils/jwt';
import redis from '@config/redis';

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 12);
  }

  static async comparePassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }

  static async createOTPForUser(email: string): Promise<string> {
    const otp = generateOTP();
    // Hash the OTP before storing it in Redis (extra security)
    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');
    
    // Store OTP in Redis with 10 minutes expiration
    await redis.set(`otp:${email}`, hashedOTP, 'EX', 10 * 60);
    
    return otp; // Return plaintext OTP to send via email
  }

  static async verifyOTPForUser(email: string, otp: string): Promise<boolean> {
    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');
    const storedOTP = await redis.get(`otp:${email}`);
    
    if (!storedOTP || storedOTP !== hashedOTP) {
      return false;
    }
    
    // OTP verified, remove it from Redis
    await redis.del(`otp:${email}`);
    
    // Update user as verified
    await prisma.user.update({
      where: { email },
      data: { is_verified: true }
    });
    
    return true;
  }

  static async createPasswordResetToken(email: string): Promise<string> {
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    
    // Store in Redis with 15 minutes expiration
    await redis.set(`resetToken:${email}`, hashedToken, 'EX', 15 * 60);
    
    return resetToken;
  }
}
