import { z } from "zod"

const createPlaybookValidation = z.object({
  body: z.object({
    accepted: z.boolean(),
    internshipLength: z.number().optional(),
  }),
})

const updatePlaybookByIdValidation = z.object({
  body: z.object({
    internshipLength: z.number(),
  }),
  params: z.object({
    id: z.string(),
  }),
})

const getPlaybookByIdValidation = z.object({
  params: z.object({
    id: z.string(),
  }),
})

export const playbookValidator = {
  createPlaybookValidation,
  updatePlaybookByIdValidation,
  getPlaybookByIdValidation,
}
