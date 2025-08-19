import { $Enums, ProjectStatus, ProjectType } from "@prisma/client"
import { z } from "zod"
import { courseValidator } from "../modules/course/course.validator"
import { eventValidator } from "../modules/event/event.validator"
import { projectValidator } from "../modules/project/project.validator"
import { roleValidator } from "../modules/role/role.validator"
import { skillValidator } from "../modules/skill/skill.validator"
import { userValidator } from "../modules/user/user.validator"

export const filterSchema = {
  take: z.coerce.number().min(1).optional(),
  offset: z.coerce.number().min(0).optional(),
}

type ZodFilterSchema = z.infer<z.ZodObject<typeof filterSchema>>

export type AllPaginatedProjectsFilter = Filter<
  z.infer<typeof projectValidator.getPaginatedProjectsValidator>["query"]
>

export type AllPaginatedUsersFilter = Filter<
  z.infer<typeof userValidator.getUsersAdminValidator>["query"]
>

export type AllPaginatedEventsFilter = Filter<
  z.infer<typeof eventValidator.getPaginatedEventsValidator>["query"]
>

export type AllPaginatedRolesFilter = Filter<
  z.infer<typeof roleValidator.getPaginatedRolesValidator>["query"]
>

export type AllPaginatedSkillsFilter = Filter<
  z.infer<typeof skillValidator.getPaginatedSkillsValidator>["query"]
>

export type AllPaginatedCoursesFilter = Filter<
  z.infer<typeof courseValidator.getPaginatedCoursesValidator>["query"]
>

export type Filter<T = object> = ZodFilterSchema & T

export type FilterWithQuery<T = object> = Filter<{ query?: string }> & T

export type FilterAllProjects<T = object> = Filter<{
  status?: $Enums.ProjectStatus
}> &
  T

export const filterUserSchema = {
  status: z.enum(["ACTIVE", "INACTIVE", "GRADUATED"]).optional(),
  courses: z.array(z.string()).optional(),
  name: z.coerce.string().optional(),
  years: z.array(z.string()).optional(),
  offset: z.coerce.number().int().min(0).optional(),
  take: z.coerce.number().int().min(1).optional(),
  sortBy: z.enum(["name", "availability", "privilege"]).optional(),
  orderBy: z.enum(["desc", "asc"]).optional(),
}

export const filterEventSchema = {
  status: z.enum(["Upcoming Events", "Past Events"]).optional(),
  name: z.coerce.string().optional(),
  offset: z.coerce.number().int().min(0).optional(),
  take: z.coerce.number().int().min(1).optional(),
  sortBy: z.enum(["name", "type"]).optional(),
  orderBy: z.enum(["desc", "asc"]).optional(),
}

export const filterProjectSchema = {
  status: z
    .enum([
      ProjectStatus.UPCOMING,
      ProjectStatus.ONGOING,
      ProjectStatus.COMPLETED,
    ])
    .array()
    .optional(),
  type: z.nativeEnum(ProjectType).array().optional(),
  offset: z.number().int().min(0).optional(),
  take: z.number().int().min(1).optional(),
  sortBy: z.enum(["name"]).optional(),
  orderBy: z.enum(["desc", "asc"]).optional(),
  name: z.coerce.string().optional(),
  skills: z.array(z.string()).optional(),
  role: z.array(z.string()).optional(),
  language: z.array(z.string()).optional(),
  openPositions: z.boolean().optional(),
}

export const filterRoleSkillSchema = {
  types: z.array(z.string()).optional(),
  name: z.coerce.string().optional(),
  offset: z.coerce.number().int().min(0).optional(),
  take: z.coerce.number().int().min(1).optional(),
  sortBy: z.enum(["name"]).optional(),
  orderBy: z.enum(["desc", "asc"]).optional(),
}
export const filterCourseSchema = {
  status: z.enum(["ONGOING", "COMPLETED"]).array().optional(),
  name: z.coerce.string().optional(),
  offset: z.coerce.number().int().min(0).optional(),
  take: z.coerce.number().int().min(1).optional(),
}

export const filterApplicationSchema = {
  filter: z.string().optional(),
  take: z.number().int().optional(),
  offset: z.number().int().optional(),
  status: z.nativeEnum($Enums.ApplicationStatus).optional(),
  priority: z.number({ coerce: true }).int().optional(),
  project: z.string().optional(),
  projectType: z.nativeEnum($Enums.ProjectType).optional(),
  sortBy: z.enum(["projectId", "appliedAt", "roleId", "priority"]).optional(),
  orderBy: z.enum(["asc", "desc"]).optional(),
}

type ZodFilterApplicationsSchema = z.infer<
  z.ZodObject<typeof filterApplicationSchema>
>
type ZodFilterUserSchema = z.infer<z.ZodObject<typeof filterUserSchema>>
type ZodFilterProjectSchema = z.infer<z.ZodObject<typeof filterProjectSchema>>

export type FilterApplicationSchema<T = object> = ZodFilterApplicationsSchema &
  T
export type FilterAllUsersWithQuery<T = object> = ZodFilterUserSchema & T
export type FilterAllProjectsWithQuery<T = object> = ZodFilterProjectSchema & T
