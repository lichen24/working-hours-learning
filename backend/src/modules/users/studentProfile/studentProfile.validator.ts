import { z } from "zod"
import { userValidator } from "../user.validator"

const getStudentProfileByUserIdValidator = z.object({
  params: z.object({
    userId: z.string().uuid(),
  }),
})

const updateStudentProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().uuid().optional(),
    competenceTrackId: z.string().uuid().optional(),
    enrollmentYear: userValidator.enrollmentYearValidator,
  }),
  params: z.object({
    userId: z.string().uuid(),
  }),
})

export const studentProfileValidator = {
  getStudentProfileByUserIdValidator,
  updateStudentProfileValidator,
}
