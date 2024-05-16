import { z } from "zod";
import { validateSnowflake } from "../../utils/validator";
import { enrollmentYearValidator } from "../user/user.validator";

// Helper function to generate invalid id error message
const invalidIdMessage = (fieldName: string) =>
  `"${fieldName}" contains an invalid id.`;

// Validator object for POST request
export const postValidator = z.object({
  projectId: z.string().refine(validateSnowflake),
  roleId: z.string().refine(validateSnowflake),
  skillId: z.string().refine(validateSnowflake),
  courseId: z.string().refine(validateSnowflake),
  priority: z
    .number()
    .min(0, '"priority" must be greater than or equal to 0')
    .max(2, '"priority" must be less than or equal to 2'),
  body: z
    .string()
    .max(150, '"body" must be less than or equal to 150 characters.'),
});

// Validator object for GET request
export const getValidator = z.object({
  projectId: z
    .string()
    .refine(validateSnowflake, invalidIdMessage("projectId"))
    .optional(),
  roleId: z
    .string()
    .refine(validateSnowflake, invalidIdMessage("roleId"))
    .optional(),
  applicantId: z
    .string()
    .refine(validateSnowflake, invalidIdMessage("applicantId"))
    .optional(),
  courseId: z
    .string()
    .refine(validateSnowflake, invalidIdMessage("courseId"))
    .optional(),
  enrollmentYear: enrollmentYearValidator.optional(),
  status: z.enum(["REJECTED", "OPEN", "ACCEPTED"], {}).optional(),
});

// Validator object containing both POST and GET validators
export const validator = {
  post: {
    body: postValidator,
  },
  get: {
    querystring: getValidator,
  },
};
