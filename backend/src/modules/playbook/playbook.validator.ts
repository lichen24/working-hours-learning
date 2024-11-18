import { z } from "zod"

const getPlaybookByIdValidator = z.object({
  params: z.object({
    playbookId: z.string(),
  }),
})

const getPlaybookByStudentIdValidator = z.object({
  params: z.object({
    studentId: z.string(),
  }),
})

const getPlaybookByCourseIdValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

const createPlaybookValidator = z.object({
  body: z.object({
    accepted: z.boolean(),
    internshipLength: z.number().optional(),
  }),
})

const updatePlaybookByIdValidator = z.object({
  body: z.object({
    internshipLength: z.number(),
  }),
  params: z.object({
    playbookId: z.string(),
  }),
})

export const playbookValidator = {
  createPlaybookValidator,
  updatePlaybookByIdValidator,
  getPlaybookByIdValidator,
  getPlaybookByStudentIdValidator,
  getPlaybookByCourseIdValidator,
}
