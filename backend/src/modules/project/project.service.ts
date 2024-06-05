import { $Enums, Prisma } from "@prisma/client"
import languages from "../../db/languages.json"
import client from "../../db/prisma"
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

export const projectService = {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
}
