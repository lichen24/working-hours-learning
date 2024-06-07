import { z } from "zod"

const getCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

const createCourseValidator = z.object({
  body: z.object({
    name: z.string({ message: "Course name cannot be empty" }),
    isActive: z.boolean(),
    isInternship: z.boolean(),
    requiredHours: z.number(),
  }),
})

export const courseValidator = {
  getCourseValidator,
  createCourseValidator,
}
