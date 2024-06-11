import { z } from "zod"
import { userValidator } from "../user.validator"

const updateStudentProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().uuid(),
    competenceTrackId: z.string().uuid(),
    enrollmentYear: userValidator.enrollmentYearValidator,
  }),
})

export const studentProfileValidator = {
  updateStudentProfileValidator,
}
