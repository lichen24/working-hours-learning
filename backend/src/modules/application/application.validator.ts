import { z } from "zod";
import { userValidator } from "../users/user.validator";

const createApplicationValidation = z.object({
  body: z.object({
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
  }),
});

const getApplicationValidation = z.object({
  query: z.object({
    projectId: z.string().optional(),
    roleId: z.string().optional(),
    applicantId: z.string().optional(),
    courseId: z.string().optional(),
    enrollmentYear: userValidator.enrollmentYearValidator.optional(),
    status: z.enum(["REJECTED", "OPEN", "ACCEPTED"], {}).optional(),
  }),
});

export const applicationValidator = {
  createApplicationValidation,
  getApplicationValidation,
};
