import { z } from "zod"

const createCourseValidator = z.object({
  body: z.object({
    name: z.string({ message: "Course name cannot be empty" }),
    isActive: z.boolean(),
    isInternship: z.boolean(),
    requiredHours: z.number(),
  }),
})

const updateCourseValidator = z.object({
  body: z.object({
    name: z.string().optional(),
    isActive: z.boolean().optional(),
    isInternship: z.boolean().optional(),
    requiredHours: z.number(),
  }),
  params: z.object({
    id: z.string(),
  }),
})

const getCourseValidator = z.object({
  params: z.object({
    id: z.string(),
  }),
})

export const courseValidator = {
  createCourseValidator,
  updateCourseValidator,
  getCourseValidator,
}
