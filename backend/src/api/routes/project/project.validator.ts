import { z } from "zod";
import { validateLanguageCode, validateSnowflake } from "../../utils/validator";

export const validator = {
  post: {
    body: z.object({
      payload: z.object({
        name: z.string().min(2).max(40),
        description: z.string().min(0).max(150),
        scope: z.enum(["INTERNAL", "EXTERNAL"]),
        managerId: z
          .string()
          .refine(validateSnowflake, "'managerId' is not a valid id")
          .optional(),
        ownerId: z
          .string()
          .refine(validateSnowflake, "'ownerId' is not a valid id"),
        status: z.enum(["OPEN", "ONGOING", "COMPLETED"]),
        // TODO: ISO date validation
        start: z.string(),
        end: z.string(),
        // Example valid input: ["fi", "en", "sv"]
        languages: z
          .string()
          .min(2)
          .max(2)
          .refine(validateLanguageCode)
          .array(),
      }),

      logo: z.any(),
    }),
  },
};
