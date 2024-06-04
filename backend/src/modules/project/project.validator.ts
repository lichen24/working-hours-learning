import { z } from "zod"

const getProjectByIdValidator = z.object({
  params: z.object({
    projectId: z.string().uuid(),
  }),
})
const getAllProjectsValidator = z.object({
  query: z.object({
    status: z.enum(["OPEN", "ONGOING", "COMPLETED"]).optional(),
  }),
})

const createProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40),
    description: z.string().min(0).max(150),
    scope: z.enum(["INTERNAL", "EXTERNAL"]),
    managerId: z.string().optional(),
    ownerId: z.string(),
    status: z.enum(["OPEN", "ONGOING", "COMPLETED"]),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    languages: z.string().min(2).max(2).array(),
    isUnderNDA: z.boolean(),
    logo: z.any(),
  }),
})

export const projectValidator = {
  getProjectByIdValidator,
  getAllProjectsValidator,
  createProjectValidator,
}
