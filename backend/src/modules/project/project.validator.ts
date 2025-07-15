import { ProjectStatus, ProjectType } from "@prisma/client"
import { z } from "zod"

const getAllProjectsValidator = z.object({
  query: z.object({
    status: z
      .enum([
        ProjectStatus.UPCOMING,
        ProjectStatus.ONGOING,
        ProjectStatus.COMPLETED,
      ])
      .optional(),
  }),
})

const getProjectByIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})

const getProjectByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  query: z.object({
    status: z.enum(["current", "history"]).optional(),
  }),
})

const createProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40),
    description: z.string().min(0).max(150),
    isUnderNDA: z.boolean(),
    projectOwner: z.string().min(1).max(40),
    type: z.enum([ProjectType.INTERNAL, ProjectType.EXTERNAL]),
    status: z.enum([
      ProjectStatus.UPCOMING,
      ProjectStatus.ONGOING,
      ProjectStatus.COMPLETED,
    ]),
    startDate: z.string().datetime(),
    deadLine: z.string().datetime(),
    languages: z.string().min(3).max(3).array(),
  }),
})

const addNoteOnProjectValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
  body: z.object({
    note: z.string(),
  }),
})

const addStudentToProjectValidator = z.object({
  params: z.object({
    projectPhaseId: z.string(),
  }),
  body: z.object({
    userId: z.string(),
    roleId: z.string(),
  }),
})

const projectIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})

const updateProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40).optional(),
    description: z.string().min(0).max(150).optional(),
    isUnderNDA: z.boolean().optional(),
    type: z.enum([ProjectType.INTERNAL, ProjectType.EXTERNAL]).optional(),
    status: z
      .enum([
        ProjectStatus.UPCOMING,
        ProjectStatus.ONGOING,
        ProjectStatus.COMPLETED,
      ])
      .optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
  }),
  params: z.object({
    projectId: z.string(),
  }),
})

const updateProjectNotesValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
  body: z.object({
    note: z.string(),
  }),
})

const deleteProjectNotesValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
})

export const projectValidator = {
  getAllProjectsValidator,
  getProjectByIdValidator,
  getProjectByUserIdValidator,
  addNoteOnProjectValidator,
  addStudentToProjectValidator,
  createProjectValidator,
  projectIdValidator,
  updateProjectValidator,
  updateProjectNotesValidator,
  deleteProjectNotesValidator,
}
