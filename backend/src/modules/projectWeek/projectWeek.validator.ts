import { z } from "zod"

/**
 * TODO: Update everything according to routes
 */

/**
 * Validator for creating a project week
 * Course ID and project ID in body
 */
const createProjectWeek = z.object({
  body: z.object({
    courseId: z.string(),
    projectId: z.string(),
  }),
})

/**
 * Validator for deleting a project week
 * Week's ID in URL params
 */
const deleteProjectWeek = z.object({
  params: z.object({
    weekId: z.string(),
  }),
})

/**
 * Validator for updating a project week
 * Body includes sent, admin's comment, accepted and project's ID
 */
const updateProjectWeek = z.object({
  body: z.object({
    sent: z.boolean(),
    adminsComment: z.string(),
    accepted: z.boolean(),
    projectId: z.string(),
  }),
  params: z.object({
    weekId: z.string(),
  }),
})

/**
 * Validator for sending the week
 * sent from body and weekId from URL params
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

/**
 * Validator for getting project weeks by course's ID
 * Course's ID in URL params
 */
const getByCourseId = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})

//! Not used anywhere? Figure this out
//? maybe meant to be used with GET by project's ID?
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
