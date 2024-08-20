import { ApplicationStatus } from "@prisma/client"
import { z } from "zod"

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

const getApplicationByProjectIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})

const getOpenPositionValidator = z.object({
  params: z.object({
    openPositionId: z.string(),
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
      .max(150, '"body" must be less than or equal to 150 characters.'),
  }),
})

const updateApplicationValidator = z.object({
  body: z.object({
    priority: z
      .number()
      .min(0, '"priority" must be greater than or equal to 0')
      .max(2, '"priority" must be less than or equal to 2')
      .optional(),
    body: z
      .string()
      .max(150, '"body" must be less than or equal to 150 characters')
      .optional(),
  }),
  params: z.object({
    applicationId: z.string(),
  }),
})

export const applicationValidator = {
  getApplicationValidator,
  getApplicationsByUserIdValidator,
  getApplicationByProjectIdValidator,
  getOpenPositionValidator,
  createApplicationValidator,
  updateApplicationValidator,
}
