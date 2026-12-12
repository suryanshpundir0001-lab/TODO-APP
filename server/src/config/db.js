import mongoose from 'mongoose';
import { env } from './env.js';

/**
 * Connects to MongoDB using Mongoose and logs connection status.
 */
export async function connectDatabase(uri = env.mongoUri) {
  mongoose.set('strictQuery', true);
  const connection = await mongoose.connect(uri);
  return connection;
}
