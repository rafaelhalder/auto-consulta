import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string(),
  EVOLUTION_BASE_URL: z.url(),
  EVOLUTION_API_KEY: z.string().optional(),
  FIPE_API_URL: z.url().default('https://parallelum.com.br/fipe/api/v1'),
  REDIS_URL: z.string().optional(),
})

const _env = envSchema.safeParse(process.env)

if(_env.success === false) {
  console.error('Invalid environment variables:')
  console.error(z.treeifyError(_env.error))
  throw new Error('Invalid environment variables')
}

export const env = _env.data
