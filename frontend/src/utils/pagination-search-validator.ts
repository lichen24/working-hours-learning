import { z } from "zod"

export const paginationSearchSchema = z.object({
  page: z.number().optional().default(1),
  take: z.number().optional().default(10),
})
