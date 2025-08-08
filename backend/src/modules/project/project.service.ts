import { Prisma, ProjectStatus } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import cron from "node-cron"
import { languageMap } from "../../db/languages"
import { client } from "../../db/prisma"
import { AllPaginatedProjectsFilter } from "../../types/request-filter"
import { RequestError } from "../../utils/errors"
import { projectUtils } from "./response-utils/project.utils"
import { userProjectsUtils } from "./response-utils/userProjects.utils"

export type LangCode = typeof languageMap

const hasOpenPositions = async (roles?: string[]) => {
  const listOfProjects: string[] = []

  if (roles) {
    // Fetch all the projects that have the requested role
    const projectsWithCertainRole = await client.project.findMany({
      where: {
        openPositionsOnProject: {
          some: {
            roleId: { in: roles },
          },
        },
      },
      select: {
        id: true,
        openPositionsOnProject: {
          where: { roleId: { in: roles } },
        },
      },
      distinct: ["id"],
    })
    await Promise.all(
      // Map the roles
      projectsWithCertainRole.map(async (t) => {
        // Get count of current project members with a certain role
        const membersWithCertainRole = await client.projectMemberPosition.count(
          {
            where: {
              projectPhase: {
                projectId: t.id,
              },
              leftAt: null,
              role: {
                id: { in: roles },
              },
            },
          }
        )
        t.openPositionsOnProject.map((role) => {
          // Compare total value and the current project member values together
          if (role.count > membersWithCertainRole) {
            listOfProjects.push(t.id)
          }
        })
      })
    )
  } else {
    const totalPositionsOnProject = await client.openPositionsOnProject.groupBy(
      {
        by: ["projectId"],
        _sum: { count: true },
      }
    )

    await Promise.all(
      totalPositionsOnProject.map(async (project) => {
        const currentMembers = await client.projectMemberPosition.count({
          where: {
            projectPhase: {
              projectId: project.projectId,
            },
            leftAt: null,
          },
        })

        if ((project._sum.count ?? 0) > currentMembers) {
          listOfProjects.push(project.projectId)
        }
      })
    )
  }

  return listOfProjects
}

const getAllProjects = async <TSelect extends Prisma.ProjectSelect>(
  filterOptions?: AllPaginatedProjectsFilter,
  select?: TSelect
): Promise<{
  data: Prisma.ProjectGetPayload<{ select: TSelect }>[]
  count: number
  offset: number
  take?: number
}> => {
  const filters = {
    offset: Number(filterOptions?.offset ?? 0),
    take: Number(filterOptions?.take),
    name: String(filterOptions?.name ?? ""),
    sortBy: filterOptions?.sortBy ?? "name",
    orderDir: filterOptions?.orderBy ?? "asc",
    status: filterOptions?.status ?? ["COMPLETED", "ONGOING", "UPCOMING"],
    type: filterOptions?.type ?? ["INTERNAL", "EXTERNAL"],
    language: filterOptions?.language ?? undefined,
    skills: filterOptions?.skills ?? undefined,
    role: filterOptions?.role ?? undefined,
    openPositions: filterOptions?.openPositions ?? undefined,
  }

  let listOfProjects = undefined
  if (filters.openPositions) {
    listOfProjects = await projectService.hasOpenPositions(filters.role)
  }

  const conditions: Prisma.ProjectWhereInput = {
    id: { in: listOfProjects },
    name: filters.name
      ? { contains: filters.name, mode: "insensitive" }
      : undefined,
    status: { in: filters.status },
    type: { in: filters.type },
    languages: filters.language
      ? {
          some: { language: { name: { in: filters.language } } },
        }
      : undefined,
    skillsInProject: filters.skills
      ? {
          some: {
            skill: {
              name: { in: filters.skills, mode: "insensitive" },
            },
          },
        }
      : undefined,
    openPositionsOnProject: filters.role
      ? {
          some: {
            role: { id: { in: filters.role } },
            count: {},
          },
        }
      : undefined,
  }

  const count = await client.project.count({ where: conditions })

  const data = await client.project.findMany({
    where: conditions,
    select: select as TSelect,
    skip: filters.offset,
    ...(filters.take && { take: filters.take }),
    orderBy: { [filters.sortBy]: filters.orderDir },
  })

  return {
    data,
    count,
    offset: filters.offset,
    take: filters.take,
  }
}

const getAllProjectsAdminCountPart = async () => {
  return client.openPositionsOnProject.groupBy({
    by: ["projectId"],
    _sum: {
      count: true,
    },
    where: {
      project: {
        endDate: null,
      },
    },
  })
}

const getAllProjectNotes = async () => {
  const projectNotes = await client.projectNotes.findMany()

  return projectNotes
}

const getProjectById = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUniqueOrThrow({
    where: unique,
    select: projectUtils.projectSelectInput,
  })

  return project
}

const getProjectNotesByProjectId = async (
  projectId: Prisma.ProjectNotesWhereInput
) => {
  const projectNotes = await client.projectNotes.findMany({
    where: projectId,
    orderBy: { createdAt: "desc" },
  })

  return projectNotes
}

const getProjectByUserId = async (
  input: Prisma.ProjectMemberPositionWhereInput,
  currentOrHistory?: "current" | "history"
) => {
  const filter =
    currentOrHistory == "current"
      ? null
      : currentOrHistory == "history"
        ? { not: null }
        : undefined

  const projects = await client.project.findMany({
    where: {
      projectPhases: {
        some: {
          projectMembers: {
            some: {
              userId: input.userId,
              leftAt: filter,
            },
          },
        },
      },
    },
    select: {
      ...userProjectsUtils.userProjectSelectInput,
      projectPhases: {
        include: {
          projectMembers: {
            where: { userId: input.userId },
            select: { roleId: true, joinedAt: true, leftAt: true },
          },
        },
      },
    },
    distinct: ["id"],
  })

  return projects
}
// Fetch users projects with simplified return
const getProjectByUserIdSimplified = async (
  input: Prisma.ProjectMemberPositionWhereInput
) => {
  const projects = await client.project.findMany({
    where: {
      projectPhases: {
        some: {
          endDate: null,
          projectMembers: {
            some: {
              userId: input.userId,
              leftAt: null,
            },
          },
        },
      },
    },
    select: {
      id: true,
      name: true,
    },
    take: 3,
  })

  return projects
}

const getLatestProjectPhase = async (
  unique: Prisma.ProjectWhereUniqueInput
) => {
  const phase = await client.projectPhase.findFirstOrThrow({
    where: {
      project: unique,
      endDate: null,
    },
    orderBy: { phase: "desc" },
    select: { id: true },
  })
  return phase.id
}

const getProjectNotesCurrentWeek = async () => {
  const { currentDateISO, startOfWeekISO } = projectUtils.getCurrentWeekDates()

  const projectNotes = await client.projectNotes.findMany({
    where: {
      createdAt: {
        lte: currentDateISO,
        gte: startOfWeekISO,
      },
    },
  })

  return projectNotes
}

// Function to get all open positions on a project
const getAllOpenPositionsOnProject = async (
  input: Prisma.ProjectWhereUniqueInput
) => {
  const openPositions = await client.openPositionsOnProject.findMany({
    where: { project: input },
  })
  return openPositions
}

// Function to get the amount of working positions on a project
const getCountOfFilledPositions = async (
  input: Prisma.ProjectPhaseWhereInput,
  role: Prisma.ProjectMemberPositionWhereInput
) => {
  const count = await client.projectMemberPosition.count({
    where: {
      projectPhase: {
        projectId: input.projectId,
        endDate: null,
        projectMembers: { some: { roleId: role.roleId } },
      },
      leftAt: null,
    },
  })
  return count
}

// Get count of all open position
const getCountOfOpenPositions = async () => {
  //gets the number positions in projects. in the database position numbers are
  //stored per position ie."project_X_open_backend 4".this function returns an
  //object containing all numbers
  const totalPositions = await client.openPositionsOnProject.findMany({
    where: {
      OR: [
        { project: { status: "ONGOING" } },
        { project: { status: "UPCOMING" } },
      ],
    },
    select: { count: true },
  })

  const countOfFilledPositions = await client.projectMemberPosition.count({
    where: { projectPhase: { endDate: null }, leftAt: null },
  })

  return { totalPositions, countOfFilledPositions }
}

const getCountOfProjects = async () => {
  const projectsByStatus = await client.project.groupBy({
    by: ["status"],
    _count: { id: true },
  })
  const countOfProjects = await client.project.count({})

  return { projectsByStatus, countOfProjects }
}

const createProject = async (data: Prisma.ProjectCreateInput) => {
  await client.project.create({
    data,
  })
}

const createProjectNotes = async (
  input: Prisma.ProjectNotesUncheckedCreateInput
) => {
  await client.projectNotes.create({
    data: input,
  })
}

// Function to create a position for a project
const createPositionOnProject = async (
  input: Prisma.OpenPositionsOnProjectUncheckedCreateInput
) => {
  await client.project.findUniqueOrThrow({
    where: { id: input.projectId },
  })

  const existing = await client.openPositionsOnProject.findFirst({
    where: {
      projectId: input.projectId,
      roleId: input.roleId,
    },
  })
  if (existing) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "Position already exists for this project"
    )
  }
  return client.openPositionsOnProject.create({
    data: input,
  })
}

const addStudentToProject = async (
  input: Prisma.ProjectMemberPositionUncheckedCreateInput
) => {
  const existingMember = await client.projectMemberPosition.findFirst({
    where: {
      userId: input.userId,
      projectPhaseId: input.projectPhaseId,
      roleId: input.roleId,
    },
  })

  if (!existingMember) {
    await client.projectMemberPosition.create({ data: input })
    return
  }

  if (!existingMember.leftAt) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "User is already in this project"
    )
  }
  await client.projectMemberPosition.update({
    where: {
      userId_projectPhaseId_roleId: {
        userId: existingMember.userId,
        projectPhaseId: existingMember.projectPhaseId,
        roleId: existingMember.roleId,
      },
    },
    data: { leftAt: null },
  })
}

const updateProjectNotes = async (
  unique: Prisma.ProjectNotesWhereUniqueInput,
  input: Prisma.ProjectNotesUpdateInput
) => {
  await client.projectNotes.findUniqueOrThrow({
    where: unique,
  })

  await client.projectNotes.update({
    where: unique,
    data: input,
  })
}

// Update an existing position on a project
const updatePositionOnProject = async (
  unique: Prisma.OpenPositionsOnProjectWhereUniqueInput,
  input: Prisma.OpenPositionsOnProjectUpdateInput
) => {
  await client.openPositionsOnProject.findUniqueOrThrow({
    where: unique,
  })
  return client.openPositionsOnProject.update({
    where: unique,
    data: input,
  })
}

const startNewPhase = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUniqueOrThrow({
    where: unique,
    select: { id: true, projectPhases: { orderBy: { phase: "desc" } } },
  })

  const lastPhase = project.projectPhases[0]
  let newPhase = 1

  if (lastPhase) {
    await client.projectPhase.update({
      where: {
        id: lastPhase.id,
      },
      data: { endDate: new Date() },
    })
    newPhase = lastPhase.phase + 1
  }

  await client.projectPhase.create({
    data: {
      startDate: new Date(),
      phase: newPhase,
      projectId: project.id,
    },
  })
}

const endProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUniqueOrThrow({
    where: unique,
    select: { id: true, projectPhases: { orderBy: { phase: "desc" } } },
  })

  const lastPhase = project.projectPhases[0]

  if (lastPhase) {
    await client.projectPhase.update({
      where: {
        id: lastPhase.id,
      },
      data: { endDate: new Date() },
    })
  }

  await client.project.update({
    where: unique,
    data: {
      endDate: new Date(),
      status: ProjectStatus.COMPLETED,
    },
  })
}

// Update an existing project without language
// TODO: Add update language
const updateProject = async (
  unique: Prisma.ProjectWhereUniqueInput,
  input: Prisma.ProjectUpdateInput
) => {
  const project = await client.project.findUnique({
    where: unique,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found")
  }

  await client.project.update({
    where: unique,
    data: input,
  })
}

const updateProjectsAutomaticStatus = async () => {
  await client.project.updateMany({
    where: {
      startDate: {
        lt: new Date(Date.now()),
      },
      status: "UPCOMING",
    },
    data: {
      status: "ONGOING",
    },
  })
}

const assignProjectApplicationDeadline = async (
  input: Prisma.ProjectUpdateInput
) => {
  await client.project.updateMany({
    where: { OR: [{ status: "UPCOMING" }, { status: "ONGOING" }] },
    data: {
      applicationDeadline: input.applicationDeadline,
    },
  })
}

const removeStudentFromProject = async (
  input: Prisma.ProjectMemberPositionWhereInput
) => {
  const existingMember = await client.projectMemberPosition.findFirstOrThrow({
    where: {
      userId: input.userId,
      projectPhaseId: input.projectPhaseId,
      leftAt: null,
    },
  })

  await client.projectMemberPosition.update({
    where: {
      userId_projectPhaseId_roleId: {
        userId: existingMember.userId,
        projectPhaseId: existingMember.projectPhaseId,
        roleId: existingMember.roleId,
      },
    },
    data: {
      leftAt: new Date(),
    },
  })
}

const deleteProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found")
  }

  await client.project.delete({ where: unique })
}

const deleteProjectNote = async (
  unique: Prisma.ProjectNotesWhereUniqueInput
) => {
  await client.projectNotes.findUniqueOrThrow({
    where: unique,
  })

  await client.projectNotes.delete({ where: unique })
}

// Delete an existing position on a project
const deletePositionOnProject = async (
  unique: Prisma.OpenPositionsOnProjectWhereUniqueInput
) => {
  await client.openPositionsOnProject.findUniqueOrThrow({ where: unique })
  return client.openPositionsOnProject.delete({ where: unique })
}

// Updates UPCOMING projects to ONGOING automatically
cron.schedule("0 3 * * 0", updateProjectsAutomaticStatus, {
  timezone: "Europe/Helsinki",
})

const deleteOpenPositions = async (unique: Prisma.ProjectWhereUniqueInput) => {
  await client.skillsOnOpenPositions.deleteMany({
    where: {
      openPositionsOnProject: {
        project: unique,
      },
    },
  })

  await client.openPositionsOnProject.deleteMany({
    where: {
      project: unique,
    },
  })
}

export const projectService = {
  getAllProjects,
  getAllProjectsAdminCountPart,
  getAllProjectNotes,
  getProjectById,
  getProjectNotesByProjectId,
  getProjectByUserId,
  getProjectByUserIdSimplified,
  getProjectNotesCurrentWeek,
  getLatestProjectPhase,
  getAllOpenPositionsOnProject,
  getCountOfFilledPositions,
  getCountOfOpenPositions,
  getCountOfProjects,
  hasOpenPositions,
  createProjectNotes,
  createPositionOnProject,
  createProject,
  updateProjectNotes,
  updatePositionOnProject,
  addStudentToProject,
  startNewPhase,
  endProject,
  updateProject,
  assignProjectApplicationDeadline,
  removeStudentFromProject,
  deleteProject,
  deleteProjectNote,
  deletePositionOnProject,
  deleteOpenPositions,
}
