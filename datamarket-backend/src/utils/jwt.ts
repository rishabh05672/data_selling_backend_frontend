import jwt from 'jsonwebtoken';
import { config } from '@config/index';

export const signToken = (id: string, isRefresh = false) => {
  const secret = isRefresh ? config.JWT_REFRESH_SECRET : config.JWT_SECRET;
  const expiresIn = isRefresh ? config.JWT_REFRESH_EXPIRES_IN : config.JWT_EXPIRES_IN;
  
  return jwt.sign({ id }, secret, {
    expiresIn: expiresIn as any,
  });
};

export const verifyToken = (token: string, isRefresh = false) => {
  const secret = isRefresh ? config.JWT_REFRESH_SECRET : config.JWT_SECRET;
  return jwt.verify(token, secret) as { id: string };
};

export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};
