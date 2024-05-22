import { z } from "zod";

export const courseIdSchema = z.object({
  params: z.object({
    id: z.number({ message: "id must be a number" }),
  }),
  body: z.object({}),
  query: z.object({}),
});

export const createCourseSchema = z.object({
  body: z.object({
    name: z.string().nonempty({ message: "Course name cannot be empty" }),
  }),
});
