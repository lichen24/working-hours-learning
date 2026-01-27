import { EventStatus } from "@/types/event/enums"
import { ProjectStatus, ProjectType } from "@/types/project/enums"
import { StudentStatus } from "@/types/user/enums"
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

export const studentSearchSchema = paginationSearchSchema.extend({
  name: z.string().optional(),
  status: z.array(z.nativeEnum(StudentStatus)).optional(),
  courses: z.array(z.string()).optional(),
  years: z.array(z.string()).optional(),
  sortBy: z.string().optional(),
  orderBy: z.enum(["asc", "desc"]).optional(),
})

export const eventSearchSchema = paginationSearchSchema.extend({
  name: z.string().optional(),
  status: z.nativeEnum(EventStatus).optional(),
  sortBy: z.string().optional(),
  orderBy: z.enum(["asc", "desc"]).optional(),
})

export const adminSettingsSearchSchema = paginationSearchSchema.extend({
  tab: z.enum(["User Management", "Roles", "Skills"]).optional(),
  name: z.string().optional(),
  sortBy: z.string().optional(),
  orderBy: z.enum(["asc", "desc"]).optional(),
})

export const resourcesSearchSchema = z.object({
  viewMode: z.enum(["course", "year"]).optional().default("course"),
  filters: z.array(z.string()).optional(),
})
