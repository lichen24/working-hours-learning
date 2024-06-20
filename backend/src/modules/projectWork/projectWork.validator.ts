import { z } from "zod"

/**
 * TODO: Commenting
 * TODO: Review everything
 * TODO: Fix possible problems
 */



const weekId = z.string() // need to be verified to avoid crash from db
const courseId = z.string() // need to be verified to avoid crash from db
const projectId = z.string() // need to be verified to avoid crash from db
const userId = z.string() // need to be verified to avoid crash from db
const remoteWork = z.boolean()
const workDescription = z.string()
const startTime = z.string().datetime()
const endTime = z.string().datetime()
const roleId = z.string() // need to be verified to avoid crash from db
const adminsComment = z.string()
const id = z.string()
//Date must be in format 0000-00-00T00:00:00.000Z

/*
(alias) const Roles: {
    DEVELOPER: "DEVELOPER";
    STAFF: "STAFF";
    QA: "QA";
    SOME: "SOME";
    PROJECTMANAGER: "PROJECTMANAGER";
    DESIGNER: "DESIGNER";
}
import Roles
*/
const createProjectWork = z.object({
  body: z.object({
    weekId,
    courseId,
    projectId,
    remoteWork,
    workDescription,
    startTime,
    endTime,
    roleId,
  }),
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
})

const updateProjectWork = z.object({
  body: z.object({
    startTime: startTime.optional(),
    endTime: endTime.optional(),
    roleId: roleId.optional(),
    workDescription: workDescription.optional(),
    remoteWork: remoteWork.optional(),
    id,
  }),
})

const verifyProjectWork = z.object({
  body: z.object({
    adminsComment,
  }),
})

const projectWorkGetById = z.object({
  body: z.object({
    id,
  }),
  params: z.object({
    userId: z.string().uuid().optional(),
  }),
})

const projectWorkWeekGet = z.object({
  body: z.object({
    weekId,
  }),
  params: z.object({
    userId: z.string().uuid().optional(),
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

export const ProjectWorkValidator = {
  createProjectWork,
  updateProjectWork,
  verifyProjectWork,
  projectWorkGetById,
  projectWorkWeekGet,
  getFullCourse,
  getFullProject,
}
