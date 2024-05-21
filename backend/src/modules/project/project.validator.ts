import { z } from "zod";

export const updateProjectValidator = z.object({
    body: z.object({
      payload: z.object({
        name: z.string().min(2).max(40),
        description: z.string().min(0).max(150),
        scope: z.enum(["INTERNAL", "EXTERNAL"]),
        managerId: z
          .string()
          .optional(),
        ownerId: z
          .string(),
        status: z.enum(["OPEN", "ONGOING", "COMPLETED"]),
        start: z.string(),
        end: z.string(),
        languages: z
          .string()
          .min(2)
          .max(2)
          .array(),
      }),

      logo: z.any(),
    }),
})

export const projectValidator = {
  updateProjectValidator
}