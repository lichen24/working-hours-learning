import { z } from "zod";
import { validateSnowflake } from "../../utils/validator";
import { enrollmentYearValidator } from "../user/user.validator";

// Function to generate invalid id error message
const invalidIdMessage = (fieldName: string) =>
  `"${fieldName}" contains an invalid id.`;

// Validator object for the "put" request
export const validator = {
  put: {
    body: z.object({
      // Validates studyTrackId as a string with a valid snowflake format
      studyTrackId: z.string().refine(validateSnowflake),

      // Validates competenceTrackId as a string with a valid snowflake format
      competenceTrackId: z.string().refine(validateSnowflake),

      // Validates enrollmentYear using the enrollmentYearValidator function
      enrollmentYear: enrollmentYearValidator,
    }),
  },
};
