import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  JWT_SECRET: z.string().min(32).default('change-me-please-change-me-please-1234'),
  MAX_UPLOAD_SIZE_MB: z.coerce.number().default(50)
});

export const env = envSchema.parse(process.env);
