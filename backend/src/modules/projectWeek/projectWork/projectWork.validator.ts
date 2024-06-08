import { z } from "zod"

const weekId = z.string()
const courseId = z.string()
const projectId = z.string()
const userId = z.string()
const remoteWork = z.boolean()
const workDescription = z.string()
const startTime = z.string().datetime()
const endTime = z.string().datetime()
const sent = z.boolean().default(false)
const roleId = z.string()
const accepted = z.boolean()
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
    sent,
    startTime,
    endTime,
    roleId,
    workDescription,
    remoteWork,
  }),
})

const verifyProjectWork = z.object({
  body: z.object({
    sent,
    accepted,
    adminsComment,
  }),
})

const projectworkgetById = z.object({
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
  projectworkgetById,
  projectWorkWeekGet,
  getFullCourse,
  getFullProject,
}
