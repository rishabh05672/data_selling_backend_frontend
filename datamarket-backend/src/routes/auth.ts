import { Router } from 'express';
import { 
  register, 
  login, 
  verifyOTP, 
  forgotPassword, 
  resetPassword 
} from '@controllers/auth.controller';
import { authLimiter } from '@middleware/rateLimiter';

const router = Router();

// Apply stricter rate limits to auth routes
router.use(authLimiter);

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - name
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 6
 *               name:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [BUYER, SELLER]
 *     responses:
 *       201:
 *         description: Created successfully
 */
router.post('/register', register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post('/login', login);

/**
 * @swagger
 * /auth/verify-otp:
 *   post:
 *     summary: Verify email using OTP
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               otp:
 *                 type: string
 */
router.post('/verify-otp', verifyOTP);

router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

import passport from 'passport';
import { signToken } from '@utils/jwt';

// --- OAuth Routes ---

// Google Auth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  (req, res) => {
    // Generate JWT and redirect
    const user: any = req.user;
    const accessToken = signToken(user.id);
    const refreshToken = signToken(user.id, true);
    
    // Redirect to frontend with tokens in URL or cookie
    // In production, HTTP-only cookies are safer. Using URL for simplicity here as per standard SPA flow
    res.redirect(`${process.env.FRONTEND_URL}/oauth-callback?accessToken=${accessToken}&refreshToken=${refreshToken}`);
  }
);

// LinkedIn Auth
router.get('/linkedin', passport.authenticate('linkedin', { state: 'SOME_STATE' }));

router.get(
  '/linkedin/callback',
  passport.authenticate('linkedin', { session: false, failureRedirect: '/login' }),
  (req, res) => {
    const user: any = req.user;
    const accessToken = signToken(user.id);
    const refreshToken = signToken(user.id, true);
    
    res.redirect(`${process.env.FRONTEND_URL}/oauth-callback?accessToken=${accessToken}&refreshToken=${refreshToken}`);
  }
);

export default router;
