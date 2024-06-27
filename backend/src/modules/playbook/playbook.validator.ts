import { z } from "zod"

const createPlaybook = z.object({
  body: z.object({
    accepted: z.boolean(),
    internshipLength: z.number().optional(),
  }),
})

const putPlaybookByStudentId = z.object({
  body: z.object({
    internshipLength: z.number(),
  }),
  params: z.object({
    studentId: z.string(),
  }),
})

const deletePlaybookById = z.object({
  params: z.object({
    id: z.string(),
  }),
})

const getPlaybookById = z.object({
  params: z.object({
    id: z.string(),
  }),
})

const getPlaybookByStudentId = z.object({
  params: z.object({
    studentId: z.string(),
  }),
})

const getPlaybookByCourseId = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

export const playbookValidator = {
  createPlaybook,
  putPlaybookByStudentId,
  deletePlaybookById,
  getPlaybookById,
  getPlaybookByCourseId,
  getPlaybookByStudentId,
}
