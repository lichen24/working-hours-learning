import { ApplicationStatus } from "@prisma/client"
import { z } from "zod"
import { filterApplicationSchema } from "../../types/request-filter"

const getAllApplicationsValidator = z.object({
  query: z.object({
    ...filterApplicationSchema,
  }),
})

const getApplicationValidator = z.object({
  params: z.object({
    applicationId: z.string(),
  }),
})

const getApplicationsByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  query: z.object({
    status: z
      .enum([
        ApplicationStatus.OPEN,
        ApplicationStatus.ACCEPTED,
        ApplicationStatus.REJECTED,
      ])
      .optional(),
  }),
})

const getApplicationsByProjectIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})

const getOpenPositionValidator = z.object({
  params: z.object({
    openPositionId: z.string(),
  }),
})

const getCountOfOpenPositionsOnProjectValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})

const createApplicationValidator = z.object({
  body: z.object({
    openPositionId: z.string(),
    priority: z
      .number()
      .min(0, '"priority" must be greater than or equal to 0')
      .max(2, '"priority" must be less than or equal to 2'),
    body: z
      .string()
      .max(2000, '"body" must be less than or equal to 2000 characters.'),
  }),
})

const updateApplicationValidator = z.object({
  body: z.object({
    roleId: z.string(),
    priority: z
      .number()
      .min(0, '"priority" must be greater than or equal to 0')
      .max(2, '"priority" must be less than or equal to 2'),
    body: z
      .string()
      .max(2000, '"body" must be less than or equal to 2000 characters'),
  }),
  params: z.object({
    applicationId: z.string(),
  }),
})

const acceptApplicationValidator = z.object({
  params: z.object({
    applicationId: z.string().min(1),
  }),
})

const deleteApplicationValidator = z.object({
  params: z.object({
    applicationId: z.string(),
  }),
})

export const applicationValidator = {
  getAllApplicationsValidator,
  getApplicationValidator,
  getApplicationsByUserIdValidator,
  getApplicationsByProjectIdValidator,
  getOpenPositionValidator,
  getCountOfOpenPositionsOnProjectValidator,
  createApplicationValidator,
  updateApplicationValidator,
  acceptApplicationValidator,
  deleteApplicationValidator,
}
