import { z } from "zod";
import { validateSnowflake } from "../../utils/validator";
import { enrollmentYearValidator } from "../user/user.validator";

// Helper function to generate invalid id error message
const invalidIdMessage = (fieldName: string) =>
  `"${fieldName}" contains an invalid id.`;

// Validator object for POST request
export const postValidator = z.object({
  projectId: z.string().refine(validateSnowflake), // Validates the "projectId" field using the validateSnowflake function
  roleId: z.string().refine(validateSnowflake), // Validates the "roleId" field using the validateSnowflake function
  skillId: z.string().refine(validateSnowflake), // Validates the "skillId" field using the validateSnowflake function
  courseId: z.string().refine(validateSnowflake), // Validates the "courseId" field using the validateSnowflake function
  priority: z
    .number()
    .min(0, '"priority" must be greater than or equal to 0') // Validates that the "priority" field is greater than or equal to 0
    .max(2, '"priority" must be less than or equal to 2'), // Validates that the "priority" field is less than or equal to 2
  body: z
    .string()
    .max(150, '"body" must be less than or equal to 150 characters.'), // Validates that the "body" field has a maximum length of 150 characters
});

// Validator object for GET request
export const getValidator = z.object({
  projectId: z
    .string()
    .refine(validateSnowflake, invalidIdMessage("projectId")) // Validates the "projectId" field using the validateSnowflake function and provides an error message if invalid
    .optional(), // Makes the "projectId" field optional
  roleId: z
    .string()
    .refine(validateSnowflake, invalidIdMessage("roleId")) // Validates the "roleId" field using the validateSnowflake function and provides an error message if invalid
    .optional(), // Makes the "roleId" field optional
  applicantId: z
    .string()
    .refine(validateSnowflake, invalidIdMessage("applicantId")) // Validates the "applicantId" field using the validateSnowflake function and provides an error message if invalid
    .optional(), // Makes the "applicantId" field optional
  courseId: z
    .string()
    .refine(validateSnowflake, invalidIdMessage("courseId")) // Validates the "courseId" field using the validateSnowflake function and provides an error message if invalid
    .optional(), // Makes the "courseId" field optional
  enrollmentYear: enrollmentYearValidator.optional(), // Validates the "enrollmentYear" field using the enrollmentYearValidator function and makes it optional
  status: z.enum(["REJECTED", "OPEN", "ACCEPTED"], {}).optional(), // Validates the "status" field to be one of the specified enum values and makes it optional
});

// Validator object containing both POST and GET validators
export const validator = {
  post: {
    body: postValidator, // Uses the postValidator for validating the request body in a POST request
  },
  get: {
    querystring: getValidator, // Uses the getValidator for validating the query string parameters in a GET request
  },
};
