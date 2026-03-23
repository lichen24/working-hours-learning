import { type Prisma, ProjectStatus } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import cron from "node-cron"
import type { languageMap } from "../../db/languages"
import { client } from "../../db/prisma"
import type { AllPaginatedProjectsFilter } from "../../types/request-filter"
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
                phase: t.id,
              },
              leftAt: null,
              projectMemberRoles: { some: { roleId: { in: roles } } },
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
              phase: project.projectId,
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
  page: number
  take?: number
}> => {
  const page = Number(filterOptions?.page ?? 1)
  const take = filterOptions?.take ? Number(filterOptions.take) : undefined
  const offset = take ? (page - 1) * take : undefined

  const filters = {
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

  const normalizedProjectName = filters.name.replace(/_/g, " ").trim()

  let listOfProjects: string[] | undefined = undefined

  if (filters.openPositions) {
    listOfProjects = await projectService.hasOpenPositions(filters.role)
  }

  const conditions: Prisma.ProjectWhereInput = {
    id: listOfProjects ? { in: listOfProjects } : undefined,
    name: normalizedProjectName
      ? { contains: normalizedProjectName, mode: "insensitive" }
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
          },
        }
      : undefined,
  }

  const count = await client.project.count({ where: conditions })

  const data = await client.project.findMany({
    where: conditions,
    select: select as TSelect,
    take,
    skip: offset,
    orderBy: { [filters.sortBy]: filters.orderDir },
  })

  return {
    data,
    count,
    page,
    take,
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
    currentOrHistory === "current"
      ? null
      : currentOrHistory === "history"
        ? { not: null }
        : undefined

  const projects = await client.project.findMany({
    where: {
      projectMembers: {
        some: {
          userId: input.userId,
          leftAt: filter,
        },
      },
    },
    select: {
      ...userProjectsUtils.userProjectSelectInput,
      projectMembers: {
        where: { userId: input.userId },
        select: {
          joinedAt: true,
          leftAt: true,
          projectMemberRoles: {
            select: {
              role: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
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
  const projects = await client.projectMemberPosition.findMany({
    where: { userId: input.userId },
    orderBy: { joinedAt: "desc" },
    select: {
      project: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    distinct: ["projectId"],
    take: 3,
  })
  return projects
}

const getLatestProjectPhase = async () => {
  const phase = await client.projectPhases.findFirst({
    where: {
      isActive: true,
      endDate: null,
    },
    orderBy: { phase: "desc" },
    select: { phase: true },
  })
  return phase?.phase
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
  input: Prisma.ProjectMemberPositionWhereInput,
  role: Prisma.ProjectMemberRolesWhereInput
) => {
  const count = await client.projectMemberPosition.count({
    where: {
      projectId: input.projectId,
      projectMemberRoles: {
        every: {
          roleId: role.roleId,
          endDate: null,
        },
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
  input: Prisma.ProjectMemberPositionUncheckedCreateInput[]
) => {
  for (const data of input) {
    const { projectMemberRoles, ...memberData } = data

    const existingMember = await client.projectMemberPosition.findFirst({
      where: {
        userId: memberData.userId,
        projectId: memberData.projectId,
        leftAt: null,
      },
      include: {
        projectMemberRoles: true,
      },
    })

    // Extract the roleId from the nested create
    const createManyData = projectMemberRoles?.createMany?.data
    const roleId = Array.isArray(createManyData)
      ? createManyData[0]?.roleId
      : createManyData?.roleId

    if (existingMember) {
      // Check if the role already exists for this member
      const hasRole = existingMember.projectMemberRoles.some(
        (memberRole) => memberRole.roleId === roleId && !memberRole.endDate
      )

      if (hasRole) {
        continue
      }

      await client.projectMemberRoles.create({
        data: {
          projectMemberId: existingMember.id,
          roleId: roleId!,
        },
      })
    } else {
      await client.projectMemberPosition.create({
        data: { ...memberData, projectMemberRoles },
      })
    }
  }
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

const startNewPhase = async (unique: Prisma.ProjectPhasesWhereUniqueInput) => {
  const phase = await client.projectPhases.findFirst({
    where: { isActive: false },
  })

  if (phase) {
    await client.projectPhases.update({
      where: phase,
      data: { endDate: new Date() },
    })
  }

  await client.projectPhases.create({
    data: {
      startDate: new Date(),
      phase: unique.phase!,
    },
  })
}

const endProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const phase = await client.projectPhases.findFirst({
    where: { isActive: true },
  })

  if (phase) {
    await client.projectPhases.update({
      where: phase,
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
      phase: input.phase,
      leftAt: null,
      projectId: input.projectId,
    },
  })

  await client.projectMemberPosition.update({
    where: {
      id: existingMember.id,
    },
    data: {
      leftAt: new Date(),
    },
  })
}

const removeRoleFromMember = async (input: {
  projectId: string
  userId: string
  roleId: string
}) => {
  // Find all positions for this user on this project
  const memberPositions = await client.projectMemberPosition.findMany({
    where: {
      projectId: input.projectId,
      userId: input.userId,
    },
    select: { id: true },
  })

  if (memberPositions.length === 0) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No active position found for this user on this project"
    )
  }

  const positionIds = memberPositions.map((p) => p.id)

  // End all active assignments of this role across the user's positions
  await client.projectMemberRoles.updateMany({
    where: {
      projectMemberId: { in: positionIds },
      roleId: input.roleId,
      endDate: null,
    },
    data: {
      endDate: new Date(),
    },
  })

  // For each position, check if any active roles remain — if not, end the position
  for (const position of memberPositions) {
    const remainingActiveRoles = await client.projectMemberRoles.count({
      where: {
        projectMemberId: position.id,
        endDate: null,
      },
    })

    if (remainingActiveRoles === 0) {
      await client.projectMemberPosition.update({
        where: { id: position.id },
        data: { leftAt: new Date() },
      })
    }
  }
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

// Sets leftAt on all active members and endDate on their active roles
const removeAllProjectMembers = async (projectId: string) => {
  const now = new Date()

  const activeMembers = await client.projectMemberPosition.findMany({
    where: { projectId, leftAt: null },
    select: { id: true },
  })

  if (activeMembers.length === 0) return

  const memberIds = activeMembers.map((m) => m.id)

  await client.projectMemberRoles.updateMany({
    where: { projectMemberId: { in: memberIds }, endDate: null },
    data: { endDate: now },
  })

  await client.projectMemberPosition.updateMany({
    where: { id: { in: memberIds } },
    data: { leftAt: now },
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
  removeRoleFromMember,
  removeAllProjectMembers,
  deleteProject,
  deleteProjectNote,
  deletePositionOnProject,
  deleteOpenPositions,
}
