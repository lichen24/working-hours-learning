import { z } from "zod"

const getCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

const getCourseByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

const addStudentToCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
  body: z.object({
    userId: z.string().optional(),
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

const updateCourseValidator = z.object({
  body: z.object({
    name: z.string().optional(),
    isActive: z.boolean().optional(),
    isInternship: z.boolean().optional(),
    requiredHours: z.number(),
  }),
  params: z.object({
    courseId: z.string(),
  }),
})

const deleteCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

export const courseValidator = {
  createCourseValidator,
  updateCourseValidator,
  getCourseValidator,
  getCourseByUserIdValidator,
  addStudentToCourseValidator,
  deleteCourseValidator,
}
