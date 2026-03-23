import { ProjectStatus, ProjectType } from "@prisma/client"
import { z } from "zod"
import { filterProjectSchema } from "../../types/request-filter"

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

const getPaginatedProjectsValidator = z.object({
  query: z.object({
    ...filterProjectSchema,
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

const getAllOpenPositionsOnProjectValidator = z.object({
  params: z.object({
    id: z.string(),
  }),
})

const createProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(60),
    description: z.string().min(0).max(3000),
    isUnderNDA: z.boolean(),
    projectOwner: z.string().min(1).max(80),
    type: z.enum([ProjectType.INTERNAL, ProjectType.EXTERNAL]),
    status: z.enum([
      ProjectStatus.UPCOMING,
      ProjectStatus.ONGOING,
      ProjectStatus.COMPLETED,
    ]),
    startDate: z.string().datetime(),
    deadLine: z.string().datetime(),
    applicationDeadline: z.string().datetime().optional(),
    languages: z.string().min(3).max(3).array(),
    projectMembers: z
      .object({
        userId: z.string(),
        roleId: z.string(),
      })
      .array()
      .optional(),
    skills: z.string().array(),
    openPositionsOnProject: z
      .object({
        roleId: z.string(),
        count: z.number(),
        skills: z.string().array(),
      })
      .array(),
  }),
})

const createPositionOnProjectValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
  body: z.object({
    roleId: z.string(),
    skills: z.string().array(),
    count: z.number(),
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
    projectId: z.string(),
  }),
  body: z.object({
    userId: z.string(),
    roleId: z.string(),
  }),
})

const startNewProjectPhaseValidator = z.object({
  body: z.object({
    phase: z.string(),
  }),
})

const projectIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})

const updateProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(60).optional(),
    description: z.string().min(0).max(3000).optional(),
    isUnderNDA: z.boolean().optional(),
    projectOwner: z.string().min(1).max(80).optional(),
    type: z.enum([ProjectType.INTERNAL, ProjectType.EXTERNAL]).optional(),
    status: z
      .enum([
        ProjectStatus.UPCOMING,
        ProjectStatus.ONGOING,
        ProjectStatus.COMPLETED,
      ])
      .optional(),
    startDate: z.string().datetime().optional(),
    deadLine: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    applicationDeadline: z.string().datetime().optional(),
    skills: z.string().array().optional(),
    openPositionsOnProject: z
      .object({
        roleId: z.string(),
        count: z.number(),
        skills: z.string().array(),
      })
      .array()
      .optional(),
    projectMembers: z
      .object({
        userId: z.string(),
        roleId: z.string(),
      })
      .array()
      .optional(),
  }),

  params: z.object({
    projectId: z.string(),
  }),
})

const updatePositionOnProjectValidator = z.object({
  params: z.object({
    positionId: z.string(),
  }),
  body: z.object({
    count: z.number(),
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

const assignProjectApplicationDeadlineValidator = z.object({
  body: z.object({
    applicationDeadline: z.string(),
  }),
})

const removeStudentFromProjectValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
  body: z.object({
    userId: z.string(),
  }),
})

const deletePositionOnProjectValidator = z.object({
  params: z.object({
    projectId: z.string(),
    positionId: z.string(),
  }),
})

const deleteProjectNotesValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
})

const removeRoleFromMemberValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
  body: z.object({
    userId: z.string(),
    roleId: z.string(),
  }),
})

export const projectValidator = {
  getAllProjectsValidator,
  getPaginatedProjectsValidator,
  getAllOpenPositionsOnProjectValidator,
  getProjectByIdValidator,
  getProjectByUserIdValidator,
  addNoteOnProjectValidator,
  addStudentToProjectValidator,
  startNewProjectPhaseValidator,
  createProjectValidator,
  createPositionOnProjectValidator,
  projectIdValidator,
  updateProjectValidator,
  updatePositionOnProjectValidator,
  updateProjectNotesValidator,
  assignProjectApplicationDeadlineValidator,
  removeStudentFromProjectValidator,
  removeRoleFromMemberValidator,
  deletePositionOnProjectValidator,
  deleteProjectNotesValidator,
}
