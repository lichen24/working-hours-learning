import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { languageMap } from "../../db/languages"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { projectUtils } from "./response-utils/project.utils"
import { userProjectsUtils } from "./response-utils/userProjects.utils"

export type LangCode = typeof languageMap

//Function to get all projects
const getAllProjects = async (query?: Prisma.ProjectWhereInput) => {
  const projects = await client.project.findMany({
    where: query,
    select: projectUtils.projectSelectInput,
  })

  if (!projects.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No projects found!")
  }

  return projects
}

//Function to get all project notes
const getAllProjectNotes = async () => {
  const projectNotes = await client.projectNotes.findMany()
  if (!projectNotes.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No project notes found!")
  }
  return projectNotes
}

//Function to get project by its ID
const getProjectById = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
    select: projectUtils.projectSelectInput,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found!")
  }
  return project
}

// Function to get project notes by project ID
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
      "Project notes for project not found!"
    )
  }
  return projectNotes
}

//Function to get all projects by user's ID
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
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No projects found for the user!"
    )
  }

  return projects
}

// Function to get project history by user's ID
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
    throw new RequestError(StatusCodes.NOT_FOUND, "No project history found!")
  }

  return projects
}

// Function to get all project notes from the ongoing week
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
      "No project notes for current week!"
    )
  }
  return projectNotes
}

//Function to create a new project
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

// Function to add student to project
const addStudentOnProject = async (
  input: Prisma.ProjectMemberPositionUncheckedCreateInput
) => {
  const existingMember = await client.projectMemberPosition.findFirst({
    where: {
      userId: input.userId,
      projectPhaseId: input.projectPhaseId,
    },
  })
  if (existingMember) {
    if (existingMember.leftAt) {
      await client.projectMemberPosition.update({
        where: { id: existingMember.id },
        data: { leftAt: null },
      })
    } else {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "User already in this project"
      )
    }
  } else {
    await client.projectMemberPosition.create({ data: input })
  }
}

// Update project notes by noteId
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

//Function to start a new phase in a project
//Updates previous phase's end date to be new phase's start date
//Then creates a new phase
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
      "No phases found, project should always have a phase"
    )
  }

  const newPhase = lastPhase.phase + 1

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

// Function to update an existing project, without language
// TODO: Add update language
const updateProject = async (
  unique: Prisma.ProjectWhereUniqueInput,
  input: Prisma.ProjectUpdateInput
) => {
  const project = await client.project.findUnique({
    where: unique,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found!")
  }

  await client.project.update({
    where: unique,
    data: input,
  })
}

// Function to remove student from project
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

//Function to delete a project by it's ID
// ! Does not work
const deleteProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found!")
  }

  await client.project.delete({ where: unique })
}

// Function to delete a note from a project by it's ID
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
}
