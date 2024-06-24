import { z } from "zod"

/**
 * TODO: Commenting
 * TODO: Review everything
 * TODO: Fix possible problems
 */

//Date must be in format 0000-00-00T00:00:00.000Z

const createProjectWork = z.object({
  body: z.object({
    weekId: z.string(),
    courseId: z.string(),
    projectId: z.string(),
    remoteWork: z.boolean(),
    workDescription: z.string(),
    startTime: z.string().datetime(),
    endTime: z.string().datetime(),
    roleId: z.string(),
  }),
})

const updateProjectWork = z.object({
  body: z.object({
    startTime: z.string().datetime().optional(),
    endTime: z.string().datetime().optional(),
    roleId: z.string().optional(),
    workDescription: z.string().optional(),
    remoteWork: z.boolean().optional(),
  }),
  params: z.object({
    id: z.string(),
  }),
})

const verifyProjectWork = z.object({
  body: z.object({
    adminsComment: z.string(),
  }),
})

const projectWorkGetById = z.object({
  body: z.object({
    id: z.string(),
  }),
})

const projectWorkWeekGet = z.object({
  body: z.object({
    weekId: z.string(),
  }),
})

const getFullCourse = z.object({
  body: z.object({
    courseId: z.string(),
  }),
})

const getFullProject = z.object({
  body: z.object({
    projectId: z.string(),
  }),
})

export const ProjectWorkValidator = {
  createProjectWork,
  updateProjectWork,
  verifyProjectWork,
  projectWorkGetById,
  projectWorkWeekGet,
  getFullCourse,
  getFullProject,
}
