import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { languageMap } from "../../db/languages"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { projectUtils } from "./response-utils/project.utils"
import { userProjectsUtils } from "./response-utils/userProjects.utils"

export type LangCode = typeof languageMap

const getAllProjects = async (query?: Prisma.ProjectWhereInput) => {
  const projects = await client.project.findMany({
    where: query,
    select: projectUtils.projectSelectInput,
  })

  if (!projects.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No projects found")
  }

  return projects
}

const getAllProjectNotes = async () => {
  const projectNotes = await client.projectNotes.findMany()

  if (!projectNotes.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No project notes found")
  }

  return projectNotes
}

const getProjectById = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
    select: projectUtils.projectSelectInput,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found")
  }

  return project
}

const getProjectNotesByProjectId = async (
  projectId: Prisma.ProjectNotesWhereInput
) => {
  const projectNotes = await client.projectNotes.findMany({
    where: projectId,
    orderBy: { createdAt: "desc" },
  })

  if (!projectNotes.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No project notes found for project"
    )
  }

  return projectNotes
}

// TODO: Add check for user existing
const getProjectByUserId = async (
  input: Prisma.ProjectMemberPositionWhereInput
) => {
  const projects = await client.project.findMany({
    where: {
      projectPhases: {
        some: {
          projectMembers: {
            some: input,
          },
        },
      },
    },
    select: userProjectsUtils.userProjectSelectInput,
  })

  if (!projects.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No projects found for user")
  }

  return projects
}

const getProjectHistoryByUserId = async (
  input: Prisma.ProjectMemberPositionWhereInput
) => {
  const projects = await client.project.findMany({
    where: {
      projectPhases: {
        some: {
          projectMembers: {
            some: { userId: input.userId, leftAt: { not: null } },
          },
        },
      },
    },
    select: userProjectsUtils.userProjectSelectInput,
  })

  if (!projects.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No project history found")
  }

  return projects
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

  if (!projectNotes.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No project notes found for current week"
    )
  }

  return projectNotes
}
// Get count of all open position
const getCountOffOpenPositions = async () => {
  //gets the number positions in projects. in the database position numbers are
  //stored per position ie."project_X_open_backend 4".this function returns an
  //object containing all numbers
  const totalPositions = await client.openPositionsOnProject.findMany({
    select: { count: true },
  })

  const countOfFilledPositions = await client.projectMemberPosition.count({
    where: { projectPhase: { endDate: null }, leftAt: null },
  })

  return { totalPositions, countOfFilledPositions }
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

const addStudentOnProject = async (
  input: Prisma.ProjectMemberPositionUncheckedCreateInput
) => {
  const existingMember = await client.projectMemberPosition.findFirst({
    where: {
      userId: input.userId,
      projectPhaseId: input.projectPhaseId,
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
    where: { id: existingMember.id },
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

const startNewPhase = async (id: string, startDate: string) => {
  const project = await client.project.findUnique({
    where: { id },
    select: { id: true, projectPhases: { orderBy: { phase: "desc" } } },
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found")
  }

  const lastPhase = project.projectPhases[0]

  if (!project.projectPhases.length || !lastPhase) {
    throw new RequestError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "No phases found. A project should always have a phase"
    )
  }

  const newPhase = lastPhase.phase + 1

  // Update previous phase's end date to be new phase's start date
  await client.projectPhase.update({
    where: {
      id: lastPhase.id,
    },
    data: { endDate: startDate },
  })

  await client.projectPhase.create({
    data: {
      startDate,
      phase: newPhase,
      projectId: id,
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
      id: existingMember.id,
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

export const projectService = {
  getAllProjects,
  getAllProjectNotes,
  getProjectById,
  getProjectNotesByProjectId,
  getProjectByUserId,
  getProjectHistoryByUserId,
  getProjectNotesCurrentWeek,
  createProjectNotes,
  createProject,
  updateProjectNotes,
  addStudentOnProject,
  startNewPhase,
  updateProject,
  removeStudentFromProject,
  deleteProject,
  deleteProjectNote,
  getCountOffOpenPositions,
}
