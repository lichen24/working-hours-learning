import { ProjectStatus, ProjectType } from "@prisma/client"
import { z } from "zod"

const getProjectByIdValidator = z.object({
  params: z.object({
    projectId: z.string().uuid(),
  }),
})
const getAllProjectsValidator = z.object({
  query: z.object({
    status: z
      .enum([
        ProjectStatus.UPCOMING,
        ProjectStatus.ONGOING,
        ProjectStatus.COMPLETED,
      ])
      .optional(),
  }),
})

const createProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40),
    description: z.string().min(0).max(150),
    isUnderNDA: z.boolean(),
    type: z.enum([ProjectType.INTERNAL, ProjectType.EXTERNAL]),
    status: z.enum([
      ProjectStatus.UPCOMING,
      ProjectStatus.ONGOING,
      ProjectStatus.COMPLETED,
    ]),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    languages: z.string().min(2).max(2).array(),
  }),
})

const startNewPhaseValidator = z.object({
  body: z.object({
    startDate: z.string().datetime(),
  }),
  params: z.object({
    projectId: z.string().uuid(),
  }),
})

export const projectValidator = {
  getProjectByIdValidator,
  getAllProjectsValidator,
  createProjectValidator,

  startNewPhaseValidator,
}
