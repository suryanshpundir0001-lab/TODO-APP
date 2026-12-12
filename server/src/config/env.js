import dotenv from 'dotenv';

dotenv.config();

/**
 * Centralized environment configuration.
 * Ensures required secrets and connection strings exist before booting the server.
 */
export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/taskflow',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};

export function validateEnv() {
  if (!env.jwtSecret || env.jwtSecret.length < 16) {
    throw new Error(
      'JWT_SECRET environment variable must be set and at least 16 characters long.'
    );
  }
  if (!env.mongoUri) {
    throw new Error('MONGO_URI environment variable must be set.');
  }
}
