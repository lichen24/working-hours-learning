import { z } from "zod"

//This is a boolean for checking if the playbook is accepted (filled completely)
const accepted = z.boolean()
const internshipLength = z.number().optional()

const createPlaybook = z.object({
  body: z.object({
    accepted,
    internshipLength,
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

const deletePlaybookById = z.object({
  params: z.object({
    id: z.string(),
  }),
})

export const playbookValidator = {
  createPlaybook,
  getPlaybookById,
  getPlaybookByCourseId,
  getPlaybookByStudentId,
  deletePlaybookById,
  putPlaybookByStudentId,
}
