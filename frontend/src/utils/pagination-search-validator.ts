import { ProjectStatus, ProjectType } from "@/types/project/enums"
import { z } from "zod"

export const paginationSearchSchema = z.object({
  page: z.number().optional().default(1),
  take: z.number().optional().default(10),
})

export const projectSearchSchema = paginationSearchSchema.extend({
  name: z.string().optional(),
  status: z.array(z.nativeEnum(ProjectStatus)).optional(),
  type: z.array(z.nativeEnum(ProjectType)).optional(),
  role: z.array(z.string()).optional(),
  skills: z.array(z.string()).optional(),
  language: z.array(z.string()).optional(),
  openPositions: z.boolean().optional(),
})
