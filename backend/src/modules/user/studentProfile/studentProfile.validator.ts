import { z } from "zod"
import { userValidator } from "../user.validator"

const getStudentProfileByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

const updateStudentProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().optional(),
    competenceTrackId: z.string().optional(),
    enrollmentYear: userValidator.enrollmentYearValidator.optional(),
    graduationDate: z.string().optional(),
    studentId: z.string().optional(),
  }),
  params: z.object({
    userId: z.string(),
  }),
})

const updateStudentProfileGraduationsValidator = z.object({
  body: z.object({
    graduationDate: z.string(),
    users: z.string().array(),
  }),
})

export const studentProfileValidator = {
  getStudentProfileByUserIdValidator,
  updateStudentProfileValidator,
  updateStudentProfileGraduationsValidator,
}
