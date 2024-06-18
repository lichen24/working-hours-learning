import { z } from "zod"

/**
 * TODO: Better comments
 * TODO: Check params and body
 * TODO: Update everything according to routes
 * ? why does everything have userId optional in params
 */

const adminsComment = z.string()
const courseId = z.string() // need to be verified to avoid crash from db
const userId = z.string() // need to be verified to avoid crash from db
const weekId = z.string() // need to be verified to avoid crash from db
const sent = z.boolean()
const accepted = z.boolean()
const projectId = z.string() // need to be verified to avoid crash from db

// @param createProjectWeek is obviously create the db entry needs user, course and project to exist
const createProjectWeek = z.object({
  body: z.object({
    courseId,
    projectId,
  }),
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
})

const deleteProjectWeek = z.object({
  params: z.object({
    weekId,
  }),
})

// @param updateProjectWeek is planned to be only used by admin to verify week and cancel sent for example
const updateProjectWeek = z.object({
  body: z.object({
    sent,
    adminsComment,
    accepted,
    weekId,
    projectId,
  }),
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
})

/**
 * Validator for sending the week
 * takes sent from body and weekId from URL params
 */
const sentProjectWeek = z.object({
  body: z.object({
    sent,
  }),
  params: z.object({
    weekId,
  }),
})

/**
 * Validator for getting the week by user's ID
 * User ID in URL params
 */
const getWeeksByUserId = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

const getFullCourse = z.object({
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
  body: z.object({
    courseId,
  }),
})

const getFullProject = z.object({
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
  body: z.object({
    projectId,
  }),
})

export const projectWeekValidator = {
  createProjectWeek,
  updateProjectWeek,
  sentProjectWeek,
  getWeeksByUserId,
  getFullCourse,
  deleteProjectWeek,
}
