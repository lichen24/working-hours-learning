import { z } from "zod";
import { userValidation } from "../users/user.validator";

const createApplicationBodyValidator = z.object({
  projectId: z.string().uuid(),
  roleId: z.string().uuid(),
  skillId: z.string().uuid(),
  courseId: z.string().uuid(),
  priority: z
    .number()
    .min(0, '"priority" must be greater than or equal to 0')
    .max(2, '"priority" must be less than or equal to 2'),
  body: z
    .string()
    .max(150, '"body" must be less than or equal to 150 characters.'),
})

const createApplicationValidation = z.object({
  body: createApplicationBodyValidator
})

const getApplicationQueryValidation = z.object({
  projectId: z.string().optional(),
  roleId: z.string().optional(),
  applicantId: z.string().optional(),
  courseId: z.string().optional(),
  enrollmentYear: userValidation.enrollmentYearValidator.optional(),
  status: z.enum(["REJECTED", "OPEN", "ACCEPTED"], {}).optional(),
})

const getApplicationValidation = z.object({
  query: getApplicationQueryValidation
})

export const applicationValidator = {
  createApplicationValidation,
  createApplicationBodyValidator,

  getApplicationValidation,
  getApplicationQueryValidation
}
  