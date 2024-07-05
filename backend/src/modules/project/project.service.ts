import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { languageMap } from "../../db/languages"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { projectUtils } from "./responseUtils/project.utils"
import { userProjectsUtils } from "./responseUtils/userProjects.utils"

export type LangCode = typeof languageMap

/**
 * Function to create a new project
 *
 * @param data - Name, description, type, status, isUnderNDA, startDate, endDate
 */
const createProject = async (data: Prisma.ProjectCreateInput) => {
  await client.project.create({
    data,
  })
}

/**
 * Function to start a new phase in a project
 * Updates previous phase's end date to be new phase's start date
 * Then creates a new phase
 *
 * @param id - Project's ID
 * @param startDate ISO Date as string
 */
const startNewPhase = async (id: string, startDate: string) => {
  const project = await client.project.findUnique({
    where: { id },
    select: { id: true, projectPhases: { orderBy: { phase: "desc" } } },
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found")
  }

  const newPhase = project.projectPhases[0].phase + 1

  await client.projectPhase.update({
    where: {
      id: project.projectPhases[0].id,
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

/**
 * Function to delete a project by it's ID
 *
 * @param unique - Project's ID
 */
const deleteProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  await client.project.delete({ where: unique })
}

/**
 * Function to get all projects
 *
 * @param query - Optional query, UPCOMING, ONGOING or COMPLETED
 * @returns - An array of project details, check projectUtils.ts for projectSelectInput
 */
const getAllProjects = async (query?: Prisma.ProjectWhereInput) => {
  return await client.project.findMany({
    where: query,
    select: projectUtils.projectSelectInput,
  })
}

/**
 * Function to get project by its ID
 * @param unique - Project's ID
 *
 * @returns - An object of project's details
 */
const getProjectById = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
    select: projectUtils.projectSelectInput,
  })

  if (!project) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Project with that ID not found!"
    )
  }
  return project
}

/**
 * Function to get all projects by user's ID
 *
 * @param input - user's ID
 * @returns - All projects the user is on
 */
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

  return projects
}

export const projectService = {
  createProject,
  startNewPhase,
  deleteProject,
  getAllProjects,
  getProjectById,
  getProjectByUserId,
}
