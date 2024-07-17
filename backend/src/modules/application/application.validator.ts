import { z } from "zod"

const getApplicationValidator = z.object({
  params: z.object({
    applicationId: z.string(),
  }),
})

const getApplicationByProjectId = z.object({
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
      .max(150, '"body" must be less than or equal to 150 characters.'),
  }),
})

const updateApplicationValidator = z.object({
  body: z.object({
    priority: z
      .number()
      .min(0, '"priority" must be greater than or equal to 0')
      .max(2, '"priority" must be less than or equal to 2'),
    body: z
      .string()
      .max(150, '"body" must be less than or equal to 150 characters'),
  }),
  params: z.object({
    applicationId: z.string(),
  }),
})

export const applicationValidator = {
  getApplicationValidator,
  getApplicationByProjectId,
  createApplicationValidator,
  updateApplicationValidator,
}
