import { z } from "zod"

const getApplicationValidator = z.object({
  params: z.object({
    id: z.string(),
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

export const applicationValidator = {
  createApplicationValidator,
  getApplicationValidator,
}
