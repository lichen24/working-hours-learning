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
    studentId: z.string(),
  }),
})

const deletePlaybookByIdValidation = z.object({
  params: z.object({
    id: z.string(),
  }),
})

const getPlaybookByIdValidation = z.object({
  params: z.object({
    id: z.string(),
  }),
})

const getPlaybookByStudentIdValidation = z.object({
  params: z.object({
    studentId: z.string(),
  }),
})

const getPlaybookByCourseIdValidation = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

export const playbookValidator = {
  createPlaybookValidation,
  updatePlaybookByIdValidation,
  deletePlaybookByIdValidation,
  getPlaybookByIdValidation,
  getPlaybookByCourseIdValidation,
  getPlaybookByStudentIdValidation,
}
