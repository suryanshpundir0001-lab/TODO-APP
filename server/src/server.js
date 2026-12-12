import { env, validateEnv } from './config/env.js';
import { connectDatabase } from './config/db.js';
import { createApp } from './app.js';

async function startServer() {
  validateEnv();
  await connectDatabase();
  console.log(`Connected to MongoDB at ${env.mongoUri}`);

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`TaskFlow API server running on http://localhost:${env.port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start TaskFlow server:', err.message);
  process.exit(1);
});
