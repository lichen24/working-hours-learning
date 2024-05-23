import { z } from "zod"

let envSchema = z.object({
  PORT: z.number().nullish().default(3001),
  DATABASE_URL: z.string().min(1),
  BACKEND_URL: z.string().default("http://localhost:3001"),
})

let parsedEnv = envSchema.safeParse(process.env)

if (!parsedEnv.success) {
  console.error("Failed to parse environment variables:", parsedEnv.error)
  process.exit(1)
}

export default parsedEnv.data
