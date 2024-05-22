import { z } from "zod";

export const courseIdSchema = z.object({
  params: z.object({
    id: z.string().uuid({ message: "Invalid course ID" }),
  }),
  body: z.object({}),
  query: z.object({}),
});

export const courseSchema = z.object({
  body: z.object({
    name: z.string().nonempty({ message: "Course name cannot be empty" }),
  }),
});
