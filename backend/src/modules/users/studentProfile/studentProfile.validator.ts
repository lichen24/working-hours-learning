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
    shortTrackName: z.string().optional(),
  }),
  params: z.object({
    userId: z.string(),
  }),
})

export const studentProfileValidator = {
  getStudentProfileByUserIdValidator,
  updateStudentProfileValidator,
}
