import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  PORT: z.string().default('3001'),
  DATABASE_URL: z.string().min(1),
  BACKEND_HOST: z.string().default('http://localhost:3001'),
  FRONTEND_HOST: z.string().default('http://localhost:3000'),

  REQUIRE_EMAIL_CONFIRMATION: z.boolean().default(false),
  GMAIL_USERNAME: z.string().optional(),
  GMAIL_PASSWORD: z.string().optional(),
})

const parsedEnv = envSchema.safeParse(process.env)

if (!parsedEnv.success) {
  console.error('Failed to parse environment variables:', parsedEnv.error)
  process.exit(1)
}

export default parsedEnv.data
