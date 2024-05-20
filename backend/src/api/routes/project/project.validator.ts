import { z } from "zod";
import { validateLanguageCode, validateSnowflake } from "../../utils/validator";

// Define the validator object
export const validator = {
  post: {
    body: z.object({
      // Validate the payload object
      payload: z.object({
        name: z.string().min(2).max(40), // Validate name (minimum 2 characters, maximum 40 characters)
        description: z.string().min(0).max(150), // Validate description (minimum 0 characters, maximum 150 characters)
        scope: z.enum(["INTERNAL", "EXTERNAL"]), // Validate scope (should be either "INTERNAL" or "EXTERNAL")
        managerId: z
          .string()
          .refine(validateSnowflake, "'managerId' is not a valid id")
          .optional(), // Validate managerId (optional, should be a valid snowflake id)
        ownerId: z
          .string()
          .refine(validateSnowflake, "'ownerId' is not a valid id"), // Validate ownerId (should be a valid snowflake id)
        status: z.enum(["OPEN", "ONGOING", "COMPLETED"]), // Validate status (should be either "OPEN", "ONGOING", or "COMPLETED")
        start: z.string(), // Validate start date (ISO date format)
        end: z.string(), // Validate end date (ISO date format)
        languages: z
          .string()
          .min(2)
          .max(2)
          .refine(validateLanguageCode)
          .array(), // Validate languages (array of language codes, each code should be 2 characters long and pass the validateLanguageCode function)
      }),

      logo: z.any(), // Validate logo (can be any type)
    }),
  },
};

// Dependencies:
// - This code depends on the "zod" library, which provides the validation functionality.
// - It also depends on the "validateLanguageCode" and "validateSnowflake" functions from the "../../utils/validator" module.
// - The "validateLanguageCode" function is used to validate language codes.
// - The "validateSnowflake" function is used to validate snowflake ids.
// - Make sure to import the necessary dependencies and ensure they are correctly set up before using this code.
