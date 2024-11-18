import { Prisma } from '@prisma/client'
import { StatusCodes } from 'http-status-codes'
import { languageMap } from '../../db/languages'
import { client } from '../../db/prisma'
import { RequestError } from '../../utils/errors'
import { projectUtils } from './response-utils/project.utils'
import { userProjectsUtils } from './response-utils/userProjects.utils'

export type LangCode = typeof languageMap

//Function to get all projects
const getAllProjects = async (query?: Prisma.ProjectWhereInput) => {
  const projects = await client.project.findMany({
    where: query,
    select: projectUtils.projectSelectInput,
  })

  if (!projects.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'No projects found!')
  }

  return projects
}

//Function to get project by its ID
const getProjectById = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
    select: projectUtils.projectSelectInput,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Project not found!')
  }
  return project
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
      'No projects found for the user!'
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
    throw new RequestError(StatusCodes.NOT_FOUND, 'No project history found!')
  }

  return projects
}

//Function to create a new project
const createProject = async (data: Prisma.ProjectCreateInput) => {
  await client.project.create({
    data,
  })
}

//Function to start a new phase in a project
//Updates previous phase's end date to be new phase's start date
//Then creates a new phase
const startNewPhase = async (id: string, startDate: string) => {
  const project = await client.project.findUnique({
    where: { id },
    select: { id: true, projectPhases: { orderBy: { phase: 'desc' } } },
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Project not found')
  }

  const lastPhase = project.projectPhases[0]

  if (!project.projectPhases.length || !lastPhase) {
    throw new RequestError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      'No phases found, project should always have a phase'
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
    throw new RequestError(StatusCodes.NOT_FOUND, 'Project not found!')
  }

  await client.project.update({
    where: unique,
    data: input,
  })
}

//Function to delete a project by it's ID
// ! Does not work
const deleteProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Project not found!')
  }

  await client.project.delete({ where: unique })
}

export const projectService = {
  getAllProjects,
  getProjectById,
  getProjectByUserId,
  getProjectHistoryByUserId,
  createProject,
  startNewPhase,
  deleteProject,
  updateProject,
}
