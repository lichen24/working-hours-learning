import { z } from "zod"

/**
 * TODO: Better comments
 * TODO: Check params and body
 * TODO: Update everything according to routes
 * ? why does everything have userId optional in params
 */

// @param createProjectWeek is obviously create the db entry needs user, course and project to exist
const createProjectWeek = z.object({
  body: z.object({
    courseId: z.string(),
    projectId: z.string(),
  }),
})

const deleteProjectWeek = z.object({
  params: z.object({
    weekId: z.string(),
  }),
})

// @param updateProjectWeek is planned to be only used by admin to verify week and cancel sent for example
const updateProjectWeek = z.object({
  body: z.object({
    sent: z.boolean(),
    adminsComment: z.string(),
    accepted: z.boolean(),
    weekId: z.string(),
    projectId: z.string(),
  }),
})

/**
 * Validator for sending the week
 * takes sent from body and weekId from URL params
 */
const sentProjectWeek = z.object({
  body: z.object({
    sent: z.boolean(),
  }),
  params: z.object({
    weekId: z.string(),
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

const getByCourseId = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

const getFullProject = z.object({
  body: z.object({
    projectId: z.string(),
  }),
})

export const projectWeekValidator = {
  createProjectWeek,
  updateProjectWeek,
  sentProjectWeek,
  getWeeksByUserId,
  getByCourseId,
  deleteProjectWeek,
}
