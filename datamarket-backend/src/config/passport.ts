import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as LinkedInStrategy } from 'passport-linkedin-oauth2';
import prisma from './database';
import { config } from './index';

// Google Strategy
if (config.OAUTH.GOOGLE.CLIENT_ID && config.OAUTH.GOOGLE.CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: config.OAUTH.GOOGLE.CLIENT_ID,
        clientSecret: config.OAUTH.GOOGLE.CLIENT_SECRET,
        callbackURL: `${config.FRONTEND_URL}/api/v1/auth/google/callback`,
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0].value;
          
          if (!email) {
            return done(new Error('No email found from Google profile'), undefined);
          }

          // Check if user exists
          let user = await prisma.user.findUnique({ where: { email } });

          if (!user) {
            // Create a new user (with random dummy password since they use OAuth)
            user = await prisma.user.create({
              data: {
                email,
                name: profile.displayName,
                password_hash: '', // OAuth users don't need local passwords
                is_verified: true, // OAuth emails are already verified
                avatar_url: profile.photos?.[0].value,
              },
            });
          }

          return done(null, user);
        } catch (error) {
          return done(error as Error, undefined);
        }
      }
    )
  );
}

// LinkedIn Strategy
if (config.OAUTH.LINKEDIN.CLIENT_ID && config.OAUTH.LINKEDIN.CLIENT_SECRET) {
  passport.use(
    new LinkedInStrategy(
      {
        clientID: config.OAUTH.LINKEDIN.CLIENT_ID,
        clientSecret: config.OAUTH.LINKEDIN.CLIENT_SECRET,
        callbackURL: `${config.FRONTEND_URL}/api/v1/auth/linkedin/callback`,
        scope: ['r_emailaddress', 'r_liteprofile'],
      },
      async (accessToken: string, refreshToken: string, profile: any, done: any) => {
        try {
          const email = profile.emails?.[0].value;
          
          if (!email) {
            return done(new Error('No email found from LinkedIn profile'), undefined);
          }

          let user = await prisma.user.findUnique({ where: { email } });

          if (!user) {
            user = await prisma.user.create({
              data: {
                email,
                name: profile.displayName,
                password_hash: '',
                is_verified: true,
                avatar_url: profile.photos?.[0].value,
              },
            });
          }

          return done(null, user);
        } catch (error) {
          return done(error as Error, undefined);
        }
      }
    )
  );
}

export default passport;
