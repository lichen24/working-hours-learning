import { z } from "zod"

const createApplicationValidation = z.object({
  body: z.object({
    openPositionId: z.string().uuid(),
    priority: z
      .number()
      .min(0, '"priority" must be greater than or equal to 0')
      .max(2, '"priority" must be less than or equal to 2'),
    body: z
      .string()
      .max(150, '"body" must be less than or equal to 150 characters.'),
  }),
})

const getApplicationValidation = z.object({
  params: z.object({
    applicationId: z.string().uuid(),
  }),
})

export const applicationValidator = {
  createApplicationValidation,
  getApplicationValidation,
}
