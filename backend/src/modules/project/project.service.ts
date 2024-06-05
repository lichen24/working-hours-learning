import { $Enums, Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import languages from "../../db/languages.json"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { projectUtils } from "./project.utils"

export type LangCode = keyof typeof languages

// Create a new project
const createProject = async (data: Prisma.ProjectCreateInput) => {
  const createdProject = await client.project.create({
    data,
  })

  return createdProject.id
}

// Delete a project
const deleteProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  await client.project.delete({ where: unique })
}

// Get all projects with an optional status filter
const getAllProjects = async (status?: $Enums.ProjectStatus) => {
  return await client.project.findMany({
    where: { status },
    select: projectUtils.projectSelectInput,
  })
}

// Get a project by its ID
const getProjectById = async (unique: Prisma.ProjectWhereUniqueInput) => {
  return await client.project.findUnique({
    where: unique,
    select: projectUtils.projectSelectInput,
  })
}

/**
 * Start a new phase of a project
 *
 * @param projectId Project ID
 * @param startDate ISO Date as string
 */
const startNewPhase = async (projectId: string, startDate: string) => {
  const project = await client.project.findUnique({
    where: { id: projectId },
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
    data: {
      endDate: startDate,
    },
  })

  await client.projectPhase.create({
    data: {
      startDate,
      phase: newPhase,
      projectId,
    },
  })
}

export const projectService = {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,

  startNewPhase,
}
