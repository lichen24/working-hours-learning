import { z } from "zod"
import { userValidator } from "../user.validator"

const updateStudentProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().optional(),
    competenceTrackId: z.string().optional(),
    enrollmentYear: userValidator.enrollmentYearValidator,
  }),
  params: z.object({
    userId: z.string(),
  }),
})

const getStudentProfileByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

export const studentProfileValidator = {
  updateStudentProfileValidator,
  getStudentProfileByUserIdValidator,
}
