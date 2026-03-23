import { z } from "zod"
import { filterCourseSchema } from "../../types/request-filter"

const getPaginatedCoursesValidator = z.object({
  query: z.object({
    ...filterCourseSchema,
  }),
})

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
    userId: z.string(),
  }),
})

const createCourseValidator = z.object({
  body: z.object({
    name: z.string({ message: "Course name cannot be empty" }),
    isActive: z.boolean(),
    requiredHours: z.number({ coerce: true }),
    priorityIndex: z.number({ coerce: true }),
    startDate: z.string(),
    endDate: z.string(),
  }),
})

const updateCourseValidator = z.object({
  body: z.object({
    name: z.string().optional(),
    isActive: z.boolean().optional(),
    isInternship: z.boolean().optional(),
    requiredHours: z.number(),
    endDate: z.string().optional(),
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
  getPaginatedCoursesValidator,
  createCourseValidator,
  updateCourseValidator,
  getCourseValidator,
  getCourseByUserIdValidator,
  addStudentToCourseValidator,
  deleteCourseValidator,
}
