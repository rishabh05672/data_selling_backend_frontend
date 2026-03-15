import { Request, Response, NextFunction } from 'express';
import prisma from '@config/database';
import { AuthService } from '@services/auth.service';
import { AppError } from '@middleware/errorHandler';
import { signToken } from '@utils/jwt';
import { sendVerificationOTP, sendPasswordResetEmail } from '@services/email.service';
import crypto from 'crypto';
import redis from '@config/redis';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name) {
      return next(new AppError('Please provide all required fields', 400));
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return next(new AppError('Email already in use', 400));
    }

    // Hash password
    const password_hash = await AuthService.hashPassword(password);

    // Create user
    const newUser = await prisma.user.create({
      data: {
        email,
        password_hash,
        name,
        role: role || 'BUYER', // Default role
      },
    });

    // Generate and send OTP
    const otp = await AuthService.createOTPForUser(newUser.email);
    await sendVerificationOTP(newUser.email, otp);

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please check your email for the verification OTP.',
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError('Please provide email and password', 400));
    }

    // Find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return next(new AppError('Incorrect email or password', 401));
    }

    // Check password
    const isCorrect = await AuthService.comparePassword(password, user.password_hash);
    if (!isCorrect) {
      return next(new AppError('Incorrect email or password', 401));
    }

    // Check if verified (optional based on requirements, but recommended)
    // if (!user.is_verified) {
    //   return next(new AppError('Please verify your email first', 401));
    // }

    // Generate tokens
    const accessToken = signToken(user.id);
    const refreshToken = signToken(user.id, true);

    res.status(200).json({
      success: true,
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_verified: user.is_verified,
        avatar_url: user.avatar_url,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyOTP = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return next(new AppError('Please provide email and OTP', 400));
    }

    const isValid = await AuthService.verifyOTPForUser(email, otp);
    
    if (!isValid) {
      return next(new AppError('Invalid or expired OTP', 400));
    }

    // Also send back token so they can log in immediately
    const user = await prisma.user.findUnique({ where: { email }});
    const accessToken = signToken(user!.id);
    const refreshToken = signToken(user!.id, true);

    res.status(200).json({
      success: true,
      message: 'Email verified successfully',
      accessToken,
      refreshToken,
    });
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body;
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return next(new AppError('There is no user with that email address.', 404));
    }

    // Generate Token
    const resetToken = await AuthService.createPasswordResetToken(user.email);
    
    // Send email
    await sendPasswordResetEmail(user.email, resetToken);

    res.status(200).json({
      success: true,
      message: 'Token sent to email',
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token, email, password } = req.body;
    
    if (!token || !email || !password) {
      return next(new AppError('Please provide token, email, and new password', 400));
    }

    // Hash token from body to compare with Redis
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const storedToken = await redis.get(`resetToken:${email}`);

    if (!storedToken || storedToken !== hashedToken) {
      return next(new AppError('Token is invalid or has expired', 400));
    }

    // Hash new password
    const password_hash = await AuthService.hashPassword(password);
    
    // Update user
    await prisma.user.update({
      where: { email },
      data: { password_hash },
    });

    // Delete token from redis
    await redis.del(`resetToken:${email}`);

    res.status(200).json({
      success: true,
      message: 'Password successfully updated',
    });
  } catch (error) {
    next(error);
  }
};
