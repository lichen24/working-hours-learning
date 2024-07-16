import { z } from "zod"

// TODO: Rename validators to have Validator at the end

//Date must be in format 0000-00-00T00:00:00.000Z

/**
 * Validator for creating a project work entry
 */
const createProjectWork = z.object({
  body: z.object({
    weekId: z.string(),
    courseId: z.string(),
    projectId: z.string(),
    workType: z.enum(["REMOTE", "ONSITE"]),
    workDescription: z.string(),
    startTime: z.string().datetime(),
    endTime: z.string().datetime(),
    roleId: z.string(),
  }),
})

/**
 * Validator for updating a project work entry
 */
const updateProjectWork = z.object({
  body: z.object({
    startTime: z.string().datetime(),
    endTime: z.string().datetime(),
    roleId: z.string().optional(),
    workDescription: z.string().optional(),
    workType: z.enum(["REMOTE", "ONSITE"]).optional(),
  }),
  params: z.object({
    id: z.string(),
  }),
})

/**
 * Validator for accepting project work entries as admin by project work's ID
 */
const updateProjectWorkAdmin = z.object({
  body: z.object({
    adminsComment: z.string().optional(),
    accepted: z.boolean(),
  }),
  params: z.object({
    id: z.string(),
  }),
})

/**
 * Validator for getting project work by ID
 */
const getProjectWorkById = z.object({
  params: z.object({
    id: z.string(),
  }),
})

/**
 * Validator for getting project work by week's ID
 */
const getProjectWorkByWeekId = z.object({
  params: z.object({
    weekId: z.string(),
    workType: z.enum(["remote", "onsite"]).optional(),
  }),
})

/**
 * Validator for getting project work by course's ID
 */
const getProjectWorkByCourseId = z.object({
  params: z.object({
    courseId: z.string(),
    workType: z.enum(["remote", "onsite"]).optional(),
  }),
})

/**
 * Validator for getting project work entry by project's ID
 */
const getProjectWorkByProjectId = z.object({
  params: z.object({
    projectId: z.string(),
    workType: z.enum(["remote", "onsite"]).optional(),
  }),
})

export const projectWorkValidator = {
  createProjectWork,
  updateProjectWork,
  updateProjectWorkAdmin,
  getProjectWorkById,
  getProjectWorkByWeekId,
  getProjectWorkByCourseId,
  getProjectWorkByProjectId,
}
